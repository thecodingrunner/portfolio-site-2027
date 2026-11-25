import type { Metadata } from "next";
import { notFound } from "next/navigation";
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

// Root layout: owns <html lang>. Phase 1 adds fonts and the theme script;
// Phase 4 adds the header strip.
export default async function LocaleLayout({
  children,
  params,
}: LayoutProps<"/[locale]">) {
  const { locale } = await params;

  // `dynamicParams = false` is not allowed with cacheComponents,
  // so unknown locales are rejected here instead.
  if (!LOCALES.includes(locale)) notFound();

  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
