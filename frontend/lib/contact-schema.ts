// The contact form's rules, shared by the browser (for quick feedback) and
// the Server Action (the real check). Errors are codes, not sentences: the
// form shows them in the page's language from content.
import { z } from "zod";

export const CONTACT_LIMITS = {
  name: 100,
  /** The longest address SMTP allows */
  email: 254,
  messageMin: 10,
  messageMax: 5000,
} as const;

export type ContactField = "name" | "email" | "message";
export type FieldError = "required" | "email" | "tooShort" | "tooLong";
export type FieldErrors = Partial<Record<ContactField, FieldError>>;
export type ContactInput = Record<ContactField, string>;

/** Anything that isn't a string (a missing field, a file) counts as missing */
const asString = (v: unknown) => (typeof v === "string" ? v : "");

const schema = z.object({
  // One line, single-spaced: the name goes into the email's subject
  name: z.preprocess(
    (v) => asString(v).replace(/\s+/g, " ").trim(),
    z
      .string()
      .min(1, { error: "required" })
      .max(CONTACT_LIMITS.name, { error: "tooLong" }),
  ),
  email: z.preprocess(
    (v) => asString(v).trim(),
    z
      .string()
      .min(1, { error: "required" })
      .max(CONTACT_LIMITS.email, { error: "tooLong" })
      .pipe(z.email({ error: "email" })),
  ),
  message: z.preprocess(
    (v) => asString(v).trim(),
    z
      .string()
      .min(1, { error: "required" })
      .min(CONTACT_LIMITS.messageMin, { error: "tooShort" })
      .max(CONTACT_LIMITS.messageMax, { error: "tooLong" }),
  ),
});

export function validateContact(
  input: Record<string, unknown>,
): { ok: true; data: ContactInput } | { ok: false; errors: FieldErrors } {
  const result = schema.safeParse(input);
  if (result.success) return { ok: true, data: result.data };
  const errors: FieldErrors = {};
  for (const issue of result.error.issues) {
    const field = issue.path[0] as ContactField;
    // The first problem with a field is the one worth fixing first
    errors[field] ??= issue.message as FieldError;
  }
  return { ok: false, errors };
}
