import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { openMenu } from "./helpers";

const PAGES = [
  "/en",
  "/ja",
  "/en/projects/foreigners-traverse",
  "/ja/projects/foreigners-traverse",
  "/en/projects/the-arena",
  "/ja/projects/the-arena",
];

// WCAG 2.2 A and AA, plus axe's best practices
const TAGS = [
  "wcag2a",
  "wcag2aa",
  "wcag21a",
  "wcag21aa",
  "wcag22aa",
  "best-practice",
];

async function violations(page: Page) {
  const { violations } = await new AxeBuilder({ page })
    .withTags(TAGS)
    .analyze();
  return violations.map(
    (v) =>
      `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes
        .slice(0, 3)
        .map((n) => n.target.join(" "))
        .join("\n  ")}`,
  );
}

for (const theme of ["paper", "blueprint"] as const) {
  for (const path of PAGES) {
    test(`${path} in ${theme}: no axe violations`, async ({ page }) => {
      await page.addInitScript((t) => localStorage.setItem("theme", t), theme);
      await page.emulateMedia({ reducedMotion: "reduce" });
      await page.goto(path);
      expect(await violations(page)).toEqual([]);
    });
  }
}

test("the open phone menu has no axe violations", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 800 });
  await page.goto("/ja");
  await openMenu(page);
  expect(await violations(page)).toEqual([]);
});

test("the contact form showing errors has no axe violations", async ({
  page,
}) => {
  await page.goto("/en#contact");
  await page
    .locator("#contact form")
    .getByRole("button", { name: "Send message" })
    .click();
  await expect(
    page.locator("#contact form [aria-invalid]").first(),
  ).toBeVisible();
  expect(await violations(page)).toEqual([]);
});
