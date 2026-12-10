import { expect, test } from "@playwright/test";

for (const locale of ["en", "ja"]) {
  test(`/${locale} renders with the right lang`, async ({ page }) => {
    await page.goto(`/${locale}`);
    await expect(page.locator("html")).toHaveAttribute("lang", locale);
  });
}

// The kitchen sink is a *.dev.tsx route, built only under `next dev`.
// These tests run against a production build, where it must not exist.
for (const locale of ["en", "ja"]) {
  test(`/${locale}/dev is not in the production build`, async ({ page }) => {
    const response = await page.goto(`/${locale}/dev`);
    expect(response?.status()).toBe(404);
  });
}
