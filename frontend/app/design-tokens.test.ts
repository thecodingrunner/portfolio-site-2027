import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Phase 1 "Done when" checks, enforced instead of assumed:
// - every text/background pairing passes WCAG AA in both themes;
// - no component file contains a raw colour value.

const root = join(__dirname, "..");
const css = readFileSync(join(__dirname, "globals.css"), "utf8");

type RGBA = [number, number, number, number];

/**
 * The --fm-* values declared in one theme's rule block. The selector must be
 * followed directly by "{": the same selector also appears inside
 * @custom-variant, and matching that would read the wrong block.
 */
function themeTokens(selector: string): Record<string, RGBA> {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = new RegExp(`${escaped}\\s*\\{([^}]*)\\}`).exec(css);
  if (!match) throw new Error(`No rule block for ${selector} in globals.css`);
  const block = match[1]!;
  const tokens: Record<string, RGBA> = {};
  for (const [, name, value] of block.matchAll(/--fm-([\w-]+):\s*([^;]+);/g)) {
    tokens[name!] = parseColour(value!.trim());
  }
  return tokens;
}

function parseColour(value: string): RGBA {
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1]!, 16);
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, 1];
  }
  const rgb = value.match(/^rgb\((\d+) (\d+) (\d+)(?: \/ ([\d.]+))?\)$/);
  if (rgb) return [+rgb[1]!, +rgb[2]!, +rgb[3]!, rgb[4] ? +rgb[4] : 1];
  throw new Error(`Unparsed colour: ${value}`);
}

/** Composite a translucent colour over an opaque one. */
function over([r, g, b, a]: RGBA, [br, bg, bb]: RGBA): RGBA {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
}

function luminance([r, g, b]: RGBA): number {
  const lin = (c: number) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(a: RGBA, b: RGBA): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi! + 0.05) / (lo! + 0.05);
}

const AA_BODY = 4.5;

// Every place text sits on a background in globals.css. `red` is excluded
// on purpose: it's for strokes and fills only (red-text is the text colour).
const TEXT_PAIRS: [text: string, background: string, where: string][] = [
  ["ink", "paper", "body text"],
  ["muted", "paper", "labels, secondary text"],
  ["red-text", "paper", "links on hover, redline text"],
  ["on-btn", "btn", "primary button, ::selection"],
  ["paper", "ink", "pressed segmented-control button"],
  ["ink", "tint", "hovered row, active tab"],
];

const THEME_SELECTORS = [
  // The paper block is ":root,\n[data-theme="paper"] {": anchor on its last part.
  ["paper", '[data-theme="paper"]'],
  ["blueprint", '[data-theme="blueprint"]'],
] as const;

it("reads a distinct token block for each theme", () => {
  const [paper, blueprint] = THEME_SELECTORS.map(([, s]) => themeTokens(s));
  expect(paper!.paper).not.toEqual(blueprint!.paper);
  expect(Object.keys(paper!).sort()).toEqual(Object.keys(blueprint!).sort());
});

describe.each(THEME_SELECTORS)("%s theme contrast", (_theme, selector) => {
  const t = themeTokens(selector);

  it.each(TEXT_PAIRS)("%s on %s (%s) passes AA", (text, background) => {
    const bg =
      t[background]![3] < 1 ? over(t[background]!, t.paper!) : t[background]!;
    expect(contrast(t[text]!, bg)).toBeGreaterThanOrEqual(AA_BODY);
  });
});

// --- No raw colours in components ------------------------------------------

function sourceFiles(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return sourceFiles(path);
    return /\.tsx$/.test(name) ? [path] : [];
  });
}

// Hex needs 3+ hex digits then a word boundary, so href="#cover" doesn't match.
const RAW_COLOUR =
  /#[0-9a-f]{3,8}\b|\b(?:rgba?|hsla?|oklch|oklab|lab|lch|color)\(/i;

describe("component files", () => {
  const files = [
    ...sourceFiles(join(root, "app")),
    ...sourceFiles(join(root, "components")),
  ];

  it.each(files.map((f) => [f.slice(root.length + 1), f]))(
    "%s contains no raw colour values",
    (_name, file) => {
      expect(readFileSync(file, "utf8")).not.toMatch(RAW_COLOUR);
    },
  );
});
