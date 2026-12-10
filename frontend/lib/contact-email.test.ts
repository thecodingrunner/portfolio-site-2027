import { describe, expect, it } from "vitest";
import { buildContactEmail } from "./contact-email";

const data = {
  name: "Aiko Tanaka",
  email: "aiko@example.com",
  message: "<b>Hello</b>\nSecond line",
};

describe("buildContactEmail", () => {
  it("sends to Finn, from the site's address, replying to the sender", () => {
    const email = buildContactEmail(data, "ja", {
      from: "Portfolio <form@example.com>",
      to: "inbox@example.com",
    });
    expect(email).toMatchObject({
      from: "Portfolio <form@example.com>",
      to: ["inbox@example.com"],
      reply_to: "aiko@example.com",
      subject: "Portfolio message from Aiko Tanaka",
    });
  });

  it("is plain text only, so HTML in a message is never rendered", () => {
    const email = buildContactEmail(data, "en", {
      from: "f@example.com",
      to: "t@example.com",
    });
    expect(email).not.toHaveProperty("html");
    expect(email.text).toContain("<b>Hello</b>\nSecond line");
  });

  it("says which language version of the page it came from", () => {
    const opts = { from: "f@example.com", to: "t@example.com" };
    expect(buildContactEmail(data, "ja", opts).text).toContain("Page: /ja");
    expect(buildContactEmail(data, "en", opts).text).toContain("Page: /en");
  });
});
