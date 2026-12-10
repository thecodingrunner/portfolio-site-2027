import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { themeColours } from "./theme-tokens";

const css = `
@custom-variant blueprint (&:where([data-theme="blueprint"] *));
:root,
[data-theme="paper"] {
  --fm-paper: #f4f1e8; /* ground */
  --fm-rule: rgb(31 58 95 / 0.28);
}
[data-theme="blueprint"] {
  --fm-paper: #12263f;
}`;

describe("themeColours", () => {
  it("reads a theme's --fm-* colours, as CSS a renderer understands", () => {
    expect(themeColours(css, "paper")).toEqual({
      paper: "#f4f1e8",
      rule: "rgba(31, 58, 95, 0.28)",
    });
    expect(themeColours(css, "blueprint")).toEqual({ paper: "#12263f" });
  });

  it("reads the real globals.css", () => {
    const real = readFileSync(join(__dirname, "../app/globals.css"), "utf8");
    const paper = themeColours(real, "paper");
    for (const name of [
      "paper",
      "ink",
      "muted",
      "line",
      "rule",
      "red",
      "red-text",
    ]) {
      expect(paper[name], name).toBeDefined();
    }
  });

  it("throws for a theme that isn't there", () => {
    expect(() => themeColours(css, "sepia")).toThrow(/sepia/);
  });
});
