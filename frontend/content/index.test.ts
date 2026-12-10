import { describe, expect, it } from "vitest";
import { findEmptyStrings } from "@/lib/content-checks";
import { LOCALES } from "@/lib/locale";
import {
  ALL_CONTENT,
  getContact,
  getProject,
  getProjects,
  getSite,
  PROJECT_SHEET_SLUGS,
} from "./index";

// Any { en, ja } pair left after localizing means a component would get an
// object instead of a string.
function leftoverPairs(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((v, i) => leftoverPairs(v, `${path}[${i}]`));
  }
  if (value !== null && typeof value === "object") {
    if ("en" in value && "ja" in value) return [path];
    return Object.entries(value).flatMap(([k, v]) =>
      leftoverPairs(v, `${path}.${k}`),
    );
  }
  return [];
}

describe("content completeness", () => {
  it("has no empty or whitespace-only strings, in either language", () => {
    expect(findEmptyStrings(ALL_CONTENT)).toEqual([]);
  });
});

describe.each(LOCALES)("localized content (%s)", (locale) => {
  it("flattens the site copy to plain strings", () => {
    expect(leftoverPairs(getSite(locale))).toEqual([]);
  });

  it("flattens every project to plain strings", () => {
    expect(leftoverPairs(getProjects(locale))).toEqual([]);
  });

  it("flattens the contact details", () => {
    expect(leftoverPairs(getContact(locale))).toEqual([]);
  });
});

describe("getProjects", () => {
  it("numbers sheets from 03 in register order, with matching drawing numbers", () => {
    expect(
      getProjects("en").map((p) => [p.slug, p.sheetNumber, p.dwg]),
    ).toEqual([
      ["kanjify", "03", "FM-03"],
      ["foreigners-traverse", "04", "FM-04"],
      ["citifi", "05", "FM-05"],
      ["the-arena", "06", "FM-06"],
    ]);
  });

  it("resolves a per-locale live URL", () => {
    const ft = (l: "en" | "ja") =>
      getProjects(l).find((p) => p.slug === "foreigners-traverse")?.liveUrl;
    expect(ft("en")).toBe("https://foreigners-traverse.com");
    expect(ft("ja")).toBe("https://foreigners-traverse.com/ja");
  });
});

describe("project sheets", () => {
  it("lists the slugs that have a page", () => {
    expect(PROJECT_SHEET_SLUGS).toEqual(["foreigners-traverse", "the-arena"]);
  });

  it("finds a project with a sheet by slug", () => {
    const arena = getProject("the-arena", "ja");
    expect(arena?.name).toBe("The Arena");
    expect(arena?.sheet.stamp).toBe("検討図 — 製作不可");
  });

  it("returns undefined for an unknown slug or one without a sheet", () => {
    expect(getProject("nope", "en")).toBeUndefined();
    expect(getProject("kanjify", "en")).toBeUndefined();
  });

  it.each(PROJECT_SHEET_SLUGS)(
    "%s keeps to the design system's limit of 5 callouts per view",
    (slug) => {
      expect(getProject(slug, "en")?.sheet.callouts.length).toBeLessThanOrEqual(
        5,
      );
    },
  );

  it.each(PROJECT_SHEET_SLUGS)(
    "%s places every balloon inside the view (0–100%%)",
    (slug) => {
      for (const { x, y } of getProject(slug, "en")?.sheet.callouts ?? []) {
        expect(x).toBeGreaterThanOrEqual(0);
        expect(x).toBeLessThanOrEqual(100);
        expect(y).toBeGreaterThanOrEqual(0);
        expect(y).toBeLessThanOrEqual(100);
      }
    },
  );
});

describe("getSite", () => {
  it("shows the katakana name reading on the Japanese cover only", () => {
    expect(getSite("en").cover.nameReading).toBeNull();
    expect(getSite("ja").cover.nameReading).toBe("フィン・モフェット");
  });
});
