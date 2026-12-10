import { describe, expect, it } from "vitest";
import { fillTemplate } from "./template";

describe("fillTemplate", () => {
  it("replaces each {token} with its value", () => {
    expect(
      fillTemplate("Sheet {sheet} of {total} — Project", {
        sheet: "04",
        total: "07",
      }),
    ).toBe("Sheet 04 of 07 — Project");
  });

  it("works whatever order the language puts the tokens in", () => {
    expect(
      fillTemplate("{total}枚中 {sheet}", { sheet: "04", total: "07" }),
    ).toBe("07枚中 04");
  });

  it("replaces a token used more than once", () => {
    expect(fillTemplate("{a}-{a}", { a: "x" })).toBe("x-x");
  });

  it("throws when the template uses a token it wasn't given", () => {
    expect(() => fillTemplate("Sheet {sheet}", {})).toThrow(/sheet/);
  });

  it("throws when a value goes unused, so a mistranslated token is caught", () => {
    expect(() => fillTemplate("Sheet {shet}", { sheet: "04" })).toThrow();
  });
});
