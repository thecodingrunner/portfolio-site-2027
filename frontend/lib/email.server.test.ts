import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

// `server-only` throws outside a React Server environment; this test is one
vi.mock("server-only", () => ({}));
const { sendContactEmail } = await import("./email.server");

const message = {
  name: "Aiko Tanaka",
  email: "aiko@example.com",
  message: "Hello, I'd like to talk about a frontend role.",
};

const fetchMock = vi.fn<typeof fetch>();

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock);
  vi.stubEnv("CONTACT_EMAIL_TRANSPORT", "");
  vi.stubEnv("RESEND_API_KEY", "re_test");
  vi.stubEnv("CONTACT_FROM_EMAIL", "Portfolio <form@example.com>");
  vi.stubEnv("CONTACT_TO_EMAIL", "inbox@example.com");
  vi.spyOn(console, "error").mockImplementation(() => {});
  fetchMock.mockReset();
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

describe("sendContactEmail", () => {
  it("sends through Resend with the key and reports success", async () => {
    fetchMock.mockResolvedValue(new Response("{}", { status: 200 }));
    await expect(sendContactEmail(message, "ja")).resolves.toBe(true);
    const [url, init] = fetchMock.mock.calls[0]!;
    expect(url).toBe("https://api.resend.com/emails");
    expect(new Headers(init?.headers).get("authorization")).toBe(
      "Bearer re_test",
    );
  });

  // Each failure resolves to false, which the form shows as "couldn't
  // send, try again or email me", with the message kept. Nothing throws.
  it("reports failure when Resend answers with an error", async () => {
    fetchMock.mockResolvedValue(new Response("down", { status: 503 }));
    await expect(sendContactEmail(message, "en")).resolves.toBe(false);
  });

  it("reports failure when Resend can't be reached", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"));
    await expect(sendContactEmail(message, "en")).resolves.toBe(false);
  });

  it("reports failure when Resend doesn't answer in time", async () => {
    fetchMock.mockRejectedValue(
      new DOMException("The operation timed out", "TimeoutError"),
    );
    await expect(sendContactEmail(message, "en")).resolves.toBe(false);
  });

  it("reports failure, without calling Resend, when a setting is missing", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    await expect(sendContactEmail(message, "en")).resolves.toBe(false);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("never logs the message's contents", async () => {
    fetchMock.mockResolvedValue(new Response("bad", { status: 422 }));
    await sendContactEmail(message, "en");
    const logged = JSON.stringify(vi.mocked(console.error).mock.calls);
    expect(logged).not.toContain(message.email);
    expect(logged).not.toContain(message.message);
  });
});
