import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import localFont from "next/font/local";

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

// Self-hosted as a subset of only the characters in the content (see
// lib/font-subset.ts; `npm run fonts:ja` rebuilds it). From Google it would
// be ~360 unicode-range slices: ~100 KB of render-blocking @font-face CSS on
// every page. Not preloaded: English pages never use it, and the browser
// downloads it only when a page has Japanese text.
export const plexJp = localFont({
  src: [
    { path: "../assets/fonts/plex-sans-jp-400.woff2", weight: "400" },
    { path: "../assets/fonts/plex-sans-jp-500.woff2", weight: "500" },
    { path: "../assets/fonts/plex-sans-jp-600.woff2", weight: "600" },
  ],
  variable: "--font-plex-jp",
  preload: false,
});

export const fontVariables = [
  plexSans.variable,
  plexMono.variable,
  plexJp.variable,
].join(" ");
