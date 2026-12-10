import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";
import { LanguageSwitch } from "@/components/ui/LanguageSwitch";
import { ThemeSwitch } from "@/components/ui/ThemeSwitch";
import { getSite } from "@/content";
import { isLocale, LOCALES } from "@/lib/locale";
import { SITE_URL } from "@/lib/metadata";
import { themeScript } from "@/lib/theme";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta } = getSite(locale);
  // Pages set their own title and alternates; this is the fallback
  return {
    metadataBase: new URL(SITE_URL),
    title: meta.title,
    description: meta.description,
  };
}

// Root layout: owns <html lang>, the font variables, the theme script and the
// header strip (Phase 4 fills in the mark and the nav).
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

  const { header } = getSite(locale);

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
          <LanguageSwitch label={header.languageLabel} current={locale} />
          <ThemeSwitch
            labels={{ group: header.themeLabel, ...header.themes }}
          />
        </header>
        {children}
      </body>
    </html>
  );
}
