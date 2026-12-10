import { expect, test, type Page } from "@playwright/test";
import { openMenu } from "./helpers";

// Page ground colours (--fm-paper in globals.css), as computed styles report them.
const PAPER_BG = "rgb(244, 241, 232)";
const BLUEPRINT_BG = "rgb(18, 38, 63)";

const html = (page: Page) => page.locator("html");
const bodyBackground = (page: Page) =>
  page.evaluate(() => getComputedStyle(document.body).backgroundColor);
const themeButton = (page: Page, name: string) =>
  page.getByRole("group", { name: "Theme" }).getByRole("button", { name });

test("a saved Blueprint applies with all app JavaScript blocked", async ({
  page,
}) => {
  // Only the inline <head> script can run: React never loads or hydrates.
  await page.route("**/_next/static/**/*.js", (route) => route.abort());
  await page.addInitScript(() => localStorage.setItem("theme", "blueprint"));

  await page.goto("/en");

  await expect(html(page)).toHaveAttribute("data-theme", "blueprint");
  expect(await bodyBackground(page)).toBe(BLUEPRINT_BG);
});

test("with nothing saved, a dark OS gets Blueprint and a light OS gets Paper", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "dark" });
  await page.goto("/en");
  await expect(html(page)).toHaveAttribute("data-theme", "blueprint");

  await page.emulateMedia({ colorScheme: "light" });
  await page.reload();
  await expect(html(page)).toHaveAttribute("data-theme", "paper");
  expect(await bodyBackground(page)).toBe(PAPER_BG);
});

test("picking a theme applies it, marks it pressed, and survives a reload", async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/en");
  await openMenu(page);
  const blueprint = themeButton(page, "Blueprint");
  const paper = themeButton(page, "Paper");

  // Hydrated: aria-pressed now reflects the attribute.
  await expect(paper).toHaveAttribute("aria-pressed", "true");

  await blueprint.click();
  await expect(html(page)).toHaveAttribute("data-theme", "blueprint");
  await expect(blueprint).toHaveAttribute("aria-pressed", "true");
  await expect(paper).toHaveAttribute("aria-pressed", "false");
  expect(await page.evaluate(() => localStorage.getItem("theme"))).toBe(
    "blueprint",
  );

  await page.reload();
  await expect(html(page)).toHaveAttribute("data-theme", "blueprint");
  await openMenu(page);
  await expect(blueprint).toHaveAttribute("aria-pressed", "true");
});

test("a choice made in one tab is applied in another", async ({ context }) => {
  const first = await context.newPage();
  const second = await context.newPage();
  await first.emulateMedia({ colorScheme: "light" });
  await second.emulateMedia({ colorScheme: "light" });
  await first.goto("/en");
  await second.goto("/en");
  await openMenu(first);
  await openMenu(second);
  await expect(themeButton(second, "Paper")).toHaveAttribute(
    "aria-pressed",
    "true",
  );

  await themeButton(first, "Blueprint").click();

  await expect(html(second)).toHaveAttribute("data-theme", "blueprint");
  await expect(themeButton(second, "Blueprint")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("the Japanese switch uses Japanese labels", async ({ page }) => {
  await page.goto("/ja");
  await openMenu(page);
  const group = page.getByRole("group", { name: "テーマ" });
  await expect(group.getByRole("button", { name: "製図用紙" })).toBeVisible();
  await expect(group.getByRole("button", { name: "青図" })).toBeVisible();
});

test("theme buttons meet the 44px tap-target minimum", async ({ page }) => {
  await page.goto("/en");
  await openMenu(page);
  for (const name of ["Paper", "Blueprint"]) {
    const box = await themeButton(page, name).boundingBox();
    expect(box?.height).toBeGreaterThanOrEqual(44);
    expect(box?.width).toBeGreaterThanOrEqual(44);
  }
});
