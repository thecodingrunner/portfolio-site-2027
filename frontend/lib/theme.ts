export const THEMES = ["paper", "blueprint"] as const;
export type Theme = (typeof THEMES)[number];
export const THEME_MAP = {
  light: "paper",
  dark: "blueprint",
} satisfies Record<"light" | "dark", Theme>;
export const STORAGE_KEY = "theme";

const DARK_QUERY = "(prefers-color-scheme: dark)";

/**
 * Inline <head> script: applies the saved theme (or the OS preference)
 * before first paint. It's a string, so values are interpolated with
 * JSON.stringify; browser-side logic stays outside the ${}.
 */
export function themeScript() {
  return `
    (function () {
        let savedTheme = null;
        const prefersDarkScheme = window.matchMedia(${JSON.stringify(DARK_QUERY)}).matches;

        try {
            savedTheme = localStorage.getItem(${JSON.stringify(STORAGE_KEY)});
        } catch (e) {
            // Unreadable storage counts as "nothing saved".
        }

        if (savedTheme && ${JSON.stringify(THEMES)}.includes(savedTheme)) {
            document.documentElement.setAttribute('data-theme', savedTheme);
        } else {
            document.documentElement.setAttribute('data-theme', prefersDarkScheme ? ${JSON.stringify(THEME_MAP.dark)} : ${JSON.stringify(THEME_MAP.light)});
        }
    })();
    `;
}

export function isTheme(value: unknown): value is Theme {
  return (
    typeof value === "string" && (THEMES as readonly string[]).includes(value)
  );
}

/** The saved choice, or null if nothing valid is saved or storage is unreadable. */
export function readSavedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function osTheme(): Theme {
  return window.matchMedia(DARK_QUERY).matches
    ? THEME_MAP.dark
    : THEME_MAP.light;
}

function setThemeAttribute(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
}

/**
 * An explicit pick from the switch: apply it, then try to save it.
 * If saving fails the theme still changes for this visit.
 */
export function applyTheme(theme: Theme) {
  setThemeAttribute(theme);
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    // Not saved: next visit falls back to the OS preference.
  }
}

// --- External store for useSyncExternalStore --------------------------------
// The theme lives on <html data-theme>, outside React. The attribute is the
// single source of truth; components subscribe to it and never copy it.

/** The theme currently applied to <html>, or null if none is set. */
export function getThemeSnapshot(): Theme | null {
  const value = document.documentElement.getAttribute("data-theme");
  return isTheme(value) ? value : null;
}

/** Static HTML is built without a theme, so the server snapshot is "unknown". */
export function getServerThemeSnapshot(): Theme | null {
  return null;
}

/**
 * Notifies on any change to data-theme, whoever made it (another switch,
 * another tab, the OS), and keeps those sources applied:
 * - another tab saving or clearing a choice is applied here too;
 * - with nothing saved, an OS colour-scheme change is followed live.
 */
export function subscribeToTheme(onChange: () => void): () => void {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });

  const onStorage = (event: StorageEvent) => {
    if (event.key !== STORAGE_KEY && event.key !== null) return;
    setThemeAttribute(isTheme(event.newValue) ? event.newValue : osTheme());
  };
  window.addEventListener("storage", onStorage);

  const media = window.matchMedia(DARK_QUERY);
  const onSchemeChange = () => {
    if (readSavedTheme() === null) setThemeAttribute(osTheme());
  };
  media.addEventListener("change", onSchemeChange);

  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
    media.removeEventListener("change", onSchemeChange);
  };
}
