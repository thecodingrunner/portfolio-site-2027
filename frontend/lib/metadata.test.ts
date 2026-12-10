import { describe, expect, it } from "vitest";
import { alternatesFor, socialFor, SITE_URL } from "./metadata";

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

describe("socialFor", () => {
  const base = {
    title: "The Arena · Finn Moffett",
    description: "A 3D survival game.",
    siteName: "Finn Moffett",
    imageAlt: "The Arena — 3D サバイバルゲーム",
  };
  const image = (url: string) => ({
    url,
    width: 1200,
    height: 630,
    alt: "The Arena — 3D サバイバルゲーム",
    type: "image/png",
  });

  it("names the page's language, and the other as an alternate", () => {
    expect(
      socialFor({ ...base, path: "/projects/the-arena", locale: "ja" }),
    ).toEqual({
      openGraph: {
        type: "website",
        url: "/ja/projects/the-arena",
        siteName: "Finn Moffett",
        title: "The Arena · Finn Moffett",
        description: "A 3D survival game.",
        locale: "ja_JP",
        alternateLocale: ["en_GB"],
        images: [image("/ja/projects/the-arena/og.png")],
      },
      twitter: {
        card: "summary_large_image",
        title: "The Arena · Finn Moffett",
        description: "A 3D survival game.",
        images: [image("/ja/projects/the-arena/og.png")],
      },
    });
  });

  it("points the home page at its locale's root and image", () => {
    const { openGraph } = socialFor({ ...base, path: "/", locale: "en" });
    expect(openGraph.url).toBe("/en");
    expect(openGraph.images[0]?.url).toBe("/en/og.png");
  });
});
