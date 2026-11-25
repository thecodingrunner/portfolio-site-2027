import { expect, test } from "@playwright/test";

for (const locale of ["en", "ja"]) {
  test(`/${locale} renders with the right lang`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  });
}
