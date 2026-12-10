import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";
import { describe, expect, it } from "vitest";

// Brief §3: 'use client' only on leaves holding UI state. A project page's
// client JavaScript is the callout island, the two switches and the phone
// menu's open state. The home page adds the contact form.
const ROOT = join(__dirname, "..");

function sources(dir: string): string[] {
  return readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) return sources(path);
    return /\.tsx?$/.test(entry.name) && !/\.test\./.test(entry.name)
      ? [path]
      : [];
  });
}

describe("client components", () => {
  it("are only the callout island, the switches, the menu and the form", () => {
    const client = ["app", "components"]
      .flatMap((d) => sources(join(ROOT, d)))
      .filter((f) => /^["']use client["']/.test(readFileSync(f, "utf8")))
      .map((f) => relative(ROOT, f).replaceAll("\\", "/"))
      .sort();
    expect(client).toEqual([
      "components/home/ContactForm.tsx",
      "components/project/CalloutView.tsx",
      "components/ui/HeaderMenu.tsx",
      "components/ui/LanguageSwitch.tsx",
      "components/ui/ThemeSwitch.tsx",
    ]);
  });
});
