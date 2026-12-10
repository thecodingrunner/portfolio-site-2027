import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyTheme,
  getThemeSnapshot,
  isTheme,
  readSavedTheme,
  STORAGE_KEY,
  themeScript,
} from "./theme";

type ThemeScriptEnv = {
  /** What is saved under STORAGE_KEY. Omit (or null) for "nothing saved". */
  saved?: string | null;
  /** What `prefers-color-scheme: dark` reports. */
  prefersDark?: boolean;
  /** Make reading storage throw, like Safari with storage blocked. */
  storageThrows?: boolean;
};

/**
 * Runs the inline theme script against fake browser globals and returns
 * the value it set on data-theme (null if it never set one).
 *
 * `new Function` parses the string up front, so a syntax error in the
 * script throws from here. Runtime errors inside the script also propagate.
 */
function runThemeScript({
  saved = null,
  prefersDark = false,
  storageThrows = false,
}: ThemeScriptEnv = {}): string | null {
  let dataTheme: string | null = null;

  const fakeDocument = {
    documentElement: {
      setAttribute(name: string, value: string) {
        if (name === "data-theme") dataTheme = value;
      },
    },
  };

  const fakeWindow = {
    matchMedia: (query: string) => ({
      matches: query === "(prefers-color-scheme: dark)" && prefersDark,
    }),
  };

  const read = () => {
    if (storageThrows)
      throw new DOMException("Storage blocked", "SecurityError");
    return saved;
  };

  // Supports both property access (localStorage[key]) and getItem(key),
  // so switching the script to getItem doesn't break the harness.
  const fakeStorage = {
    getItem: (key: string) => (key === STORAGE_KEY ? read() : null),
  };
  Object.defineProperty(fakeStorage, STORAGE_KEY, {
    get: () => read() ?? undefined, // a missing property is undefined, not null
  });

  const run = new Function("window", "document", "localStorage", themeScript());
  run(fakeWindow, fakeDocument, fakeStorage);

  return dataTheme;
}

describe("themeScript", () => {
  // Write the cases you defined: each calls runThemeScript(...) and
  // asserts the returned data-theme with expect(...).
  it("applies a saved blueprint", () => {
    const theme = runThemeScript({
      saved: "blueprint",
      prefersDark: false,
      storageThrows: false,
    });

    expect(theme).toEqual("blueprint");
  });
  it("follows a dark OS when nothing is saved", () => {
    const theme = runThemeScript({
      saved: null,
      prefersDark: true,
      storageThrows: false,
    });

    expect(theme).toEqual("blueprint");
  });
  it("follows the OS when reading storage throws", () => {
    const themeLight = runThemeScript({
      saved: null,
      prefersDark: false,
      storageThrows: true,
    });
    const themeDark = runThemeScript({
      saved: null,
      prefersDark: true,
      storageThrows: true,
    });
    expect(themeLight).toEqual("paper");
    expect(themeDark).toEqual("blueprint");
  });
  it("treats an unknown saved value as nothing saved", () => {
    const themeLight = runThemeScript({
      saved: "testing",
      prefersDark: false,
      storageThrows: false,
    });
    const themeDark = runThemeScript({
      saved: "testing",
      prefersDark: true,
      storageThrows: false,
    });

    expect(themeLight).toEqual("paper");
    expect(themeDark).toEqual("blueprint");
  });
});

// --- Runtime helpers (used by ThemeSwitch) ----------------------------------

/** Fake <html> and localStorage on globalThis; Vitest runs in Node. */
function stubBrowser({ storageThrows = false } = {}) {
  const attributes = new Map<string, string>();
  const store = new Map<string, string>();
  const guard = () => {
    if (storageThrows)
      throw new DOMException("Storage blocked", "SecurityError");
  };

  vi.stubGlobal("document", {
    documentElement: {
      getAttribute: (name: string) => attributes.get(name) ?? null,
      setAttribute: (name: string, value: string) =>
        attributes.set(name, value),
    },
  });
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => (guard(), store.get(key) ?? null),
    setItem: (key: string, value: string) => (guard(), store.set(key, value)),
  });

  return { attributes, store };
}

describe("theme helpers", () => {
  beforeEach(() => vi.unstubAllGlobals());
  afterEach(() => vi.unstubAllGlobals());

  it("isTheme accepts only the listed themes", () => {
    expect(isTheme("paper")).toBe(true);
    expect(isTheme("blueprint")).toBe(true);
    expect(isTheme("dark")).toBe(false);
    expect(isTheme(null)).toBe(false);
  });

  it("applyTheme sets data-theme and saves the choice", () => {
    const { attributes, store } = stubBrowser();
    applyTheme("blueprint");
    expect(attributes.get("data-theme")).toBe("blueprint");
    expect(store.get(STORAGE_KEY)).toBe("blueprint");
  });

  it("applyTheme still changes the theme when saving throws", () => {
    const { attributes } = stubBrowser({ storageThrows: true });
    expect(() => applyTheme("blueprint")).not.toThrow();
    expect(attributes.get("data-theme")).toBe("blueprint");
  });

  it("readSavedTheme treats invalid values and unreadable storage as nothing saved", () => {
    const { store } = stubBrowser();
    store.set(STORAGE_KEY, "purple");
    expect(readSavedTheme()).toBeNull();
    store.set(STORAGE_KEY, "paper");
    expect(readSavedTheme()).toBe("paper");

    stubBrowser({ storageThrows: true });
    expect(readSavedTheme()).toBeNull();
  });

  it("getThemeSnapshot reports only a valid data-theme", () => {
    const { attributes } = stubBrowser();
    expect(getThemeSnapshot()).toBeNull();
    attributes.set("data-theme", "nonsense");
    expect(getThemeSnapshot()).toBeNull();
    attributes.set("data-theme", "blueprint");
    expect(getThemeSnapshot()).toBe("blueprint");
  });
});
