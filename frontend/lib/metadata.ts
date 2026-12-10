import { LOCALES, type Locale } from "./locale";

/** The production origin; the Metadata API resolves relative URLs against it */
export const SITE_URL = "https://finnmoffett.com";

/**
 * Canonical and hreflang links for one page (brief §8). Both languages
 * share the same path; x-default is the unprefixed path, which the proxy
 * sends to the reader's language.
 *
 * @param path the page's path without the locale: "/" or "/projects/x"
 */
export function alternatesFor(path: string, locale: Locale) {
  if (!path.startsWith("/")) {
    throw new Error(`alternatesFor needs a path starting with "/": ${path}`);
  }
  const suffix = path === "/" ? "" : path;
  const languages = Object.fromEntries(
    LOCALES.map((l) => [l, `/${l}${suffix}`]),
  ) as Record<Locale, string>;
  return {
    canonical: `/${locale}${suffix}`,
    languages: { ...languages, "x-default": path },
  };
}
