// What each page's share image says, and its alt text, in the page's
// language. Used by the image routes (og.png) and by the pages' metadata,
// which point at the image and carry the alt text.
import { getDrawingNumbers, getProjectPage, getSite } from "@/content";
import type { Locale } from "@/lib/locale";
import { SITE_URL } from "@/lib/metadata";
import type { ShareCardProps } from "./ShareCard";

export type ShareCardContent = Omit<ShareCardProps, "colours"> & {
  alt: string;
};

const host = new URL(SITE_URL).host;

export function homeShareCard(locale: Locale): ShareCardContent {
  const site = getSite(locale);
  const { cover, titleBlock: tb } = site;
  const dwg = getDrawingNumbers().cover;
  return {
    kicker: `${dwg} · ${cover.sheetLabel}`,
    title: cover.name,
    reading: cover.nameReading,
    subtitle: cover.role,
    site: host,
    titleBlock: {
      labels: [tb.dwg, tb.title, tb.rev],
      values: [dwg, cover.title, site.currentRev],
    },
    alt: `${cover.name} — ${cover.role}`,
  };
}

export function projectShareCard(
  slug: string,
  locale: Locale,
): ShareCardContent | null {
  const page = getProjectPage(slug, locale);
  if (!page) return null;
  const tb = getSite(locale).titleBlock;
  const { project } = page;
  return {
    kicker: `${project.dwg} · ${page.sheetLabel}`,
    title: project.name,
    subtitle: project.summary,
    site: host,
    titleBlock: {
      labels: [tb.dwg, tb.title, tb.rev],
      values: [project.dwg, project.name.toUpperCase(), project.sheet.rev],
    },
    alt: `${project.name} — ${project.summary}`,
  };
}
