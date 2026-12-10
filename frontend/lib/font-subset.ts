// The Japanese font is self-hosted as a subset: only the characters the
// site's content uses. Google serves IBM Plex Sans JP as ~360 unicode-range
// slices, and declaring them all puts ~100 KB of render-blocking CSS on
// every page, English included. The subset is a few small files instead.
// `npm run fonts:ja` rebuilds it; a test fails when content gains a
// character the subset lacks.

/** Printable ASCII, always included: Latin text sits inside Japanese copy */
export const ASCII = Array.from({ length: 95 }, (_, i) =>
  String.fromCharCode(32 + i),
).join("");

/** Every string in a value (objects and arrays walked), joined */
export function textOf(value: unknown): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.map(textOf).join("");
  if (value && typeof value === "object") {
    return Object.values(value).map(textOf).join("");
  }
  return "";
}

/** The characters a subset needs for this text: ASCII plus the rest, sorted */
export function subsetCharacters(text: string): string {
  const chars = new Set([...ASCII, ...text]);
  // Line breaks and tabs never need a glyph
  for (const c of ["\n", "\r", "\t"]) chars.delete(c);
  return [...chars].sort().join("");
}

/** Characters in the text that the subset doesn't have */
export function missingCharacters(text: string, subset: string): string[] {
  const have = new Set(subset);
  return [...new Set(subsetCharacters(text))].filter((c) => !have.has(c));
}
