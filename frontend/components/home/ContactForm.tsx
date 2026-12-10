"use client";

import {
  useActionState,
  useEffect,
  useId,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  sendContact,
  type ContactFormError,
  type ContactState,
} from "@/app/actions/contact";
import { Button } from "@/components/ui/Button";
import type { LocalizedSite } from "@/content";
import {
  CONTACT_LIMITS,
  validateContact,
  type ContactField,
  type FieldError,
  type FieldErrors,
} from "@/lib/contact-schema";
import type { Locale } from "@/lib/locale";
import { fillTemplate } from "@/lib/template";

export type ContactFormProps = {
  copy: LocalizedSite["contact"];
  /** Sent with the form: Server Actions can't read the route's locale */
  locale: Locale;
};

const FIELDS = ["name", "email", "message"] as const;
const MAX: Record<ContactField, number> = {
  name: CONTACT_LIMITS.name,
  email: CONTACT_LIMITS.email,
  message: CONTACT_LIMITS.messageMax,
};

const IDLE: ContactState = { status: "idle" };

/**
 * The contact form. The same schema checks it here, for quick feedback,
 * and in the Server Action, which is the check that counts. Field errors
 * sit under their fields (aria-describedby); the outcome is announced in
 * a status region; focus goes to the first field to fix.
 */
export function ContactForm({ copy, locale }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(sendContact, IDLE);
  // Errors found in the browser, for the state they were found against:
  // once the server answers, its result takes over
  const [local, setLocal] = useState<{
    for: ContactState;
    errors: FieldErrors;
  } | null>(null);
  // When the visitor started filling the form in; too soon a send is a bot
  const [startedAt, setStartedAt] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const headingId = useId();
  const id = useId();

  const errors: FieldErrors =
    local?.for === state
      ? local.errors
      : state.status === "error"
        ? (state.fieldErrors ?? {})
        : {};
  const values = state.status === "error" ? state.values : {};

  const focusFirstInvalid = (found: FieldErrors) => {
    const first = FIELDS.find((f) => found[f]);
    if (first)
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  // The server found something the browser didn't: send focus there too
  useEffect(() => {
    if (state.status === "error" && state.fieldErrors) {
      focusFirstInvalid(state.fieldErrors);
    }
  }, [state]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const result = validateContact(
      Object.fromEntries(new FormData(e.currentTarget)),
    );
    if (result.ok) {
      setLocal({ for: state, errors: {} });
      return;
    }
    e.preventDefault();
    setLocal({ for: state, errors: result.errors });
    focusFirstInvalid(result.errors);
  };

  const fieldMessage = (field: ContactField, code: FieldError) => {
    const text = copy.form.errors[code];
    if (code === "tooShort") {
      return fillTemplate(text, { min: String(CONTACT_LIMITS.messageMin) });
    }
    if (code === "tooLong")
      return fillTemplate(text, { max: String(MAX[field]) });
    return text;
  };

  const formErrorText: Record<ContactFormError, string> = {
    invalid: copy.form.errors.invalid,
    rateLimited: copy.form.errors.rateLimited,
    failed: copy.form.errors.failed,
  };
  const hasLocalErrors = Object.keys(errors).length > 0 && local?.for === state;
  const status = pending
    ? copy.form.sending
    : hasLocalErrors
      ? copy.form.errors.invalid
      : state.status === "sent"
        ? copy.sent
        : state.status === "error"
          ? formErrorText[state.formError]
          : "";

  const labels: Record<ContactField, string> = {
    name: copy.name,
    email: copy.email,
    message: copy.message,
  };

  return (
    <form
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      onFocus={() => setStartedAt((s) => s || String(Date.now()))}
      noValidate
      aria-labelledby={headingId}
      className="card flex flex-col gap-4 self-start p-6"
    >
      <div className="border-b border-rule pb-2.5">
        <h3 id={headingId} className="label text-ink">
          {copy.formHeading}
        </h3>
      </div>
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="startedAt" value={startedAt} />

      {FIELDS.map((field) => {
        const inputId = `${id}-${field}`;
        const errorId = `${inputId}-error`;
        const error = errors[field];
        const common = {
          id: inputId,
          name: field,
          required: true,
          maxLength: MAX[field],
          defaultValue: values[field],
          "aria-invalid": error ? true : undefined,
          "aria-describedby": error ? errorId : undefined,
          className: field === "message" ? "input resize-y" : "input",
        };
        return (
          <div key={field} className="field">
            <label htmlFor={inputId} className="field-label">
              {labels[field]}
            </label>
            {field === "message" ? (
              <textarea rows={5} {...common} />
            ) : (
              <input
                type={field === "email" ? "email" : "text"}
                autoComplete={field}
                {...common}
              />
            )}
            {error && (
              <p id={errorId} className="field-error">
                {fieldMessage(field, error)}
              </p>
            )}
          </div>
        );
      })}

      {/* The honeypot: out of sight, out of the tab order and hidden from
          screen readers, so only a bot fills it in */}
      <div className="sr-only" aria-hidden="true">
        <label>
          {copy.form.website}
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-3.5">
        <Button type="submit" variant="primary" icon="next" disabled={pending}>
          {copy.send}
        </Button>
        <p role="status" className="data text-red-text">
          {status}
        </p>
      </div>
    </form>
  );
}
