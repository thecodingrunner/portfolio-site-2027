// The data layer. Pages ask for content in one locale and get plain
// strings back (locale flattening), plus the values derived from content:
// sheet and drawing numbers. Components never see an { en, ja } pair.
import { assertComplete, hasPlaceholder } from "@/lib/content-checks";
import { localize, type Locale } from "@/lib/locale";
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

/** A project that has its own page, or undefined */
export function getProject(slug: string, locale: Locale) {
  const project = getProjects(locale).find((p) => p.slug === slug);
  if (!project?.sheet) return undefined;
  return project as LocalizedProject & {
    sheet: NonNullable<LocalizedProject["sheet"]>;
  };
}
