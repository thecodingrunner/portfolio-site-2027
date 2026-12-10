"use server";

// The contact form's Server Action: the app's only write path (brief §3,
// rule 6). Anyone can POST to it, so it trusts nothing the browser sent:
// spam signals → rate limit → validation → email.
import { headers } from "next/headers";
import { clientIp } from "@/lib/client-ip";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactInput,
  type FieldErrors,
} from "@/lib/contact-schema";
import { sendContactEmail } from "@/lib/email.server";
import { DEFAULT_LOCALE, isLocale } from "@/lib/locale";
import { createRateLimiter } from "@/lib/rate-limit";
import { spamCheck } from "@/lib/spam";

export type ContactFormError = "invalid" | "rateLimited" | "failed";

export type ContactState =
  | { status: "idle" }
  | { status: "sent" }
  | {
      status: "error";
      formError: ContactFormError;
      fieldErrors?: FieldErrors;
      /** What was typed, so the form can put it back */
      values: Partial<ContactInput>;
    };

// 5 messages per address per 10 minutes (brief §8). One process on one
// server, so memory is enough; it resets on restart.
const limiter = createRateLimiter({ limit: 5, windowMs: 10 * 60 * 1000 });

/** Proxies in front of the app that append to X-Forwarded-For */
const TRUSTED_HOPS = Number(process.env.TRUSTED_PROXY_HOPS ?? 1);

const text = (v: FormDataEntryValue | null, max: number) =>
  typeof v === "string" ? v.slice(0, max + 1) : "";

export async function sendContact(
  _previous: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Root params aren't available in actions, so the form sends its locale
  const rawLocale = formData.get("locale");
  const locale =
    typeof rawLocale === "string" && isLocale(rawLocale)
      ? rawLocale
      : DEFAULT_LOCALE;
  const raw = {
    name: formData.get("name"),
    email: formData.get("email"),
    message: formData.get("message"),
  };
  const values = {
    name: text(raw.name, CONTACT_LIMITS.name),
    email: text(raw.email, CONTACT_LIMITS.email),
    message: text(raw.message, CONTACT_LIMITS.messageMax),
  };

  const spam = spamCheck(
    { honeypot: formData.get("website"), startedAt: formData.get("startedAt") },
    Date.now(),
  );
  // A bot that filled the honeypot is told it worked, so it doesn't adapt
  if (spam === "honeypot") return { status: "sent" };
  if (spam !== "ok") return { status: "error", formError: "failed", values };

  const forwarded = (await headers()).get("x-forwarded-for");
  const ip = clientIp(forwarded, TRUSTED_HOPS) ?? "unknown";
  if (!limiter.check(ip).ok) {
    return { status: "error", formError: "rateLimited", values };
  }

  const result = validateContact(raw);
  if (!result.ok) {
    return {
      status: "error",
      formError: "invalid",
      fieldErrors: result.errors,
      values,
    };
  }

  const sent = await sendContactEmail(result.data, locale);
  return sent
    ? { status: "sent" }
    : { status: "error", formError: "failed", values };
}
