// The data layer. Pages ask for content in one locale and get plain
// strings back (locale flattening), plus the values derived from content:
// sheet and drawing numbers. Components never see an { en, ja } pair.
import { assertComplete } from "@/lib/content-checks";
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
  return localize(site, locale);
}

export function getContact(locale: Locale) {
  return localize(contact, locale);
}

export function getProjects(locale: Locale) {
  return PROJECTS.map((project, i) => {
    const sheetNumber = String(FIRST_PROJECT_SHEET + i).padStart(2, "0");
    return {
      ...localize(project, locale),
      sheetNumber,
      dwg: `FM-${sheetNumber}`,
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
