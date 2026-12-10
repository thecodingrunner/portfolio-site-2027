/**
 * The client's address from X-Forwarded-For. Each proxy appends the address
 * it received from, so only the entries added by our own proxies can be
 * trusted; anything before them the client may have sent itself.
 * `trustedHops` is how many proxies sit in front of the app.
 */
export function clientIp(
  forwardedFor: string | null,
  trustedHops: number,
): string | null {
  const chain = (forwardedFor ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  if (chain.length === 0) return null;
  return chain[Math.max(0, chain.length - trustedHops)] ?? null;
}
