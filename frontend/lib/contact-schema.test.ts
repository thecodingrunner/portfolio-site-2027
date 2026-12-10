import { describe, expect, it } from "vitest";
import { CONTACT_LIMITS, validateContact } from "./contact-schema";

const valid = {
  name: "Aiko Tanaka",
  email: "aiko@example.com",
  message: "Hello, I'd like to talk about a frontend role.",
};

describe("validateContact", () => {
  it("accepts a valid message and trims it", () => {
    const result = validateContact({
      name: "  Aiko   Tanaka ",
      email: " aiko@example.com ",
      message: "  Hello, I'd like to talk about a role.  ",
    });
    expect(result).toEqual({
      ok: true,
      data: {
        name: "Aiko Tanaka",
        email: "aiko@example.com",
        message: "Hello, I'd like to talk about a role.",
      },
    });
  });

  it("flags every missing or blank field as required", () => {
    expect(validateContact({ name: " ", message: "" })).toEqual({
      ok: false,
      errors: { name: "required", email: "required", message: "required" },
    });
  });

  it("rejects a malformed email address", () => {
    expect(validateContact({ ...valid, email: "aiko@" })).toEqual({
      ok: false,
      errors: { email: "email" },
    });
  });

  it("rejects a message that's too short or too long", () => {
    expect(validateContact({ ...valid, message: "Hi" })).toEqual({
      ok: false,
      errors: { message: "tooShort" },
    });
    expect(
      validateContact({
        ...valid,
        message: "x".repeat(CONTACT_LIMITS.messageMax + 1),
      }),
    ).toEqual({ ok: false, errors: { message: "tooLong" } });
  });

  it("rejects an overlong name or email", () => {
    const result = validateContact({
      ...valid,
      name: "n".repeat(CONTACT_LIMITS.name + 1),
      email: `${"e".repeat(CONTACT_LIMITS.email)}@example.com`,
    });
    expect(result).toEqual({
      ok: false,
      errors: { name: "tooLong", email: "tooLong" },
    });
  });

  it("puts a name on one line, so it can't break the email's subject", () => {
    const result = validateContact({ ...valid, name: "Aiko\r\nBcc: x@y.z" });
    expect(result.ok && result.data.name).toBe("Aiko Bcc: x@y.z");
  });

  it("treats non-string values (a file, a number) as missing", () => {
    expect(
      validateContact({ ...valid, name: 42, message: new Blob(["x"]) }),
    ).toEqual({ ok: false, errors: { name: "required", message: "required" } });
  });

  it("keeps HTML as plain text: it's sent as text, never rendered", () => {
    const message = "<script>alert(1)</script> is just text here";
    const result = validateContact({ ...valid, message });
    expect(result.ok && result.data.message).toBe(message);
  });
});
