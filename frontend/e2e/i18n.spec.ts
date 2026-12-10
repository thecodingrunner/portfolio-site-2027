import { expect, test } from "@playwright/test";
import { openMenu } from "./helpers";

test.describe("the root redirect", () => {
  for (const [browserLocale, expected] of [
    ["ja-JP", "/ja"],
    ["en-GB", "/en"],
    ["fr-FR", "/en"],
  ] as const) {
    test(`a ${browserLocale} browser lands on ${expected}`, async ({
      browser,
    }) => {
      const context = await browser.newContext({ locale: browserLocale });
      const page = await context.newPage();
      await page.goto("/");
      await expect(page).toHaveURL(expected);
      await context.close();
    });
  }

  // Regression: a matcher that lost its escaped dot skipped every path
  // longer than one character, so only "/" ever reached the proxy.
  test("a path without a locale keeps its path", async ({ browser }) => {
    const context = await browser.newContext({ locale: "ja-JP" });
    const page = await context.newPage();
    await page.goto("/projects/the-arena");
    await expect(page).toHaveURL("/ja/projects/the-arena");
    await context.close();
  });

  test("files are served without a redirect", async ({ request }) => {
    const response = await request.get("/favicon.ico", { maxRedirects: 0 });
    expect(response.status()).toBe(200);
  });

  test("a manual switch beats Accept-Language on the next visit to /", async ({
    browser,
  }) => {
    const context = await browser.newContext({ locale: "ja-JP" });
    const page = await context.newPage();
    await page.goto("/");
    await expect(page).toHaveURL("/ja");

    await openMenu(page);
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL("/en");

    await page.goto("/");
    await expect(page).toHaveURL("/en");
    await context.close();
  });
});

test.describe("the language switch", () => {
  test("keeps you on the same project page", async ({ page }) => {
    await page.goto("/en/projects/the-arena");
    await openMenu(page);
    await page.getByRole("link", { name: "日本語", exact: true }).click();
    await expect(page).toHaveURL("/ja/projects/the-arena");
    await expect(page.locator("html")).toHaveAttribute("lang", "ja");

    await openMenu(page);
    await page.getByRole("link", { name: "EN", exact: true }).click();
    await expect(page).toHaveURL("/en/projects/the-arena");
  });

  test("marks the current language", async ({ page }) => {
    await page.goto("/ja");
    await openMenu(page);
    await expect(
      page.getByRole("link", { name: "日本語", exact: true }),
    ).toHaveAttribute("aria-current", "page");
    await expect(
      page.getByRole("link", { name: "EN", exact: true }),
    ).not.toHaveAttribute("aria-current");
  });

  test("links meet the 44px tap-target minimum", async ({ page }) => {
    await page.goto("/en");
    await openMenu(page);
    for (const name of ["EN", "日本語"]) {
      const box = await page
        .getByRole("link", { name, exact: true })
        .boundingBox();
      expect(box?.height).toBeGreaterThanOrEqual(44);
    }
  });
});

test.describe("metadata in the built HTML", () => {
  for (const [path, locale, title] of [
    [
      "/projects/the-arena",
      "ja",
      "The Arena · フィン・モフェット · フロントエンドエンジニア",
    ],
    ["", "en", "Finn Moffett · Frontend developer"],
  ] as const) {
    test(`/${locale}${path} has lang, title, canonical and hreflang`, async ({
      request,
    }) => {
      const html = await (await request.get(`/${locale}${path}`)).text();
      const origin = "https://finnmoffett.com";

      expect(html).toContain(`<html lang="${locale}"`);
      expect(html).toContain(`<title>${title}</title>`);
      expect(html).toContain(
        `<link rel="canonical" href="${origin}/${locale}${path}"/>`,
      );
      for (const l of ["en", "ja"]) {
        expect(html).toContain(
          `<link rel="alternate" hrefLang="${l}" href="${origin}/${l}${path}"/>`,
        );
      }
      expect(html).toContain(
        // The Metadata API writes the root as the bare origin, no slash
        `<link rel="alternate" hrefLang="x-default" href="${origin}${path}"/>`,
      );
    });
  }
});

test.describe("unknown pages", () => {
  for (const path of ["/en/projects/nope", "/ja/projects/kanjify"]) {
    test(`${path} is a 404`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(404);
    });
  }
});
