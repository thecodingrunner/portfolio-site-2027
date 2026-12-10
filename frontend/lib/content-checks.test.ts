import { describe, expect, it } from "vitest";
import {
  assertComplete,
  findEmptyStrings,
  findPlaceholders,
  hasPlaceholder,
} from "./content-checks";

describe("findEmptyStrings", () => {
  it("finds nothing in complete content", () => {
    expect(
      findEmptyStrings({ a: { en: "x", ja: "y" }, b: ["z"], n: 0, f: false }),
    ).toEqual([]);
  });

  it("reports an empty Japanese string by its path", () => {
    const content = {
      s1: {
        paras: [
          { en: "One", ja: "一" },
          { en: "Two", ja: "" },
        ],
      },
    };
    expect(findEmptyStrings(content)).toEqual(["s1.paras[1].ja"]);
  });

  it("treats whitespace-only strings as empty", () => {
    expect(findEmptyStrings({ t: { en: "  ", ja: "\n\t　" } })).toEqual([
      "t.en",
      "t.ja",
    ]);
  });

  it("uses a root name when given one", () => {
    expect(findEmptyStrings({ x: "" }, "site")).toEqual(["site.x"]);
  });
});

describe("assertComplete", () => {
  it("passes complete content through", () => {
    const content = { a: { en: "x", ja: "y" } };
    expect(assertComplete(content, "site")).toBe(content);
  });

  it("throws, naming every empty string", () => {
    expect(() =>
      assertComplete(
        { a: { en: "x", ja: "" }, b: { en: "", ja: "y" } },
        "site",
      ),
    ).toThrow(/site\.a\.ja[\s\S]*site\.b\.en/);
  });
});

describe("findPlaceholders", () => {
  it("lists every bracketed placeholder with its path", () => {
    const content = {
      email: "[EMAIL]",
      revs: [{ date: "[YEAR]" }, { date: "2023" }],
      arena: {
        url: "[ARENA-URL]",
        lead: { en: "Live since [LAUNCH DATE].", ja: "[JA: ARENA-LEAD]" },
      },
    };
    expect(findPlaceholders(content, "c")).toEqual([
      { path: "c.email", placeholder: "[EMAIL]" },
      { path: "c.revs[0].date", placeholder: "[YEAR]" },
      { path: "c.arena.url", placeholder: "[ARENA-URL]" },
      { path: "c.arena.lead.en", placeholder: "[LAUNCH DATE]" },
      { path: "c.arena.lead.ja", placeholder: "[JA: ARENA-LEAD]" },
    ]);
  });

  it("finds several placeholders in one string", () => {
    expect(
      findPlaceholders({ v: "[A] and [B-2]" }).map((p) => p.placeholder),
    ).toEqual(["[A]", "[B-2]"]);
  });

  it("ignores brackets that aren't placeholders", () => {
    expect(
      findPlaceholders({
        a: "array[0]",
        b: "[optional] note",
        c: "x[i] + [1, 2]",
      }),
    ).toEqual([]);
  });
});

describe("hasPlaceholder", () => {
  it.each([
    ["[ARENA-URL]", true],
    ["https://x.dev/[PATH]", true],
    ["https://kanjify.net", false],
    ["array[0]", false],
  ])("%s → %s", (value, expected) => {
    expect(hasPlaceholder(value)).toBe(expected);
  });
});
