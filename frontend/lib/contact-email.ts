import type { ContactInput } from "./contact-schema";
import type { Locale } from "./locale";

/**
 * The email Finn receives, as Resend's API takes it. Plain text only: a
 * message is shown exactly as typed, and HTML in it is never rendered.
 * Written in English for Finn, whichever page it was sent from.
 */
export function buildContactEmail(
  data: ContactInput,
  locale: Locale,
  { from, to }: { from: string; to: string },
) {
  return {
    from,
    to: [to],
    reply_to: data.email,
    subject: `Portfolio message from ${data.name}`,
    text: [
      `From: ${data.name} <${data.email}>`,
      `Page: /${locale}`,
      "",
      data.message,
    ].join("\n"),
  };
}
