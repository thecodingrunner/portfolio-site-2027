import { expect, test } from "@playwright/test";
import { openMenu } from "./helpers";

// A 390×844 iPhone shows about 390×660 in Safari with its toolbars up.
test.describe("first screen on a phone", () => {
  test.use({ viewport: { width: 390, height: 660 } });

  for (const [locale, facts, links] of [
    [
      "en",
      ["Finn", "Frontend developer", "United Kingdom", "JLPT N1"],
      ["Download CV", "GitHub", "Contact"],
    ],
    [
      "ja",
      ["Finn", "フロントエンドエンジニア", "英国在住", "JLPT N1"],
      ["職務経歴書（PDF）", "GitHub", "お問い合わせ"],
    ],
  ] as const) {
    test(`/${locale} shows name, role, location, languages and the links`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      const cover = page.locator("#cover");
      for (const text of facts) {
        await expect(cover.getByText(text).first()).toBeInViewport({
          ratio: 1,
        });
      }
      for (const name of links) {
        await expect(
          cover.getByRole("link", { name, exact: false }),
        ).toBeInViewport({ ratio: 1 });
      }
    });
  }
});

test.describe("page structure", () => {
  for (const locale of ["en", "ja"]) {
    test(`/${locale} has one h1 and every sheet labelled by an h2`, async ({
      page,
    }) => {
      await page.goto(`/${locale}`);
      await expect(page.locator("h1")).toHaveCount(1);
      for (const id of ["about", "bom", "projects", "contact"]) {
        const sheet = page.locator(`section#${id}`);
        const labelledBy = await sheet.getAttribute("aria-labelledby");
        await expect(page.locator(`h2#${labelledBy}`)).toHaveCount(1);
      }
    });
  }

  test("the header links reach each sheet", async ({ page }) => {
    await page.goto("/en");
    await openMenu(page);
    const nav = page.getByRole("navigation", { name: "Sheets" });
    for (const id of ["cover", "about", "bom", "projects", "contact"]) {
      await expect(nav.locator(`a[href="/en#${id}"]`)).toHaveCount(1);
      await expect(page.locator(`#${id}`)).toHaveCount(1);
    }
  });

  test("only projects with a page get an Open sheet link", async ({ page }) => {
    await page.goto("/en");
    const open = page.getByRole("link", { name: "Open sheet" });
    await expect(open).toHaveCount(2);
    await expect(page.locator('a[href="/en/projects/the-arena"]')).toHaveCount(
      1,
    );
    await expect(
      page.locator('a[href="/en/projects/foreigners-traverse"]'),
    ).toHaveCount(1);
  });
});
