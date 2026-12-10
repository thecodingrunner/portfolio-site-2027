import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { ALL_CONTENT } from "@/content";
import {
  ASCII,
  missingCharacters,
  subsetCharacters,
  textOf,
} from "./font-subset";

describe("textOf", () => {
  it("joins every string in nested objects and arrays", () => {
    expect(textOf({ a: "日本", b: ["語", { c: "x" }], n: 3 })).toBe("日本語x");
  });
});

describe("subsetCharacters", () => {
  it("always has printable ASCII", () => {
    expect(ASCII).toHaveLength(95);
    for (const c of ASCII) expect(subsetCharacters("")).toContain(c);
  });

  it("adds each other character once, sorted, without line breaks", () => {
    expect(subsetCharacters("本日本\n").slice(ASCII.length)).toBe("日本");
  });
});

describe("missingCharacters", () => {
  it("lists characters the subset lacks", () => {
    expect(missingCharacters("日本語", subsetCharacters("日本"))).toEqual([
      "語",
    ]);
    expect(missingCharacters("日本", subsetCharacters("日本"))).toEqual([]);
  });
});

describe("the committed Japanese font subset", () => {
  it("covers every character in the content", () => {
    const subset = readFileSync(
      new URL("../assets/fonts/plex-sans-jp.chars.txt", import.meta.url),
      "utf8",
    );
    const missing = missingCharacters(textOf(ALL_CONTENT), subset);
    // If this fails, run `npm run fonts:ja` and commit the new files
    expect(missing).toEqual([]);
  });
});
