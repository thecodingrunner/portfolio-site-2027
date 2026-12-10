import { describe, expect, it } from "vitest";
import { MIN_FILL_MS, spamCheck } from "./spam";

const now = 1_000_000;

describe("spamCheck", () => {
  it("passes a human: honeypot empty, form open for a few seconds", () => {
    expect(
      spamCheck({ honeypot: "", startedAt: String(now - 8000) }, now),
    ).toBe("ok");
  });

  it("catches a filled honeypot", () => {
    expect(
      spamCheck(
        { honeypot: "https://spam", startedAt: String(now - 8000) },
        now,
      ),
    ).toBe("honeypot");
  });

  it("catches a form sent faster than a person could fill it", () => {
    expect(
      spamCheck(
        { honeypot: "", startedAt: String(now - MIN_FILL_MS + 1) },
        now,
      ),
    ).toBe("tooFast");
    expect(
      spamCheck({ honeypot: "", startedAt: String(now - MIN_FILL_MS) }, now),
    ).toBe("ok");
  });

  it("rejects a missing, garbled or future timestamp", () => {
    for (const startedAt of [undefined, "", "soon", String(now + 60_000)]) {
      expect(spamCheck({ honeypot: "", startedAt }, now)).toBe("noTimestamp");
    }
  });

  it("treats a missing honeypot field as empty", () => {
    expect(
      spamCheck({ honeypot: undefined, startedAt: String(now - 8000) }, now),
    ).toBe("ok");
  });
});
