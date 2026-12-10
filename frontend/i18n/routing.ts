import { defineRouting } from "next-intl/routing";
import { DEFAULT_LOCALE, LOCALES } from "@/lib/locale";

// Brief §8: every URL carries its locale; the NEXT_LOCALE cookie stays a
// session cookie (no maxAge); hreflang comes from the Metadata API, so the
// proxy's duplicate Link headers are off.
export const routing = defineRouting({
  locales: LOCALES,
  defaultLocale: DEFAULT_LOCALE,
  localePrefix: "always",
  alternateLinks: false,
});
