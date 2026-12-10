// An in-memory sliding-window rate limiter. The site runs as one process on
// one server, so memory is enough; it resets when the app restarts
// (brief §8, Contact form spam).

export type RateLimiter = {
  /** Records a request for `key` if it's allowed */
  check(key: string, now?: number): { ok: boolean; retryAfterMs: number };
  /** Keys currently tracked (for tests) */
  size(): number;
};

export function createRateLimiter({
  limit,
  windowMs,
}: {
  limit: number;
  windowMs: number;
}): RateLimiter {
  const hits = new Map<string, number[]>();

  // Drop keys with nothing left in the window, so a flood of different
  // addresses can't grow the map without bound
  const sweep = (now: number) => {
    for (const [key, times] of hits) {
      if ((times.at(-1) ?? -Infinity) <= now - windowMs) hits.delete(key);
    }
  };

  return {
    check(key, now = Date.now()) {
      sweep(now);
      const recent = (hits.get(key) ?? []).filter((t) => t > now - windowMs);
      if (recent.length >= limit) {
        hits.set(key, recent);
        // Refused requests aren't recorded: retrying doesn't extend the wait
        return { ok: false, retryAfterMs: recent[0]! + windowMs - now };
      }
      recent.push(now);
      hits.set(key, recent);
      return { ok: true, retryAfterMs: 0 };
    },
    size: () => hits.size,
  };
}
