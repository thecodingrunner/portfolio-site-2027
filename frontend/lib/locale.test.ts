import { describe, expect, expectTypeOf, it } from "vitest";
import {
  both,
  isLocale,
  localize,
  type L10n,
  type L10nOptional,
  type Localized,
  pathInLocale,
} from "./locale";

describe("isLocale", () => {
  it.each(["en", "ja"])("accepts %s", (l) => expect(isLocale(l)).toBe(true));
  it.each(["fr", "EN", "", "en-GB", "constructor", "__proto__"])(
    "rejects %j",
    (l) => expect(isLocale(l)).toBe(false),
  );
});

describe("localize", () => {
  const content = {
    title: { en: "Skills", ja: "技術スタック" },
    dwg: "FM-02",
    preliminary: false,
    order: 3,
    rows: [
      { part: "React", spec: { en: "UI library", ja: "UIライブラリ" } },
      { part: "Next.js", spec: { en: "Framework", ja: "フレームワーク" } },
    ],
    nested: { deeper: { label: { en: "Rev", ja: "改訂" } } },
  };

  it("picks the locale's string from every { en, ja } pair", () => {
    expect(localize(content, "ja")).toEqual({
      title: "技術スタック",
      dwg: "FM-02",
      preliminary: false,
      order: 3,
      rows: [
        { part: "React", spec: "UIライブラリ" },
        { part: "Next.js", spec: "フレームワーク" },
      ],
      nested: { deeper: { label: "改訂" } },
    });
    expect(localize(content, "en").rows[1]?.spec).toBe("Framework");
  });

  it("leaves locale-invariant values alone", () => {
    const out = localize(content, "en");
    expect(out.dwg).toBe("FM-02");
    expect(out.preliminary).toBe(false);
    expect(out.order).toBe(3);
  });

  it("doesn't mutate the content", () => {
    const before = structuredClone(content);
    localize(content, "ja");
    expect(content).toEqual(before);
  });

  it("passes undefined optional fields through", () => {
    const withOptional: { stamp?: L10n; name: L10n } = {
      name: { en: "A", ja: "あ" },
    };
    expect(localize(withOptional, "ja")).toEqual({ name: "あ" });
  });

  it("types the result with plain strings where the pairs were", () => {
    const out = localize(content, "en");
    expectTypeOf(out.title).toEqualTypeOf<string>();
    expectTypeOf(out.rows).toEqualTypeOf<{ part: string; spec: string }[]>();
    expectTypeOf<Localized<{ stamp?: L10n }>>().toEqualTypeOf<{
      stamp?: string;
    }>();
  });
});

describe("both", () => {
  it("makes a pair with the same string in each language", () => {
    expect(both("React")).toEqual({ en: "React", ja: "React" });
  });
});

describe("localize with a language that shows nothing", () => {
  it("gives null where a pair is null for that locale", () => {
    const cover = { nameReading: { en: null, ja: "フィン・モフェット" } };
    expect(localize(cover, "en")).toEqual({ nameReading: null });
    expect(localize(cover, "ja")).toEqual({
      nameReading: "フィン・モフェット",
    });
  });

  it("types a nullable pair as string | null", () => {
    expectTypeOf<Localized<{ r: L10nOptional }>>().toEqualTypeOf<{
      r: string | null;
    }>();
  });
});

describe("pathInLocale", () => {
  it.each([
    ["/en", "ja", "/ja"],
    ["/ja", "en", "/en"],
    ["/en/projects/the-arena", "ja", "/ja/projects/the-arena"],
    ["/ja/projects/the-arena", "ja", "/ja/projects/the-arena"],
    ["/en/", "ja", "/ja/"],
  ] as const)("%s in %s is %s", (path, locale, expected) => {
    expect(pathInLocale(path, locale)).toBe(expected);
  });

  it("adds the prefix to a path that has none", () => {
    expect(pathInLocale("/", "ja")).toBe("/ja");
    expect(pathInLocale("/projects/x", "en")).toBe("/en/projects/x");
  });

  it("doesn't mistake a segment that only starts like a locale", () => {
    expect(pathInLocale("/english/x", "ja")).toBe("/ja/english/x");
  });
});
