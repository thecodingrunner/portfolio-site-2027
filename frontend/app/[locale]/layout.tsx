import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";
import {
  ThemeSwitch,
  type ThemeSwitchProps,
} from "@/components/ui/ThemeSwitch";
import { themeScript } from "@/lib/theme";

// PHASE 0 SCAFFOLD — temporary locale list so both routes prerender.
// Phase 3 replaces this with the real `Locale` type and routing config (§4).
const LOCALES = ["en", "ja"] as const;
type ScaffoldLocale = (typeof LOCALES)[number];
const isLocale = (value: string): value is ScaffoldLocale =>
  (LOCALES as readonly string[]).includes(value);

// PHASE 1 SCAFFOLD — Phase 3 moves these into the per-locale dictionaries.
// Copy from the design canvas.
const THEME_SWITCH_LABELS = {
  en: { group: "Theme", paper: "Paper", blueprint: "Blueprint" },
  ja: { group: "テーマ", paper: "製図用紙", blueprint: "青図" },
} satisfies Record<ScaffoldLocale, ThemeSwitchProps["labels"]>;

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Finn Moffett",
};

// Root layout: owns <html lang>, the font variables, the theme script and the
// header strip (Phase 4 fills in the mark, nav and language switch).
// Japanese typography switches on <html lang="ja"> via the ja: variant in
// globals.css, so no component needs to check the locale.
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  // `dynamicParams = false` is not allowed with cacheComponents,
  // so unknown locales are rejected here instead.
  if (!isLocale(locale)) notFound();

  return (
    // The theme script adds data-theme to <html> before React hydrates;
    // suppressHydrationWarning covers that one element only (not its children).
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        {/* A plain inline script, not next/script: it blocks parsing, so the
        theme is set before first paint. beforeInteractive only guarantees
        "before hydration", which can be after paint (a flash). */}
        <script dangerouslySetInnerHTML={{ __html: themeScript() }} />
      </head>
      <body>
        <header className="header-strip justify-end">
          <ThemeSwitch labels={THEME_SWITCH_LABELS[locale]} />
        </header>
        {children}
      </body>
    </html>
  );
}
