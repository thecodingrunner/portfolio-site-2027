// Reads a theme's colours from globals.css, for places that can't use CSS
// variables (the share images are drawn by Satori, which needs plain
// values). Reading the file, rather than copying the values, keeps one
// source of truth.

/**
 * The --fm-* colours declared in a theme's rule block, keyed without the
 * prefix. Space-separated rgb() becomes rgba(), which Satori understands.
 */
export function themeColours(
  css: string,
  theme: string,
): Record<string, string> {
  // The selector must be followed directly by "{": the same selector also
  // appears inside @custom-variant
  const match = new RegExp(`\\[data-theme="${theme}"\\]\\s*\\{([^}]*)\\}`).exec(
    css,
  );
  if (!match) throw new Error(`No [data-theme="${theme}"] block in the CSS`);
  const colours: Record<string, string> = {};
  for (const [, name, raw] of match[1]!.matchAll(
    /--fm-([\w-]+):\s*([^;]+);/g,
  )) {
    const value = raw!.trim();
    const rgb = /^rgb\((\d+) (\d+) (\d+)(?: \/ ([\d.]+))?\)$/.exec(value);
    colours[name!] = rgb
      ? `rgba(${rgb[1]}, ${rgb[2]}, ${rgb[3]}, ${rgb[4] ?? 1})`
      : value;
  }
  return colours;
}
