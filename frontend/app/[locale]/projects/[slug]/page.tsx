// Project sheet template (brief §5). Everything here is a Server
// Component except CalloutView, the highlight island. A new project page
// needs only a content file with a `sheet`.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DecisionTable } from "@/components/data/DecisionTable";
import { FlowDiagram } from "@/components/data/FlowDiagram";
import { SectionMarker } from "@/components/drawing/SectionMarker";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import { projectShareCard } from "@/components/og/shareCards";
import { CalloutView } from "@/components/project/CalloutView";
import { CaseStudy } from "@/components/project/CaseStudy";
import { DrawingView, drawingAspect } from "@/components/project/DrawingView";
import { ProjectHero } from "@/components/project/ProjectHero";
import { SheetLinks } from "@/components/project/SheetLinks";
import { getProjectPage, getSite, PROJECT_SHEET_SLUGS } from "@/content";
import { isLocale } from "@/lib/locale";
import { alternatesFor, socialFor } from "@/lib/metadata";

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
  const page = getProjectPage(slug, locale);
  if (!page) return {};
  const site = getSite(locale);
  const title = `${page.project.name} · ${site.meta.title}`;
  const path = `/projects/${slug}`;
  return {
    title,
    description: page.project.summary,
    alternates: alternatesFor(path, locale),
    ...socialFor({
      path,
      locale,
      title,
      description: page.project.summary,
      siteName: site.cover.name,
      imageAlt: projectShareCard(slug, locale)?.alt ?? page.project.name,
    }),
  };
}

const HEADING_ID = "h-project";
const CASE_ID = "case";

export default async function ProjectPage({
  params,
}: PageProps<"/[locale]/projects/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  // Unknown slugs never get here: proxy.ts rewrites them to the 404 page
  const page = getProjectPage(slug, locale);
  if (!page) notFound();

  const { project } = page;
  const { sheet } = project;
  const site = getSite(locale);
  const copy = site.projectPage;
  const route =
    project.schematic.kind === "route"
      ? { from: project.schematic.from, to: project.schematic.to }
      : undefined;

  return (
    <main className="page">
      <SheetFrame
        id={project.slug}
        labelledBy={HEADING_ID}
        titleBlock={
          <TitleBlock
            variant="compact"
            labels={site.titleBlock}
            dwg={project.dwg}
            title={project.name.toUpperCase()}
            rev={sheet.rev}
          />
        }
      >
        <ProjectHero
          headingId={HEADING_ID}
          backHref={`/${locale}#projects`}
          backLabel={copy.allProjects}
          sheetLabel={page.sheetLabel}
          kicker={page.kicker}
          title={sheet.title}
          lead={sheet.lead}
          stamp={
            project.preliminary ? (sheet.stamp ?? site.projects.stamp) : null
          }
          live={
            project.liveHref
              ? { href: project.liveHref, label: page.liveLabel }
              : null
          }
          repo={
            page.repoHref
              ? { href: page.repoHref, label: site.contact.github }
              : null
          }
          caseStudy={{ href: `#${CASE_ID}`, label: copy.caseStudyLink }}
        />

        <CalloutView
          view={
            <DrawingView
              image={sheet.view.image}
              alt={sheet.view.alt}
              schematic={sheet.view.schematic}
              route={route}
            />
          }
          aspect={drawingAspect(sheet.view.image)}
          url={sheet.view.url}
          caption={sheet.view.caption}
          heading={copy.calloutsHeading}
          callouts={sheet.callouts}
        />

        <CaseStudy
          id={CASE_ID}
          heading={copy.caseStudyHeading}
          sections={[
            { label: copy.pao.problem, text: sheet.pao.problem },
            { label: copy.pao.approach, text: sheet.pao.approach },
            { label: copy.pao.outcome, text: sheet.pao.outcome },
          ]}
          data={{
            title: copy.dataTitle,
            tag: project.dwg,
            rows: sheet.meta.map((m) => ({ key: m.key, value: m.value })),
          }}
        />

        <div className="mt-16">
          <SectionMarker tag={copy.decisionsTag} size="section" ruled>
            {copy.decisionsHeading}
          </SectionMarker>
          <DecisionTable
            label={copy.decisionsHeading}
            columns={copy.decisionColumns}
            decisions={sheet.decisions}
          />
        </div>

        {sheet.diagrams.map((d) => (
          <div key={d.title} className="mt-14 flex flex-col gap-4">
            <SectionMarker tag={d.tag}>{d.title}</SectionMarker>
            <FlowDiagram label={d.title} steps={d.steps} />
            <p className="max-w-measure text-sm text-muted">{d.note}</p>
          </div>
        ))}

        <SheetLinks
          label={copy.adjacentLabel}
          prev={page.prev}
          next={page.next}
        />
      </SheetFrame>
    </main>
  );
}
