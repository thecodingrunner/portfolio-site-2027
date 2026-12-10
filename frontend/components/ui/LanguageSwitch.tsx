"use client";

import { usePathname } from "next/navigation";
import { LOCALE_NAMES, LOCALES, pathInLocale, type Locale } from "@/lib/locale";

export type LanguageSwitchProps = {
  /** The group's accessible name, already in the page's language */
  label: string;
  /** The page's locale, marked as the current segment */
  current: Locale;
};

/**
 * EN | 日本語, linking to the same page in each language. A client leaf
 * only because it reads the current path. Plain <a>, not next/link: a
 * full page load is what lets the proxy record the choice in the
 * NEXT_LOCALE cookie, and <html lang> changes anyway.
 */
export function LanguageSwitch({ label, current }: LanguageSwitchProps) {
  const pathname = usePathname();
  return (
    <nav className="seg" aria-label={label}>
      {LOCALES.map((locale) => (
        <a
          key={locale}
          href={pathInLocale(pathname, locale)}
          hrefLang={locale}
          lang={locale}
          aria-current={locale === current ? "page" : undefined}
        >
          {LOCALE_NAMES[locale]}
        </a>
      ))}
    </nav>
  );
}
