import { expect, type Page } from "@playwright/test";

/**
 * On a phone the header's links and switches are in the menu panel: open
 * it. On wider screens they're already in the strip, so it does nothing.
 */
export async function openMenu(page: Page) {
  // By class: its name changes from Menu to Close as it opens
  const toggle = page.locator(".menu-toggle");
  if (!(await toggle.isVisible())) return;
  // A click before hydration does nothing, so try until it opens
  await expect(async () => {
    if ((await toggle.getAttribute("aria-expanded")) !== "true") {
      await toggle.click();
    }
    await expect(toggle).toHaveAttribute("aria-expanded", "true", {
      timeout: 500,
    });
  }).toPass();
}
