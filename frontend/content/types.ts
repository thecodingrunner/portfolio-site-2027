// The content model (brief §4). User-facing text is L10n ({ en, ja }), so a
// missing Japanese string is a type error. Plain `string` fields hold
// values that never change by language: slugs, URLs, drawing numbers, tech
// stacks. Derived values (sheet and drawing numbers, item numbers, the
// current revision) are never stored; the data layer works them out.
import type { Placeholder } from "@/lib/content-checks";
import type { L10n, L10nOptional } from "@/lib/locale";

/** An absolute URL, or a placeholder until it's known */
export type Url = `https://${string}` | Placeholder;

type Pair = { key: L10n; value: L10n };

export type SiteContent = {
  meta: { title: L10n; description: L10n };
  header: {
    homeLabel: L10n;
    brand: L10n;
    navLabel: L10n;
    /** The phone header's menu button, closed and open */
    menu: { open: L10n; close: L10n };
    /** target: the id of a sheet on the home page */
    nav: { target: string; index: string; label: L10n }[];
    languageLabel: L10n;
    themeLabel: L10n;
    themes: { paper: L10n; blueprint: L10n };
  };
  titleBlock: Record<
    "dwg" | "title" | "scale" | "rev" | "date" | "drawn",
    L10n
  >;
  cover: {
    sheetLabel: L10n;
    title: L10n;
    name: L10n;
    nameReading: L10nOptional;
    set: L10n;
    role: L10n;
    location: L10n;
    bilingual: L10n;
    ctaProjects: L10n;
    ctaCv: L10n;
    ctaContact: L10n;
    ctaGithub: L10n;
    /** The cover's full title block; the other sheets use the compact one */
    drawing: { scale: string; date: string; drawnBy: L10n };
    specTitle: L10n;
    specTag: L10n;
    spec: Pair[];
    status: Pair & { revLabel: L10n };
    tapTarget: { label: L10n; detail: L10n; note: L10n };
    dimension: { label: L10n; from: L10n; to: L10n; aria: L10n };
    continued: L10n;
  };
  about: {
    sheetLabel: L10n;
    title: L10n;
    heading: L10n;
    paras: L10n[];
    notesHeading: L10n;
    notes: L10n[];
    revisionsHeading: L10n;
    columns: { rev: L10n; description: L10n; date: L10n };
    currentLabel: L10n;
    /** Oldest first: the last one is the current revision */
    revisions: {
      rev: string;
      description: L10n;
      where: L10n;
      date: string;
    }[];
  };
  bom: {
    sheetLabel: L10n;
    title: L10n;
    heading: L10n;
    lead: L10n;
    foot: L10n;
    columns: { item: L10n; part: L10n; spec: L10n; usedIn: L10n };
    /** Listed, never rated. Item numbers are derived. */
    groups: {
      name: L10n;
      parts: { part: L10n; spec: L10n; usedIn: L10n }[];
    }[];
  };
  projects: {
    sheetLabel: L10n;
    title: L10n;
    heading: L10n;
    lead: L10n;
    registerHeading: L10n;
    sheetWord: L10n;
    columns: Record<"dwg" | "title" | "scope" | "stack" | "status", L10n>;
    stamp: L10n;
    viewLabel: L10n;
    viewAria: L10n;
    decision: L10n;
    open: L10n;
    live: L10n;
  };
  contact: Record<
    | "sheetLabel"
    | "title"
    | "heading"
    | "lead"
    | "blockHeading"
    | "email"
    | "cv"
    | "github"
    | "linkedin"
    | "cvLink"
    | "approvedBy"
    | "availability"
    | "availabilityValue"
    | "formHeading"
    | "name"
    | "message"
    | "send"
    | "sent",
    L10n
  > & {
    /** The form's messages; the canvas only has the success one */
    form: {
      /** The honeypot's label: hidden from people, read by bots */
      website: L10n;
      sending: L10n;
      errors: {
        required: L10n;
        email: L10n;
        /** "{min}" is filled in */
        tooShort: L10n;
        /** "{max}" is filled in */
        tooLong: L10n;
        invalid: L10n;
        rateLimited: L10n;
        failed: L10n;
      };
    };
  };
  /** The labels every project sheet shares; the copy is per project */
  projectPage: {
    allProjects: L10n;
    /** "{sheet}" and "{total}" are filled in, e.g. "Sheet 04 of 07 — Project" */
    sheetLabel: L10n;
    /** Before the drawing number in the kicker, e.g. "Dwg" FM-04 */
    dwgWord: L10n;
    caseStudyLink: L10n;
    calloutsHeading: L10n;
    caseStudyHeading: L10n;
    pao: { problem: L10n; approach: L10n; outcome: L10n };
    dataTitle: L10n;
    decisionsHeading: L10n;
    decisionsTag: L10n;
    decisionColumns: { no: L10n; decision: L10n; why: L10n };
    adjacentLabel: L10n;
  };
  footer: { copyright: L10n; endOfSet: L10n; note: L10n };
};

/** Contact details: facts, so placeholders until confirmed (brief §6) */
export type ContactDetails = {
  email: `${string}@${string}` | Placeholder;
  github: Url;
  linkedin: Url;
  /** Paths to the hand-made PDFs in public/cv/ */
  cv: L10n;
};

export type Callout = {
  /** Balloon position as a percentage of the screenshot's width and height */
  x: number;
  y: number;
  title: L10n;
  text: L10n;
};

export type FlowStep = {
  kind: L10n;
  title: L10n;
  description: L10n;
  hatched?: boolean;
};

export type ProjectSheet = {
  rev: string;
  repoUrl?: Url;
  /** The live-site button, if not the usual "Live site" (a game says "Play") */
  liveLabel?: L10n;
  kicker: L10n;
  /** May hold a line break ("Foreigners\nTraverse") */
  title: L10n;
  lead: L10n;
  stamp?: L10n;
  view: {
    /** Shown in the view's address bar */
    url: string;
    /**
     * A screenshot in public/, or a placeholder until there is one. Its
     * size sets the view's aspect ratio, so it can't shift the layout.
     */
    image: { src: `/${string}`; width: number; height: number } | Placeholder;
    /** The schematic drawn while the image is a placeholder, if there is one */
    schematic?: "explorer" | "match";
    alt: L10n;
    caption: L10n;
  };
  /** At most 5 per view (the design system's limit) */
  callouts: Callout[];
  pao: { problem: L10n; approach: L10n; outcome: L10n };
  meta: Pair[];
  decisions: { title: L10n; why: L10n }[];
  diagrams: { title: L10n; tag: L10n; note: L10n; steps: FlowStep[] }[];
};

/**
 * Which schematic drawing stands in for the project's screenshot on its
 * card, with any labels it draws. Schematics are placeholders until real
 * screenshots exist (brief §2, Images).
 */
export type Schematic =
  | { kind: "flashcard"; caption: L10n }
  | { kind: "route"; from: L10n; to: L10n }
  | { kind: "page-layout" }
  | { kind: "radar" };

export type Project = {
  slug: string;
  name: L10n;
  displayUrl: L10n;
  liveUrl?: Url | { en: Url; ja: Url };
  status: L10n;
  /** Stamped "Preliminary" until launch */
  preliminary: boolean;
  scope: L10n;
  stackShort: string;
  stack: L10n;
  summary: L10n;
  decision: L10n;
  schematic: Schematic;
  /** Only projects with a page of their own have a sheet */
  sheet?: ProjectSheet;
};
