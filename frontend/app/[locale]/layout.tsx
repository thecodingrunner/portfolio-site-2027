import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { fontVariables } from "../fonts";
import "../globals.css";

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
    <html lang={locale} className={fontVariables}>
      <body>{children}</body>
    </html>
  );
}
