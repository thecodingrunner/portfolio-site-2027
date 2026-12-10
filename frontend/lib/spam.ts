// Cheap signals that a submission came from a script, not a person
// (brief §8, Contact form spam). No third-party script, no cookies.

/** Faster than this, nobody typed a message */
export const MIN_FILL_MS = 3000;

export type SpamVerdict = "ok" | "honeypot" | "tooFast" | "noTimestamp";

export function spamCheck(
  fields: { honeypot: unknown; startedAt: unknown },
  now: number,
): SpamVerdict {
  // A field people can't see or reach: only a bot fills it in
  if (typeof fields.honeypot === "string" && fields.honeypot !== "") {
    return "honeypot";
  }
  // Set by the form when it starts up in the browser
  const startedAt =
    typeof fields.startedAt === "string" && /^\d+$/.test(fields.startedAt)
      ? Number(fields.startedAt)
      : NaN;
  if (!Number.isFinite(startedAt) || startedAt > now) return "noTimestamp";
  if (now - startedAt < MIN_FILL_MS) return "tooFast";
  return "ok";
}
