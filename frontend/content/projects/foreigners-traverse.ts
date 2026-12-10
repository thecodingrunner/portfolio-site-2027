// Foreigners Traverse: register entry and project sheet.
// Copy from the design canvas. The canvas has the sheet in English only, so its
// Japanese strings are [JA: …] placeholders until they're written.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const foreignersTraverse = {
  slug: "foreigners-traverse",
  name: { en: "Foreigners Traverse", ja: "外人縦断" },
  displayUrl: both("foreigners-traverse.com"),
  liveUrl: {
    en: "https://foreigners-traverse.com",
    ja: "https://foreigners-traverse.com/ja",
  },
  status: { en: "Live", ja: "公開中" },
  preliminary: false,
  scope: {
    en: "Bilingual blog of a cycle ride the length of Japan, Fukuoka → Aomori",
    ja: "福岡から青森まで、自転車で日本を縦断した旅の日英ブログ",
  },
  stackShort: "React Router · Strapi · Three.js",
  stack: {
    en: "React Router · Strapi (GraphQL) · Zustand · Three.js · MapLibre · i18n",
    ja: "React Router · Strapi（GraphQL）· Zustand · Three.js · MapLibre · i18n",
  },
  summary: {
    en: "A bilingual EN/JA record of my ride from Fukuoka to Aomori, with a 3D route view and map and grid archives.",
    ja: "福岡から青森までの自転車旅を日英2言語で記録したブログ。3Dルート表示と、地図・グリッドのアーカイブを備えています。",
  },
  decision: {
    en: "Editing lives in Strapi, so the site ships with no login or admin surface to maintain.",
    ja: "記事の編集は Strapi に集約。サイト側にログイン・管理画面を持たないため、保守対象を最小限にできました。",
  },
  // Place names, written as each language writes them
  schematic: {
    kind: "route",
    from: { en: "FUKUOKA", ja: "福岡" },
    to: { en: "AOMORI", ja: "青森" },
  },
  sheet: {
    rev: "E",
    repoUrl: "https://github.com/thecodingrunner/foreigners-traverse",
    kicker: { en: "Bilingual travel journal · 2026", ja: "[JA: FT-KICKER]" },
    title: { en: "Foreigners\nTraverse", ja: "外人縦断" },
    lead: {
      en: "A bilingual English / 日本語 journal of a solo bike ride the length of Japan, with an interactive 3D route explorer, a map archive and a headless CMS behind it.",
      ja: "[JA: FT-LEAD]",
    },
    view: {
      url: "foreigners-traverse.com/en/explore/9",
      image: {
        src: "/projects/foreigners-traverse/view-a.png",
        width: 2838,
        height: 1416,
      },
      schematic: "explorer",
      alt: {
        en: "The 3D explorer in orbit mode: shaded terrain around Fukuoka with the route dotted across it, a day panel on the right (Day 1 of 41, Bristol to London, 0 km so far, the day's journal entry), and a playback bar along the bottom with the elevation profile and region names.",
        ja: "[JA: FT-VIEW-ALT]",
      },
      caption: {
        en: "View A — 3D explorer, /explore/:stage",
        ja: "[JA: FT-VIEW-CAPTION]",
      },
    },
    // Balloon positions are percentages of the screenshot (brief §8)
    callouts: [
      {
        x: 69.2,
        y: 47,
        title: { en: "HTML first, 3D last", ja: "[JA: FT-CALLOUT-1-TITLE]" },
        text: {
          en: "The stage panel and timeline are server-rendered and work without WebGL. /explore/9 renders correctly before any JavaScript runs.",
          ja: "[JA: FT-CALLOUT-1-TEXT]",
        },
      },
      {
        x: 55,
        y: 62,
        title: { en: "3D only renders state", ja: "[JA: FT-CALLOUT-2-TITLE]" },
        text: {
          en: "The Three.js canvas is client-only and lazy-loaded. It subscribes to a Zustand store and holds no app logic, so it can be swapped or turned off.",
          ja: "[JA: FT-CALLOUT-2-TEXT]",
        },
      },
      {
        x: 25,
        y: 88,
        title: {
          en: "Playback is a distance lookup",
          ja: "[JA: FT-CALLOUT-3-TITLE]",
        },
        text: {
          en: "Every route point stores its cumulative distance, so progress in km maps straight to a position and stage boundaries are just distances.",
          ja: "[JA: FT-CALLOUT-3-TEXT]",
        },
      },
      {
        x: 41,
        y: 37,
        title: { en: "Shader, not textures", ja: "[JA: FT-CALLOUT-4-TITLE]" },
        text: {
          en: "A second heightmap channel stores each pixel’s distance from the route. The terrain shader uses it to draw halo bands, coloured from the site’s design tokens.",
          ja: "[JA: FT-CALLOUT-4-TEXT]",
        },
      },
      {
        x: 38,
        y: 83.6,
        title: {
          en: "No refetch between stages",
          ja: "[JA: FT-CALLOUT-5-TITLE]",
        },
        text: {
          en: "The loader returns every stage once, and shouldRevalidate skips it when only :stage changes. Shareable URLs, working back button, no extra round trip.",
          ja: "[JA: FT-CALLOUT-5-TEXT]",
        },
      },
    ],
    pao: {
      problem: {
        en: "I wanted one home for a day-by-day ride across Japan that reads natively in both English and Japanese, and makes the route itself the way in, not a list of posts. It also had to work as a full-stack portfolio piece.",
        ja: "[JA: FT-PROBLEM]",
      },
      approach: {
        en: "A React Router (SSR) front end on Strapi, talking only over typed GraphQL. Heavy geodata never touches the CMS: Node scripts turn GPX tracks and GSI elevation tiles into static GeoJSON, a heightmap and route.json at build time. The map and 3D explorer are enhancements layered on server-rendered HTML.",
        ja: "[JA: FT-APPROACH]",
      },
      outcome: {
        en: "Empty repo to production in about three weeks. I planned it first (brief, architecture doc, spec, roadmap) and used Claude as a pair programmer, reading every change before it went in. The site is complete and self-hosted on my own VPS.",
        ja: "[JA: FT-OUTCOME]",
      },
    },
    meta: [
      {
        key: { en: "Role", ja: "[JA: FT-META-1-KEY]" },
        value: {
          en: "Solo: design, development, writing, translation, hosting",
          ja: "[JA: FT-META-1-VALUE]",
        },
      },
      {
        key: { en: "Year", ja: "[JA: FT-META-2-KEY]" },
        value: { en: "2026 · about 3 weeks", ja: "[JA: FT-META-2-VALUE]" },
      },
      {
        key: { en: "Frontend", ja: "[JA: FT-META-3-KEY]" },
        value: {
          en: "React Router (framework mode) · TypeScript · Tailwind CSS v4 · Zustand",
          ja: "[JA: FT-META-3-VALUE]",
        },
      },
      {
        key: { en: "3D & maps", ja: "[JA: FT-META-4-KEY]" },
        value: {
          en: "Three.js + custom GLSL · MapLibre GL",
          ja: "[JA: FT-META-4-VALUE]",
        },
      },
      {
        key: { en: "Content", ja: "[JA: FT-META-5-KEY]" },
        value: {
          en: "Strapi · GraphQL + Code Generator · PostgreSQL",
          ja: "[JA: FT-META-5-VALUE]",
        },
      },
      {
        key: { en: "Infra", ja: "[JA: FT-META-6-KEY]" },
        value: {
          en: "Hetzner VPS · Coolify · Docker · Nginx",
          ja: "[JA: FT-META-6-VALUE]",
        },
      },
      {
        key: { en: "Status", ja: "[JA: FT-META-7-KEY]" },
        value: { en: "Live", ja: "[JA: FT-META-7-VALUE]" },
      },
    ],
    decisions: [
      {
        title: {
          en: "Strapi instead of a custom admin",
          ja: "[JA: FT-DECISION-1-TITLE]",
        },
        why: {
          en: "One author doesn’t need a bespoke editor and login. Dropping the earlier Next.js + TipTap + Auth.js plan removed a whole auth surface and freed the time for maps and 3D.",
          ja: "[JA: FT-DECISION-1-WHY]",
        },
      },
      {
        title: {
          en: "Geometry stays out of the CMS",
          ja: "[JA: FT-DECISION-2-TITLE]",
        },
        why: {
          en: "Route lines and terrain are large, rarely change and derive from source files. Generating them as static files keeps the CMS for writing and GraphQL responses small.",
          ja: "[JA: FT-DECISION-2-WHY]",
        },
      },
      {
        title: {
          en: "Typed GraphQL with codegen",
          ja: "[JA: FT-DECISION-3-TITLE]",
        },
        why: {
          en: "Each page asks for exactly the fields it needs. A content-type change in Strapi shows up as a TypeScript error, not a runtime bug.",
          ja: "[JA: FT-DECISION-3-WHY]",
        },
      },
      {
        title: {
          en: "Locale flattening in the data layer",
          ja: "[JA: FT-DECISION-4-TITLE]",
        },
        why: {
          en: "Loaders resolve the locale and pass plain strings, so components never branch on language. Both locales are required to publish, and place names are stored as En/Ja pairs.",
          ja: "[JA: FT-DECISION-4-WHY]",
        },
      },
      {
        title: {
          en: "MapLibre over a proprietary map SDK",
          ja: "[JA: FT-DECISION-5-TITLE]",
        },
        why: {
          en: "Open-source rendering with no per-load pricing or client-side tokens.",
          ja: "[JA: FT-DECISION-5-WHY]",
        },
      },
      {
        title: { en: "Self-hosted", ja: "[JA: FT-DECISION-6-TITLE]" },
        why: {
          en: "Predictable cost and real practice running production services: reverse proxies, TLS and containers on a shared host.",
          ja: "[JA: FT-DECISION-6-WHY]",
        },
      },
    ],
    diagrams: [
      {
        title: { en: "Request path", ja: "[JA: FT-DIAGRAM-1-TITLE]" },
        tag: { en: "Section A–A", ja: "[JA: FT-DIAGRAM-1-TAG]" },
        note: {
          en: "Three.js and MapLibre are lazy-loaded on the client after hydration; route geometry and the heightmap are served as static files.",
          ja: "[JA: FT-DIAGRAM-1-NOTE]",
        },
        steps: [
          {
            kind: { en: "01 · Client", ja: "[JA: FT-D1-STEP-1-KIND]" },
            title: { en: "Browser", ja: "[JA: FT-D1-STEP-1-TITLE]" },
            description: {
              en: "GET /ja/stages/12",
              ja: "[JA: FT-D1-STEP-1-DESC]",
            },
          },
          {
            kind: { en: "02 · Edge", ja: "[JA: FT-D1-STEP-2-KIND]" },
            title: { en: "Host Nginx", ja: "[JA: FT-D1-STEP-2-TITLE]" },
            description: {
              en: "Shared with other sites on the VPS",
              ja: "[JA: FT-D1-STEP-2-DESC]",
            },
          },
          {
            kind: { en: "03 · Platform", ja: "[JA: FT-D1-STEP-3-KIND]" },
            title: { en: "Coolify proxy", ja: "[JA: FT-D1-STEP-3-TITLE]" },
            description: {
              en: "Routes to the web container",
              ja: "[JA: FT-D1-STEP-3-DESC]",
            },
          },
          {
            kind: { en: "04 · App", ja: "[JA: FT-D1-STEP-4-KIND]" },
            title: { en: "React Router SSR", ja: "[JA: FT-D1-STEP-4-TITLE]" },
            description: {
              en: "Loader runs a typed query",
              ja: "[JA: FT-D1-STEP-4-DESC]",
            },
            hatched: true,
          },
          {
            kind: { en: "05 · CMS", ja: "[JA: FT-D1-STEP-5-KIND]" },
            title: { en: "Strapi GraphQL", ja: "[JA: FT-D1-STEP-5-TITLE]" },
            description: {
              en: 'StageBySlug(locale: "ja")',
              ja: "[JA: FT-D1-STEP-5-DESC]",
            },
          },
          {
            kind: { en: "06 · Data", ja: "[JA: FT-D1-STEP-6-KIND]" },
            title: { en: "PostgreSQL", ja: "[JA: FT-D1-STEP-6-TITLE]" },
            description: {
              en: "Persistent Docker volume",
              ja: "[JA: FT-D1-STEP-6-DESC]",
            },
          },
        ],
      },
    ],
  },
} satisfies Project;
