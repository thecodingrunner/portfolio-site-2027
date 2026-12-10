import { describe, expect, it } from "vitest";
import robots from "./robots";
import sitemap from "./sitemap";

describe("sitemap", () => {
  it("lists every page in each language, with its alternates", () => {
    const entries = sitemap();
    expect(entries.map((e) => e.url)).toEqual([
      "https://finnmoffett.com/en",
      "https://finnmoffett.com/ja",
      "https://finnmoffett.com/en/projects/foreigners-traverse",
      "https://finnmoffett.com/ja/projects/foreigners-traverse",
      "https://finnmoffett.com/en/projects/the-arena",
      "https://finnmoffett.com/ja/projects/the-arena",
    ]);
    expect(entries[3]?.alternates?.languages).toEqual({
      en: "https://finnmoffett.com/en/projects/foreigners-traverse",
      ja: "https://finnmoffett.com/ja/projects/foreigners-traverse",
      "x-default": "https://finnmoffett.com/projects/foreigners-traverse",
    });
  });
});

describe("robots", () => {
  it("allows everything and points at the sitemap", () => {
    expect(robots()).toEqual({
      rules: { userAgent: "*", allow: "/" },
      sitemap: "https://finnmoffett.com/sitemap.xml",
    });
  });
});
