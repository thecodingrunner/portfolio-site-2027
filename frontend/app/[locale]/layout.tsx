import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";
import { STORAGE_KEY, THEME_MAP } from "@/lib/theme";

// PHASE 0 SCAFFOLD — temporary locale list so both routes prerender.
// Phase 3 replaces this with the real `Locale` type and routing config (§4).
const LOCALES = ["en", "ja"];

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export const metadata: Metadata = {
  title: "Finn Moffett",
};

// Root layout: owns <html lang> and the font variables. The theme script
// comes next in Phase 1; Phase 4 adds the header strip.
// Japanese typography switches on <html lang="ja"> via the ja: variant in
// globals.css, so no component needs to check the locale.
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  // `dynamicParams = false` is not allowed with cacheComponents,
  // so unknown locales are rejected here instead.
  if (!LOCALES.includes(locale)) notFound();

  return (
    <html lang={locale} className={fontVariables} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
            (function () {
              let savedTheme = null;
              const prefersDarkScheme = window.matchMedia('(prefers-color-scheme: dark)').matches;

              try {
                savedTheme = localStorage[${JSON.stringify(STORAGE_KEY)}];
              } catch (e) {
              }

              if (savedTheme) {
                if (savedTheme === ${JSON.stringify(THEME_MAP.dark)}) {
                  document.documentElement.setAttribute('data-theme', ${JSON.stringify(THEME_MAP.dark)});
                } else {
                  document.documentElement.setAttribute('data-theme', ${JSON.stringify(THEME_MAP.light)});
                }
              } else {
                document.documentElement.setAttribute('data-theme', prefersDarkScheme ? ${JSON.stringify(THEME_MAP.dark)} : ${JSON.stringify(THEME_MAP.light)});
              }
            })();
            `,
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
