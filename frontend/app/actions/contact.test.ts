import { beforeEach, describe, expect, it, vi } from "vitest";

// The action reads the client's address from the request and sends through
// Resend; both are replaced here so only its own logic runs.
let forwardedFor = "203.0.113.1";
vi.mock("next/headers", () => ({
  headers: async () => new Headers({ "x-forwarded-for": forwardedFor }),
}));
const send = vi.fn(async () => true);
vi.mock("@/lib/email.server", () => ({ sendContactEmail: send }));

const { sendContact } = await import("./contact");

const idle = { status: "idle" } as const;
let ipCounter = 0;

function form(fields: Record<string, string>) {
  const data = new FormData();
  const base = {
    locale: "en",
    name: "Aiko Tanaka",
    email: "aiko@example.com",
    message: "Hello, I'd like to talk about a frontend role.",
    website: "",
    startedAt: String(Date.now() - 10_000),
  };
  for (const [k, v] of Object.entries({ ...base, ...fields })) data.set(k, v);
  return data;
}

beforeEach(() => {
  send.mockClear();
  send.mockResolvedValue(true);
  // A fresh address per test, so the shared rate limiter doesn't carry over
  forwardedFor = `203.0.113.${++ipCounter}`;
});

describe("sendContact", () => {
  it("sends a valid message, trimmed, with the page's locale", async () => {
    const state = await sendContact(
      idle,
      form({ locale: "ja", name: "  Aiko  " }),
    );
    expect(state).toEqual({ status: "sent" });
    expect(send).toHaveBeenCalledWith(
      expect.objectContaining({ name: "Aiko" }),
      "ja",
    );
  });

  it("rejects invalid input on the server, whatever the browser checked", async () => {
    const state = await sendContact(
      idle,
      form({ email: "not-an-address", message: "Hi" }),
    );
    expect(state).toMatchObject({
      status: "error",
      formError: "invalid",
      fieldErrors: { email: "email", message: "tooShort" },
      values: { email: "not-an-address", message: "Hi" },
    });
    expect(send).not.toHaveBeenCalled();
  });

  it("pretends to succeed for a filled honeypot, and sends nothing", async () => {
    const state = await sendContact(idle, form({ website: "https://spam" }));
    expect(state).toEqual({ status: "sent" });
    expect(send).not.toHaveBeenCalled();
  });

  it("refuses a form sent too fast or without its timestamp", async () => {
    for (const startedAt of [String(Date.now()), ""]) {
      const state = await sendContact(idle, form({ startedAt }));
      expect(state).toMatchObject({ status: "error", formError: "failed" });
    }
    expect(send).not.toHaveBeenCalled();
  });

  it("rate-limits a script submitting in a loop: 5 per address", async () => {
    const results = [];
    for (let i = 0; i < 7; i++) {
      results.push((await sendContact(idle, form({}))).status);
    }
    expect(results).toEqual([
      "sent",
      "sent",
      "sent",
      "sent",
      "sent",
      "error",
      "error",
    ]);
    expect(send).toHaveBeenCalledTimes(5);
    expect(await sendContact(idle, form({}))).toMatchObject({
      formError: "rateLimited",
    });

    forwardedFor = "198.51.100.7";
    expect((await sendContact(idle, form({}))).status).toBe("sent");
  });

  it("counts invalid submissions too, so a flood of junk is limited", async () => {
    for (let i = 0; i < 5; i++) await sendContact(idle, form({ email: "x" }));
    expect(await sendContact(idle, form({}))).toMatchObject({
      formError: "rateLimited",
    });
  });

  it("keeps what was typed when sending fails, so nothing is lost", async () => {
    send.mockResolvedValue(false);
    expect(
      await sendContact(idle, form({ message: "A message to keep." })),
    ).toEqual({
      status: "error",
      formError: "failed",
      values: {
        name: "Aiko Tanaka",
        email: "aiko@example.com",
        message: "A message to keep.",
      },
    });
  });

  it("sends back no more than the form could hold", async () => {
    const state = await sendContact(
      idle,
      form({ message: "x".repeat(100_000) }),
    );
    expect(state.status === "error" && state.values?.message?.length).toBe(
      5001,
    );
  });

  it("falls back to English for an unknown locale", async () => {
    await sendContact(idle, form({ locale: "fr" }));
    expect(send).toHaveBeenCalledWith(expect.anything(), "en");
  });
});
