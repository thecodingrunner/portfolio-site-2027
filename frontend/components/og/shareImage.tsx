import { readFileSync } from "node:fs";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { shareFonts } from "@/lib/og-fonts";
import { themeColours } from "@/lib/theme-tokens";
import { SHARE_SIZE, ShareCard } from "./ShareCard";
import type { ShareCardContent } from "./shareCards";

// Read once, synchronously (a predictable value, so prerendering can use
// it): the paper theme's colours, straight from the token source
const colours = themeColours(
  readFileSync(join(process.cwd(), "app", "globals.css"), "utf8"),
  "paper",
);

/**
 * Draws a share image. Generated at build time for each page and locale
 * (the routes' params are static), so none of this runs per request.
 */
// The alt text travels with the card but belongs in the page's metadata;
// ShareCard ignores it
export async function shareImage(card: ShareCardContent) {
  const text = [
    card.kicker,
    card.title,
    card.reading ?? "",
    card.subtitle,
    card.site,
    ...card.titleBlock.labels,
    ...card.titleBlock.values,
  ].join(" ");
  return new ImageResponse(<ShareCard colours={colours} {...card} />, {
    ...SHARE_SIZE,
    fonts: await shareFonts(text),
  });
}
