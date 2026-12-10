import { describe, expect, it } from "vitest";
import { alternatesFor, SITE_URL } from "./metadata";

describe("alternatesFor", () => {
  it("gives the home page a canonical URL, both languages and x-default /", () => {
    expect(alternatesFor("/", "ja")).toEqual({
      canonical: "/ja",
      languages: { en: "/en", ja: "/ja", "x-default": "/" },
    });
  });

  it("keeps a sub-page's path in every language, with x-default unprefixed", () => {
    expect(alternatesFor("/projects/the-arena", "en")).toEqual({
      canonical: "/en/projects/the-arena",
      languages: {
        en: "/en/projects/the-arena",
        ja: "/ja/projects/the-arena",
        "x-default": "/projects/the-arena",
      },
    });
  });

  it("rejects a path without a leading slash", () => {
    expect(() => alternatesFor("projects/x", "en")).toThrow();
  });
});

describe("SITE_URL", () => {
  it("is the production origin, with no trailing slash", () => {
    expect(SITE_URL).toBe("https://finnmoffett.com");
  });
});
