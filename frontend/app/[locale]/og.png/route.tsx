// The home page's share image, /{locale}/og.png. A route handler rather
// than the opengraph-image convention, so it's drawn at build time with
// alt text in the page's language (see socialFor in lib/metadata.ts).
import { notFound } from "next/navigation";
import { homeShareCard } from "@/components/og/shareCards";
import { shareImage } from "@/components/og/shareImage";
import { isLocale, LOCALES } from "@/lib/locale";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/og.png">,
) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return shareImage(homeShareCard(locale));
}
