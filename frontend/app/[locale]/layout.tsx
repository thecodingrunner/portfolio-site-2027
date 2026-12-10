import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";
import { SiteFooter } from "@/components/ui/SiteFooter";
import { SiteHeader } from "@/components/ui/SiteHeader";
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

// Root layout: owns <html lang>, the font variables, the theme script, and
// the header and footer shared by every page.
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

  const { header, footer } = getSite(locale);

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
      {/* @container: the header sits outside .page, so it measures <body> */}
      <body className="@container">
        <SiteHeader header={header} homeHref={`/${locale}`} locale={locale} />
        {children}
        <SiteFooter footer={footer} />
      </body>
    </html>
  );
}
