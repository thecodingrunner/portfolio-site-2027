import { describe, expect, it } from "vitest";
import { findEmptyStrings } from "@/lib/content-checks";
import { LOCALES } from "@/lib/locale";
import {
  ALL_CONTENT,
  getContact,
  getDrawingNumbers,
  adjacentSheets,
  getProjectPage,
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
    const arena = getProjectPage("the-arena", "ja")?.project;
    expect(arena?.name).toBe("The Arena");
    expect(arena?.sheet.stamp).toBe("検討図 — 製作不可");
  });

  it.each(PROJECT_SHEET_SLUGS)(
    "%s keeps to the design system's limit of 5 callouts per view",
    (slug) => {
      expect(
        getProjectPage(slug, "en")?.project.sheet.callouts.length,
      ).toBeLessThanOrEqual(5);
    },
  );

  it.each(PROJECT_SHEET_SLUGS)(
    "%s places every balloon inside the view (0–100%%)",
    (slug) => {
      for (const { x, y } of getProjectPage(slug, "en")?.project.sheet
        .callouts ?? []) {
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

describe("derived values for the home page", () => {
  it("gives each project a sheet link only if it has a page", () => {
    expect(getProjects("ja").map((p) => [p.slug, p.href])).toEqual([
      ["kanjify", null],
      ["foreigners-traverse", "/ja/projects/foreigners-traverse"],
      ["citifi", null],
      ["the-arena", "/ja/projects/the-arena"],
    ]);
  });

  it("offers a live link only once the URL is real, not a placeholder", () => {
    const live = Object.fromEntries(
      getProjects("en").map((p) => [p.slug, p.liveHref]),
    );
    expect(live).toEqual({
      kanjify: "https://kanjify.net",
      "foreigners-traverse": "https://foreigners-traverse.com",
      citifi: "https://citifi.biz",
      "the-arena": null,
    });
  });

  it("takes the current revision from the last career revision", () => {
    expect(getSite("en").currentRev).toBe("E");
  });

  it("numbers the drawings: one per sheet, a range for the projects", () => {
    expect(getDrawingNumbers()).toEqual({
      cover: "FM-00",
      about: "FM-01",
      bom: "FM-02",
      projects: "FM-03–06",
      contact: "FM-07",
    });
  });
});

describe("getProjectPage", () => {
  it("labels the sheet and kicker from the register", () => {
    const page = getProjectPage("foreigners-traverse", "en");
    expect(page?.sheetLabel).toBe("Sheet 04 of 07 — Project");
    expect(page?.kicker).toBe("Dwg FM-04 · Bilingual travel journal · 2026");
    expect(getProjectPage("foreigners-traverse", "ja")?.sheetLabel).toBe(
      "図面 04／07 — 制作実績",
    );
  });

  it("links the neighbouring sheets: a page if it has one, else its card", () => {
    const page = getProjectPage("foreigners-traverse", "en");
    expect(page?.prev).toEqual({
      label: "Sheet 03",
      name: "Kanjify",
      href: "/en#kanjify",
    });
    expect(page?.next).toEqual({
      label: "Sheet 05",
      name: "Citifi",
      href: "/en#citifi",
    });
  });

  it("follows the last project with the contact sheet", () => {
    expect(getProjectPage("the-arena", "ja")?.next).toEqual({
      label: "図面 07",
      name: "お問い合わせ",
      href: "/ja#contact",
    });
  });

  it("uses the project's own live-button label, or the usual one", () => {
    expect(getProjectPage("the-arena", "en")?.liveLabel).toBe("Play");
    expect(getProjectPage("foreigners-traverse", "en")?.liveLabel).toBe(
      "Live site",
    );
  });

  it("drops a repository link that is still a placeholder", () => {
    expect(getProjectPage("foreigners-traverse", "en")?.repoHref).toBe(
      "https://github.com/thecodingrunner/foreigners-traverse",
    );
  });

  it("builds a page for every project with a sheet, from content alone", () => {
    for (const locale of LOCALES) {
      for (const slug of PROJECT_SHEET_SLUGS) {
        expect(getProjectPage(slug, locale)?.project.slug).toBe(slug);
      }
    }
  });

  it("returns undefined for an unknown slug or one without a sheet", () => {
    expect(getProjectPage("nope", "en")).toBeUndefined();
    expect(getProjectPage("kanjify", "en")).toBeUndefined();
  });
});

describe("adjacentSheets", () => {
  const ends = {
    before: { label: "Sheet 02", name: "Parts", href: "/en#bom" },
    after: { label: "Sheet 07", name: "Contact", href: "/en#contact" },
  };
  const sheets = ["a", "b", "c"].map((name) => ({
    label: name,
    name,
    href: `#${name}`,
  }));

  it("puts the sheet before the register ahead of the first project", () => {
    expect(adjacentSheets(sheets, 0, ends).prev).toBe(ends.before);
    expect(adjacentSheets(sheets, 0, ends).next).toBe(sheets[1]);
  });

  it("puts the sheet after the register behind the last project", () => {
    expect(adjacentSheets(sheets, 2, ends).prev).toBe(sheets[1]);
    expect(adjacentSheets(sheets, 2, ends).next).toBe(ends.after);
  });
});
