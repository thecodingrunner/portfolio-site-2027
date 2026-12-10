// Project sheet template. Phase 3: routing, content and metadata only;
// Phase 5 draws the sheet.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProject, getSite, PROJECT_SHEET_SLUGS } from "@/content";
import { isLocale } from "@/lib/locale";
import { alternatesFor } from "@/lib/metadata";

// One page per project that has a sheet, in each locale (the layout's
// params). Never empty: cacheComponents needs at least one param.
export function generateStaticParams() {
  return PROJECT_SHEET_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/projects/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const project = getProject(slug, locale);
  if (!project) return {};
  return {
    title: `${project.name} · ${getSite(locale).meta.title}`,
    description: project.summary,
    alternates: alternatesFor(`/projects/${slug}`, locale),
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  // Unknown slugs 404 here (dynamicParams = false isn't allowed)
  const project = getProject(slug, locale);
  if (!project) notFound();

  return (
    <main className="page">
      <p className="label">{project.dwg}</p>
      <h1 className="drawing-title">{project.name}</h1>
    </main>
  );
}
