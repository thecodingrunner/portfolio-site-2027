// Rebuilds the self-hosted IBM Plex Sans JP subset (see lib/font-subset.ts).
//   npm run fonts:ja
// Run it after changing content; the font-subset test says when it's due.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { ALL_CONTENT } from "@/content";
import { fontUrlFromCss } from "@/lib/og-fonts";
import { subsetCharacters, textOf } from "@/lib/font-subset";

const WEIGHTS = [400, 500, 600];
// npm runs scripts from frontend/
const OUT = join(process.cwd(), "assets", "fonts");
// A current browser's user agent, so Google answers with woff2
const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

async function main() {
  const chars = subsetCharacters(textOf(ALL_CONTENT));
  mkdirSync(OUT, { recursive: true });

  for (const weight of WEIGHTS) {
    const url = `https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+JP:wght@${weight}&text=${encodeURIComponent(chars)}`;
    const css = await (
      await fetch(url, { headers: { "User-Agent": USER_AGENT } })
    ).text();
    const fontUrl = fontUrlFromCss(css, ["woff2"]);
    if (!fontUrl) throw new Error(`No woff2 for weight ${weight}:\n${css}`);
    const data = Buffer.from(await (await fetch(fontUrl)).arrayBuffer());
    writeFileSync(join(OUT, `plex-sans-jp-${weight}.woff2`), data);
    console.log(`plex-sans-jp-${weight}.woff2  ${data.length} bytes`);
  }

  writeFileSync(join(OUT, "plex-sans-jp.chars.txt"), chars);
  console.log(`${chars.length} characters`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
