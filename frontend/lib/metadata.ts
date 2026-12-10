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

/** Open Graph's locale codes: language plus region */
const OG_LOCALES: Record<Locale, string> = { en: "en_GB", ja: "ja_JP" };

/**
 * Open Graph and Twitter card fields for one page, so a shared link shows
 * its own title, image and alt text in its own language. The image is the
 * og.png route beside the page, drawn at build time.
 */
export function socialFor({
  path,
  locale,
  title,
  description,
  siteName,
  imageAlt,
}: {
  path: string;
  locale: Locale;
  title: string;
  description: string;
  siteName: string;
  imageAlt: string;
}) {
  const url = alternatesFor(path, locale).canonical;
  const image = {
    url: `${url}/og.png`,
    width: 1200,
    height: 630,
    alt: imageAlt,
    type: "image/png",
  };
  return {
    openGraph: {
      type: "website" as const,
      url,
      siteName,
      title,
      description,
      locale: OG_LOCALES[locale],
      alternateLocale: LOCALES.filter((l) => l !== locale).map(
        (l) => OG_LOCALES[l],
      ),
      images: [image],
    },
    twitter: {
      card: "summary_large_image" as const,
      title,
      description,
      images: [image],
    },
  };
}
