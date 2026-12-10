import type { MetadataRoute } from "next";
import { PROJECT_SHEET_SLUGS } from "@/content";
import { LOCALES } from "@/lib/locale";
import { alternatesFor, SITE_URL } from "@/lib/metadata";

// Every page, once per language, each with its hreflang alternates (the
// same ones the pages declare). No lastModified: the build has no honest
// date for a page, and a made-up one would mislead crawlers.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...PROJECT_SHEET_SLUGS.map((s) => `/projects/${s}`)];
  const absolute = (path: string) =>
    new URL(path, SITE_URL).href.replace(/\/$/, "");
  return paths.flatMap((path) =>
    LOCALES.map((locale) => {
      const { canonical, languages } = alternatesFor(path, locale);
      return {
        url: absolute(canonical),
        alternates: {
          languages: Object.fromEntries(
            Object.entries(languages).map(([l, p]) => [l, absolute(p)]),
          ),
        },
      };
    }),
  );
}
