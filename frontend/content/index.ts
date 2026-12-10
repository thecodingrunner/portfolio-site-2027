// The data layer. Pages ask for content in one locale and get plain
// strings back (locale flattening), plus the values derived from content:
// sheet and drawing numbers. Components never see an { en, ja } pair.
import { assertComplete, hasPlaceholder } from "@/lib/content-checks";
import { localize, type Locale } from "@/lib/locale";
import { fillTemplate } from "@/lib/template";
import { contact } from "./contact";
import { citifi } from "./projects/citifi";
import { foreignersTraverse } from "./projects/foreigners-traverse";
import { kanjify } from "./projects/kanjify";
import { theArena } from "./projects/the-arena";
import { site } from "./site";
import type { Project } from "./types";

/** The drawing register: this order sets the sheet numbers (03–06) */
const PROJECTS: readonly Project[] = [
  kanjify,
  foreignersTraverse,
  citifi,
  theArena,
];

/** The register's first sheet; 00–02 are the cover, about and BOM */
const FIRST_PROJECT_SHEET = 3;

/**
 * Everything, for the completeness test and the placeholder check.
 * Checked as the module loads, so an empty string fails the build.
 */
export const ALL_CONTENT = assertComplete(
  { site, contact, projects: PROJECTS },
  "content",
);

export const PROJECT_SHEET_SLUGS = PROJECTS.filter((p) => p.sheet).map(
  (p) => p.slug,
);

export function getSite(locale: Locale) {
  return {
    ...localize(site, locale),
    /** The current revision is the last one in the career history */
    currentRev: site.about.revisions.at(-1)?.rev ?? "A",
  };
}

export type LocalizedSite = ReturnType<typeof getSite>;

const pad = (n: number) => String(n).padStart(2, "0");

/** Drawing numbers for the home page's sheets, derived from the register */
export function getDrawingNumbers() {
  const first = FIRST_PROJECT_SHEET;
  const last = FIRST_PROJECT_SHEET + PROJECTS.length - 1;
  return {
    cover: "FM-00",
    about: "FM-01",
    bom: "FM-02",
    projects: `FM-${pad(first)}–${pad(last)}`,
    contact: `FM-${pad(last + 1)}`,
  };
}

export function getContact(locale: Locale) {
  return localize(contact, locale);
}

export type LocalizedContact = ReturnType<typeof getContact>;

export function getProjects(locale: Locale) {
  return PROJECTS.map((project, i) => {
    const sheetNumber = pad(FIRST_PROJECT_SHEET + i);
    const localized = localize(project, locale);
    return {
      ...localized,
      sheetNumber,
      dwg: `FM-${sheetNumber}`,
      /** Its own page, if it has one */
      href: project.sheet ? `/${locale}/projects/${project.slug}` : null,
      /** The live site, once the URL is real rather than a placeholder */
      liveHref:
        localized.liveUrl && !hasPlaceholder(localized.liveUrl)
          ? localized.liveUrl
          : null,
    };
  });
}

export type LocalizedProject = ReturnType<typeof getProjects>[number];

/** A link to another sheet in the set: "Sheet 05", "Citifi" */
export type SheetRef = { label: string; name: string; href: string };

/**
 * The sheets either side of project `index`. Before the first project is
 * the sheet ahead of the register; after the last, the one behind it.
 */
export function adjacentSheets(
  sheets: readonly SheetRef[],
  index: number,
  ends: { before: SheetRef; after: SheetRef },
) {
  return {
    prev: sheets[index - 1] ?? ends.before,
    next: sheets[index + 1] ?? ends.after,
  };
}

/**
 * Everything a project page shows, or undefined if the project has no
 * page. A new project page needs only its content file: numbering,
 * neighbours and labels all come from the register.
 */
export function getProjectPage(slug: string, locale: Locale) {
  const projects = getProjects(locale);
  const index = projects.findIndex((p) => p.slug === slug);
  const project = projects[index];
  const sheet = project?.sheet;
  if (!project || !sheet) return undefined;

  const site = getSite(locale);
  const home = `/${locale}`;
  const sheetWord = site.projects.sheetWord;
  const total = pad(FIRST_PROJECT_SHEET + projects.length);
  const homeSheet = (target: string, number: string): SheetRef => ({
    label: `${sheetWord} ${number}`,
    name: site.header.nav.find((n) => n.target === target)?.label ?? target,
    href: `${home}#${target}`,
  });

  const { prev, next } = adjacentSheets(
    projects.map((p) => ({
      label: `${sheetWord} ${p.sheetNumber}`,
      name: p.name,
      href: p.href ?? `${home}#${p.slug}`,
    })),
    index,
    {
      before: homeSheet("bom", pad(FIRST_PROJECT_SHEET - 1)),
      after: homeSheet("contact", total),
    },
  );

  const labels = site.projectPage;
  return {
    project: { ...project, sheet },
    sheetLabel: fillTemplate(labels.sheetLabel, {
      sheet: project.sheetNumber,
      total,
    }),
    kicker: `${labels.dwgWord} ${project.dwg} · ${sheet.kicker}`,
    liveLabel: sheet.liveLabel ?? site.projects.live,
    repoHref:
      sheet.repoUrl && !hasPlaceholder(sheet.repoUrl) ? sheet.repoUrl : null,
    prev,
    next,
  };
}

export type ProjectPage = NonNullable<ReturnType<typeof getProjectPage>>;
