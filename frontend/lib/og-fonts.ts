// Fonts for the share images. Satori (next/og) needs TTF/OTF data, not the
// woff2 files next/font serves, so the build fetches them from Google
// Fonts, as next/font already does. Asking with `text=` returns only the
// glyphs an image uses, which keeps the Japanese font small.

/**
 * The font file URL in a Google Fonts css2 response, in one of the given
 * formats (TTF or OTF by default, what Satori reads)
 */
export function fontUrlFromCss(
  css: string,
  formats: string[] = ["truetype", "opentype"],
): string | null {
  for (const match of css.matchAll(
    /src:\s*url\(([^)]+)\)\s*format\(['"]([\w-]+)['"]\)/g,
  )) {
    const [, url, format] = match;
    if (url && format && formats.includes(format)) return url;
  }
  return null;
}

async function loadFont(family: string, weight: number, text: string) {
  // Cached, so the build's prerender can use it (cacheComponents treats an
  // uncached fetch as request-time work) and each font is fetched once
  "use cache";
  const url = `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  // No browser user agent, so Google answers with TrueType
  const css = await (await fetch(url)).text();
  const fontUrl = fontUrlFromCss(css);
  if (!fontUrl) throw new Error(`No TrueType font for ${family} ${weight}`);
  return (await fetch(fontUrl)).arrayBuffer();
}

/** IBM Plex, as on the site: Sans JP (which covers Latin too) and Mono */
export async function shareFonts(text: string) {
  // The site's mono labels fall back to Sans JP for Japanese characters
  const [regular, semibold, mono] = await Promise.all([
    loadFont("IBM Plex Sans JP", 400, text),
    loadFont("IBM Plex Sans JP", 600, text),
    loadFont("IBM Plex Mono", 500, text),
  ]);
  return [
    {
      name: "Plex Sans",
      data: regular,
      weight: 400 as const,
      style: "normal" as const,
    },
    {
      name: "Plex Sans",
      data: semibold,
      weight: 600 as const,
      style: "normal" as const,
    },
    {
      name: "Plex Mono",
      data: mono,
      weight: 500 as const,
      style: "normal" as const,
    },
  ];
}
