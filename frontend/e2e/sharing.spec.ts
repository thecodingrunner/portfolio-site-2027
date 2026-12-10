import { expect, test } from "@playwright/test";

// What a link preview reads: title, language, image and its alt text
const PAGES = [
  {
    path: "/en",
    title: /^Finn Moffett · /,
    locale: "en_GB",
    alt: /^Finn Moffett — /,
  },
  {
    path: "/ja",
    title: /^フィン・モフェット · /,
    locale: "ja_JP",
    alt: /フロントエンドエンジニア/,
  },
  {
    path: "/en/projects/foreigners-traverse",
    title: /^Foreigners Traverse · /,
    locale: "en_GB",
    alt: /^Foreigners Traverse — A bilingual/,
  },
  {
    path: "/ja/projects/the-arena",
    title: /^The Arena · フィン・モフェット/,
    locale: "ja_JP",
    alt: /^The Arena — AIエージェント/,
  },
];

for (const { path, title, locale, alt } of PAGES) {
  test(`${path}: a shared link shows its own title and image`, async ({
    page,
    request,
  }) => {
    await page.goto(path);
    const meta = (property: string) =>
      page.locator(`meta[property="${property}"]`).getAttribute("content");

    expect(await meta("og:title")).toMatch(title);
    expect(await meta("og:locale")).toBe(locale);
    expect(await meta("og:image:alt")).toMatch(alt);
    expect(
      await page.locator('meta[name="twitter:card"]').getAttribute("content"),
    ).toBe("summary_large_image");

    const image = new URL((await meta("og:image"))!);
    expect(image.pathname).toBe(`${path}/og.png`);
    const res = await request.get(image.pathname);
    expect(res.status()).toBe(200);
    expect(res.headers()["content-type"]).toBe("image/png");
  });
}

test("the sitemap and robots.txt are served", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  expect(xml).toContain(
    "<loc>https://finnmoffett.com/ja/projects/the-arena</loc>",
  );
  expect(xml).toContain('hreflang="x-default"');

  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain(
    "Sitemap: https://finnmoffett.com/sitemap.xml",
  );
});
