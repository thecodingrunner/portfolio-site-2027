import { describe, expect, it } from "vitest";
import { createRateLimiter } from "./rate-limit";

describe("createRateLimiter", () => {
  const limiter = () => createRateLimiter({ limit: 3, windowMs: 1000 });

  it("allows up to the limit within the window, then refuses", () => {
    const rl = limiter();
    expect([0, 10, 20].map((t) => rl.check("ip", t).ok)).toEqual([
      true,
      true,
      true,
    ]);
    expect(rl.check("ip", 30)).toEqual({ ok: false, retryAfterMs: 970 });
  });

  it("allows again once the oldest request leaves the window", () => {
    const rl = limiter();
    [0, 10, 20].forEach((t) => rl.check("ip", t));
    expect(rl.check("ip", 999).ok).toBe(false);
    expect(rl.check("ip", 1000).ok).toBe(true);
  });

  it("doesn't count refused requests, so hammering doesn't extend the block", () => {
    const rl = limiter();
    [0, 10, 20].forEach((t) => rl.check("ip", t));
    for (let t = 100; t < 1000; t += 100) rl.check("ip", t);
    expect(rl.check("ip", 1000).ok).toBe(true);
  });

  it("counts each key separately", () => {
    const rl = limiter();
    [0, 10, 20].forEach((t) => rl.check("a", t));
    expect(rl.check("a", 30).ok).toBe(false);
    expect(rl.check("b", 30).ok).toBe(true);
  });

  it("forgets keys whose requests have all expired", () => {
    const rl = limiter();
    for (let i = 0; i < 50; i++) rl.check(`ip-${i}`, 0);
    expect(rl.size()).toBe(50);
    rl.check("late", 5000);
    expect(rl.size()).toBe(1);
  });
});
