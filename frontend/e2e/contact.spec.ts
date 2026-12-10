import { expect, test, type Page } from "@playwright/test";

let ip = 0;

// Each test is its own visitor: the app trusts the last X-Forwarded-For
// entry (no proxy in front of it here), so a fresh address gets a fresh
// rate limit. The browser's clock runs a minute behind, so the form looks
// like it took a person a while to fill in.
test.beforeEach(async ({ page }, info) => {
  await page.setExtraHTTPHeaders({
    "x-forwarded-for": `198.51.${info.workerIndex}.${++ip}`,
  });
  await page.clock.install({ time: new Date(Date.now() - 60_000) });
});

const form = (page: Page) => page.locator("#contact form");
const status = (page: Page) => form(page).getByRole("status");

async function fill(
  page: Page,
  fields: { name?: string; email?: string; message?: string },
) {
  const labels = {
    name: /Name|お名前/,
    email: /Email|メールアドレス/,
    message: /Message|お問い合わせ内容/,
  };
  for (const [field, value] of Object.entries(fields)) {
    await form(page)
      .getByLabel(labels[field as keyof typeof labels], { exact: false })
      .fill(value);
  }
}

const valid = {
  name: "Aiko Tanaka",
  email: "aiko@example.com",
  message: "Hello, I'd like to talk about a frontend role.",
};

async function submit(page: Page) {
  await form(page)
    .getByRole("button", { name: /Send message|送信する/ })
    .click();
}

test("sends a message and announces it", async ({ page }) => {
  await page.goto("/en#contact");
  await fill(page, valid);
  await submit(page);
  await expect(status(page)).toHaveText("Message sent. Thank you.");
  // The form clears for the next message
  await expect(form(page).getByLabel("Name")).toHaveValue("");
});

test("checks the fields in the browser first, without sending", async ({
  page,
}) => {
  let posted = false;
  page.on("request", (r) => {
    if (r.method() === "POST") posted = true;
  });
  await page.goto("/en#contact");
  await fill(page, { email: "aiko@", message: "Hi" });
  await submit(page);

  await expect(status(page)).toHaveText("Please check the highlighted fields.");
  const name = form(page).getByLabel("Name");
  await expect(name).toBeFocused();
  await expect(name).toHaveAttribute("aria-invalid", "true");
  await expect(name).toHaveAccessibleDescription("Please fill this in.");
  await expect(form(page).getByLabel("Email")).toHaveAccessibleDescription(
    "Please enter a valid email address.",
  );
  await expect(form(page).getByLabel("Message")).toHaveAccessibleDescription(
    "Please write at least 10 characters.",
  );
  expect(posted).toBe(false);
});

test("rate-limits repeated sends and keeps what was typed", async ({
  page,
}) => {
  await page.goto("/en#contact");
  for (let i = 0; i < 5; i++) {
    await fill(page, valid);
    await submit(page);
    await expect(status(page)).toHaveText("Message sent. Thank you.");
  }
  await fill(page, valid);
  await submit(page);
  await expect(status(page)).toHaveText(
    "Too many messages from this connection. Please try again later.",
  );
  await expect(form(page).getByLabel("Message")).toHaveValue(valid.message);
});

test("speaks Japanese on the Japanese page", async ({ page }) => {
  await page.goto("/ja#contact");
  await submit(page);
  await expect(status(page)).toHaveText("入力内容をご確認ください。");
  await expect(form(page).getByLabel("お名前")).toHaveAccessibleDescription(
    "入力してください。",
  );
  await fill(page, valid);
  await submit(page);
  await expect(status(page)).toHaveText("送信しました。ありがとうございます。");
});

test("the honeypot is out of reach: hidden and not tabbable", async ({
  page,
}) => {
  await page.goto("/en#contact");
  const trap = form(page).locator('input[name="website"]');
  await expect(trap).toHaveAttribute("tabindex", "-1");
  await expect(form(page).getByRole("textbox")).toHaveCount(3);
});

test("the submit button is a 44px target", async ({ page }) => {
  await page.goto("/en#contact");
  const box = await form(page)
    .getByRole("button", { name: "Send message" })
    .boundingBox();
  expect(box?.height).toBeGreaterThanOrEqual(44);
});
