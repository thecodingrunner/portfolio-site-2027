// A project page's share image, /{locale}/projects/{slug}/og.png, drawn at
// build time for each project with a page, in each locale
import { notFound } from "next/navigation";
import { projectShareCard } from "@/components/og/shareCards";
import { shareImage } from "@/components/og/shareImage";
import { PROJECT_SHEET_SLUGS } from "@/content";
import { isLocale, LOCALES } from "@/lib/locale";

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    PROJECT_SHEET_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function GET(
  _request: Request,
  { params }: RouteContext<"/[locale]/projects/[slug]/og.png">,
) {
  const { locale, slug } = await params;
  const card = isLocale(locale) ? projectShareCard(slug, locale) : null;
  if (!card) notFound();
  return shareImage(card);
}
