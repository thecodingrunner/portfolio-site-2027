import { expect, test, type Page } from "@playwright/test";
import { getProjectPage, PROJECT_SHEET_SLUGS } from "@/content";

const view = (page: Page) => page.locator("figure .card-view");
/** The screenshot's box: balloon positions are percentages of it */
const picture = (page: Page) => view(page).locator("[data-picture]");
const balloon = (page: Page, n: number) =>
  view(page).locator(`[data-balloon="${n}"]`);
const callouts = (page: Page) => page.locator("button.callout");

/**
 * Hover, focus or tap the first callout until its balloon lights up: an
 * event before hydration has no handler yet, and isn't replayed.
 */
async function firstHighlight(page: Page, act: () => Promise<void>) {
  await expect(async () => {
    await act();
    await expect(balloon(page, 1)).toHaveClass(/balloon-active/, {
      timeout: 500,
    });
  }).toPass();
}

for (const slug of PROJECT_SHEET_SLUGS) {
  const { callouts: data } = getProjectPage(slug, "en")!.project.sheet;

  test.describe(`/en/projects/${slug}`, () => {
    test.beforeEach(async ({ page }) => {
      await page.goto(`/en/projects/${slug}`);
    });

    test("pins each balloon where content puts it on the screenshot", async ({
      page,
    }) => {
      const box = (await picture(page).boundingBox())!;
      for (const [i, c] of data.entries()) {
        const b = (await balloon(page, i + 1).boundingBox())!;
        const x = ((b.x + b.width / 2 - box.x) / box.width) * 100;
        const y = ((b.y + b.height / 2 - box.y) / box.height) * 100;
        // Within half a percent, allowing for the view's border
        expect(Math.abs(x - c.x)).toBeLessThan(0.5);
        expect(Math.abs(y - c.y)).toBeLessThan(0.5);
      }
    });

    test("highlights a callout's balloon by mouse", async ({
      page,
      isMobile,
    }) => {
      test.skip(isMobile, "no hover on touch screens");
      await firstHighlight(page, async () => {
        await page.mouse.move(0, 0);
        await callouts(page).first().hover();
      });
      for (let i = 0; i < data.length; i++) {
        await callouts(page).nth(i).hover();
        await expect(balloon(page, i + 1)).toHaveClass(/balloon-active/);
        await expect(view(page).locator(".balloon-active")).toHaveCount(1);
      }
      await page.mouse.move(0, 0);
      await expect(view(page).locator(".balloon-active")).toHaveCount(0);
    });

    test("highlights each balloon in turn by keyboard", async ({ page }) => {
      await firstHighlight(page, async () => {
        await callouts(page).first().blur();
        await callouts(page).first().focus();
      });
      for (let i = 0; i < data.length; i++) {
        if (i > 0) await page.keyboard.press("Tab");
        await expect(callouts(page).nth(i)).toBeFocused();
        await expect(balloon(page, i + 1)).toHaveClass(/balloon-active/);
      }
    });

    test("highlights a callout's balloon by touch", async ({
      page,
      isMobile,
    }) => {
      test.skip(!isMobile, "touch runs on the mobile project");
      await firstHighlight(page, () => callouts(page).first().tap());
      for (let i = 0; i < data.length; i++) {
        await callouts(page).nth(i).tap();
        await expect(balloon(page, i + 1)).toHaveClass(/balloon-active/);
        await expect(view(page).locator(".balloon-active")).toHaveCount(1);
      }
    });

    test("doesn't shift the layout while it loads", async ({ page }) => {
      await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
      const shift = await page.evaluate(
        () =>
          new Promise<number>((resolve) => {
            let total = 0;
            new PerformanceObserver((list) => {
              for (const e of list.getEntries()) {
                total += (e as PerformanceEntry & { value: number }).value;
              }
            }).observe({ type: "layout-shift", buffered: true });
            setTimeout(() => resolve(total), 500);
          }),
      );
      expect(shift).toBe(0);
    });
  });
}

test("the Japanese page has no English labels from the template", async ({
  page,
}) => {
  await page.goto("/ja/projects/foreigners-traverse");
  await expect(page.getByText("図面 04／07 — 制作実績")).toBeVisible();
  for (const english of [
    "Callouts",
    "Case study",
    "Key decisions",
    "All projects",
  ]) {
    await expect(page.getByText(english, { exact: true })).toHaveCount(0);
  }
});

test("links to the neighbouring sheets", async ({ page }) => {
  await page.goto("/en/projects/the-arena");
  const nav = page.getByRole("navigation", { name: "Adjacent sheets" });
  await expect(nav.getByRole("link", { name: /Citifi/ })).toHaveAttribute(
    "href",
    "/en#citifi",
  );
  await nav.getByRole("link", { name: /Contact/ }).click();
  await expect(page).toHaveURL(/\/en#contact$/);
  await expect(page.locator("#contact")).toBeInViewport();
});

test("stamps only the preliminary project", async ({ page }) => {
  await page.goto("/en/projects/the-arena");
  await expect(page.locator("main .stamp")).toHaveText(
    "Preliminary — not for construction",
  );
  await page.goto("/en/projects/foreigners-traverse");
  await expect(page.locator("main .stamp")).toHaveCount(0);
});
