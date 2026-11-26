import {
  IBM_Plex_Mono,
  IBM_Plex_Sans,
  IBM_Plex_Sans_JP,
} from "next/font/google";

// Each font exposes a CSS variable that globals.css reads in its @theme
// font stacks (--font-sans, --font-mono, --font-ja).

// Variable font: one file covers every weight the design system uses.
export const plexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-plex-sans",
});

// No variable version on Google Fonts, so only the weights in use (400/500/600).
export const plexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plex-mono",
});

// Google serves Japanese glyphs as many unicode-range slices, and there is
// no "japanese" subset to preload. With preload off, the browser downloads
// only the slices covering characters actually on the page, so English
// pages fetch none.
export const plexJp = IBM_Plex_Sans_JP({
  weight: ["400", "500", "600"],
  variable: "--font-plex-jp",
  preload: false,
});

export const fontVariables = [
  plexSans.variable,
  plexMono.variable,
  plexJp.variable,
].join(" ");
