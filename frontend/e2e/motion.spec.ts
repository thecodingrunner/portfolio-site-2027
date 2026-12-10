import { expect, test } from "@playwright/test";

const PAGES = [
  "/en",
  "/ja",
  "/en/projects/foreigners-traverse",
  "/en/projects/the-arena",
];

// Decorative linework only: SVG strokes and the dimension line's run.
const DECORATIVE = ".draw-in, .dimension-run";

for (const path of PAGES) {
  test(`${path}: only decorative linework animates`, async ({ page }) => {
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    const targets = await page.evaluate(
      (selector) =>
        document
          .getAnimations()
          .filter((a) => a instanceof CSSAnimation)
          .map((a) => (a.effect as KeyframeEffect | null)?.target)
          .filter((t): t is Element => t instanceof Element)
          .filter((t) => !t.matches(selector))
          .map((t) => t.outerHTML.slice(0, 80)),
      DECORATIVE,
    );
    expect(targets).toEqual([]);
  });

  test(`${path}: reduced motion runs no animations at all`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(path);
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    expect(await page.evaluate(() => document.getAnimations().length)).toBe(0);
    // Linework is drawn in full, not left at its starting point
    const offsets = await page.evaluate(() =>
      [...document.querySelectorAll(".draw-in")].map(
        (el) => getComputedStyle(el).strokeDashoffset,
      ),
    );
    expect(offsets.every((o) => o === "0px" || o === "0")).toBe(true);
  });
}

test("reduced motion: hovering a callout changes it at once", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "no hover on touch screens");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/en/projects/the-arena");
  const leader = page.locator("button.callout .leader").first();
  expect(
    await leader.evaluate((el) => getComputedStyle(el).transitionDuration),
  ).toMatch(/^0s/);
});
