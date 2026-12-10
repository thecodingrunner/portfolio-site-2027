// Home: the drawing set, Sheets 00–07. One h1 (the name, on the cover);
// every sheet is a section labelled by its h2.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AboutSheet } from "@/components/home/AboutSheet";
import { BomSheet } from "@/components/home/BomSheet";
import { ContactSheet } from "@/components/home/ContactSheet";
import { homeShareCard } from "@/components/og/shareCards";
import { CoverSheet } from "@/components/home/CoverSheet";
import { ProjectsSheet } from "@/components/home/ProjectsSheet";
import { getContact, getDrawingNumbers, getProjects, getSite } from "@/content";
import { isLocale } from "@/lib/locale";
import { alternatesFor, socialFor } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const { meta, cover } = getSite(locale);
  return {
    title: meta.title,
    alternates: alternatesFor("/", locale),
    ...socialFor({
      path: "/",
      locale,
      title: meta.title,
      description: meta.description,
      siteName: cover.name,
      imageAlt: homeShareCard(locale).alt,
    }),
  };
}

export default async function HomePage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const site = getSite(locale);
  const contact = getContact(locale);
  const dwg = getDrawingNumbers();
  const rev = site.currentRev;
  const labels = site.titleBlock;

  return (
    <main className="page flex flex-col gap-10">
      <CoverSheet
        cover={site.cover}
        labels={labels}
        contact={contact}
        dwg={dwg.cover}
        firstRev={site.about.revisions[0]?.rev ?? rev}
        currentRev={rev}
      />
      <AboutSheet
        about={site.about}
        labels={labels}
        dwg={dwg.about}
        currentRev={rev}
      />
      <BomSheet bom={site.bom} labels={labels} dwg={dwg.bom} currentRev={rev} />
      <ProjectsSheet
        copy={site.projects}
        projects={getProjects(locale)}
        labels={labels}
        dwg={dwg.projects}
        currentRev={rev}
      />
      <ContactSheet
        copy={site.contact}
        contact={contact}
        endOfSet={site.footer.endOfSet}
        labels={labels}
        dwg={dwg.contact}
        currentRev={rev}
        locale={locale}
      />
    </main>
  );
}
