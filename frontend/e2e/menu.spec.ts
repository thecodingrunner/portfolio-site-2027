import { expect, test, type Page } from "@playwright/test";
import { openMenu } from "./helpers";

// The phone header: links and switches in a panel behind a Menu button.
test.describe("the phone menu", () => {
  test.use({ viewport: { width: 390, height: 700 } });

  const toggle = (page: Page) => page.locator(".menu-toggle");
  const nav = (page: Page) => page.getByRole("navigation", { name: "Sheets" });

  test.beforeEach(async ({ page }) => {
    await page.goto("/en");
  });

  test("hides the links until opened, then moves focus into the panel", async ({
    page,
  }) => {
    await expect(nav(page)).toBeHidden();
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await openMenu(page);
    await expect(nav(page)).toBeVisible();
    await expect(nav(page).getByRole("link").first()).toBeFocused();
  });

  test("closes on Escape and returns focus to the button", async ({ page }) => {
    await openMenu(page);
    await page.keyboard.press("Escape");
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await expect(toggle(page)).toBeFocused();
    await expect(nav(page)).toBeHidden();
  });

  test("closes when a sheet link is chosen", async ({ page }) => {
    await openMenu(page);
    await nav(page)
      .getByRole("link", { name: /Contact/ })
      .click();
    await expect(page).toHaveURL(/#contact$/);
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator("#contact")).toBeInViewport();
  });

  test("closes when focus tabs out of the panel", async ({ page }) => {
    await openMenu(page);
    // Five sheet links, two language links, two theme buttons
    for (let i = 0; i < 9; i++) await page.keyboard.press("Tab");
    await expect(toggle(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("the button is a 44px target", async ({ page }) => {
    const box = await toggle(page).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  });
});

test("wider screens show the links in the strip, with no menu button", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.goto("/en");
  await expect(page.locator(".menu-toggle")).toBeHidden();
  await expect(page.getByRole("navigation", { name: "Sheets" })).toBeVisible();
});
