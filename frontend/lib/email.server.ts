import "server-only";
import type { ContactInput } from "./contact-schema";
import { buildContactEmail } from "./contact-email";
import type { Locale } from "./locale";

/**
 * Delivers a contact message through Resend. The API key is read here, in
 * a server-only module, from a server environment variable: never a
 * NEXT_PUBLIC_ one, so it can't reach a client bundle.
 *
 * CONTACT_EMAIL_TRANSPORT=console logs instead of sending (for e2e runs);
 * never set it in production.
 */
export async function sendContactEmail(
  data: ContactInput,
  locale: Locale,
): Promise<boolean> {
  if (process.env.CONTACT_EMAIL_TRANSPORT === "console") {
    console.info(`[contact] would send a message from /${locale}`);
    return true;
  }

  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM_EMAIL;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!key || !from || !to) {
    console.error(
      "[contact] RESEND_API_KEY, CONTACT_FROM_EMAIL and CONTACT_TO_EMAIL must all be set",
    );
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(buildContactEmail(data, locale, { from, to })),
      signal: AbortSignal.timeout(10_000),
    });
    // Log the status only: a message's contents are personal data
    if (!res.ok) console.error(`[contact] Resend answered ${res.status}`);
    return res.ok;
  } catch (error) {
    console.error("[contact] couldn't reach Resend", error);
    return false;
  }
}
