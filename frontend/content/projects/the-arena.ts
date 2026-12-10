// The Arena: register entry and project sheet.
// Copy from the design canvas. The canvas has the sheet in English only, so its
// Japanese strings are [JA: …] placeholders until they're written.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const theArena = {
  slug: "the-arena",
  name: both("The Arena"),
  displayUrl: { en: "in development", ja: "開発中" },
  liveUrl: "[ARENA-URL]",
  status: { en: "In progress", ja: "開発中" },
  preliminary: true,
  scope: {
    en: "3D survival game: AI-agent characters compete across arenas with live commentary",
    ja: "AIエージェント同士が戦う3Dサバイバルゲーム（実況つき）",
  },
  stackShort: "Next.js · R3F · WebSockets",
  stack: both("Next.js · React Three Fiber · WebSockets"),
  summary: {
    en: "AI-agent characters fight to survive across different arenas while a live commentator narrates. Players build characters by allocating stats on a radar chart.",
    ja: "AIエージェントのキャラクターが複数のアリーナで生き残りをかけて戦い、その様子をリアルタイムで実況。プレイヤーはレーダーチャートで能力値を振り分けてキャラクターを作ります。",
  },
  decision: {
    en: "A complete single-player MVP first; multiplayer is layered on afterwards as an add-on.",
    ja: "まず全機能入りのシングルプレイヤー版を完成させ、マルチプレイヤーは後から追加する開発順序に。",
  },
  schematic: { kind: "radar" },
  sheet: {
    rev: "P1",
    repoUrl: "https://github.com/thecodingrunner",
    liveLabel: { en: "Play", ja: "[JA: ARENA-PLAY]" },
    kicker: { en: "AI survival game · 2026", ja: "[JA: ARENA-KICKER]" },
    title: both("The Arena"),
    lead: {
      en: "A 3D survival game where AI-agent tributes fight to outlast each other while a live announcer narrates. You build a tribute, then watch the match and sponsor it with supplies.",
      ja: "[JA: ARENA-LEAD]",
    },
    stamp: {
      en: "Preliminary — not for construction",
      ja: "検討図 — 製作不可",
    },
    view: {
      url: "[ARENA-URL]/match",
      image: {
        src: "/projects/the-arena/view-a.png",
        width: 1226,
        height: 768,
      },
      schematic: "match",
      alt: {
        en: "A live match in Sector Nine, seen from overhead: the tributes and their health down the left, a round arena split into districts with tribute markers in the middle, the announcer feed and the sponsor drop panel on the right, and a kill banner along the bottom.",
        ja: "[JA: ARENA-VIEW-ALT]",
      },
      caption: {
        en: "View A — live match in Sector Nine",
        ja: "[JA: ARENA-VIEW-CAPTION]",
      },
    },
    // Balloon positions are percentages of the screenshot (brief §8)
    callouts: [
      {
        x: 51,
        y: 41,
        title: {
          en: "Rules engine owns the truth",
          ja: "[JA: ARENA-CALLOUT-1-TITLE]",
        },
        text: {
          en: "A deterministic, seeded TypeScript engine resolves everything. LLM agents only pick intent from a fixed action menu, validated by schema, with a safe fallback.",
          ja: "[JA: ARENA-CALLOUT-1-TEXT]",
        },
      },
      {
        x: 73.5,
        y: 20,
        title: {
          en: "The event log is the contract",
          ja: "[JA: ARENA-CALLOUT-2-TITLE]",
        },
        text: {
          en: "The client never computes outcomes. It replays sequence-numbered events, so seeking, reconnecting and replays all use the same mechanism.",
          ja: "[JA: ARENA-CALLOUT-2-TEXT]",
        },
      },
      {
        x: 72.3,
        y: 64.3,
        title: {
          en: "Gifts land in a promised round",
          ja: "[JA: ARENA-CALLOUT-3-TITLE]",
        },
        text: {
          en: "The server simulates a few rounds ahead. A gift applies at the first unsimulated round, and the UI shows that exact round, never “next round”.",
          ja: "[JA: ARENA-CALLOUT-3-TEXT]",
        },
      },
      {
        x: 58.3,
        y: 12.5,
        title: {
          en: "One scene, several cameras",
          ja: "[JA: ARENA-CALLOUT-4-TITLE]",
        },
        text: {
          en: "Broadcast (perspective) and Overhead (orthographic) share one React Three Fiber scene. Overhead is the 2D map; switching never restarts playback.",
          ja: "[JA: ARENA-CALLOUT-4-TEXT]",
        },
      },
      {
        x: 19.5,
        y: 27,
        title: {
          en: "Rivals’ prompts stay hidden",
          ja: "[JA: ARENA-CALLOUT-5-TITLE]",
        },
        text: {
          en: "Each tribute’s personality prompt stays on the server until the match ends. Hiding it in the UI alone wouldn’t be enough.",
          ja: "[JA: ARENA-CALLOUT-5-TEXT]",
        },
      },
    ],
    pao: {
      problem: {
        en: "LLM agents make great characters but unreliable referees. If a model decides outcomes, the game becomes unfair, untestable and open to prompt injection from player-written personalities. And every match costs real money.",
        ja: "[JA: ARENA-PROBLEM]",
      },
      approach: {
        en: "Separate truth from flavour. A pure, seeded rules engine owns all state; agents choose actions, the engine validates and resolves them, and a separate narrator turns events into commentary. A server-authoritative match loop streams events over WebSockets to a 3D client that only renders. Every match starts through one function that checks the allowance and records its cost.",
        ja: "[JA: ARENA-APPROACH]",
      },
      outcome: {
        en: "Solo MVP live at [ARENA-URL], [ARENA LAUNCH DATE]. [MATCHES PLAYED] matches played · about £[COST PER MATCH] per 8-tribute match · [FALLBACK RATE]% of decisions needing the fallback.",
        ja: "[JA: ARENA-OUTCOME]",
      },
    },
    meta: [
      {
        key: { en: "Role", ja: "[JA: ARENA-META-1-KEY]" },
        value: {
          en: "Solo: game design, engine, agents, 3D, server, infra",
          ja: "[JA: ARENA-META-1-VALUE]",
        },
      },
      {
        key: { en: "Year", ja: "[JA: ARENA-META-2-KEY]" },
        value: { en: "2026", ja: "[JA: ARENA-META-2-VALUE]" },
      },
      {
        key: { en: "Frontend", ja: "[JA: ARENA-META-3-KEY]" },
        value: {
          en: "Next.js · TypeScript · Tailwind CSS · Zustand",
          ja: "[JA: ARENA-META-3-VALUE]",
        },
      },
      {
        key: { en: "3D", ja: "[JA: ARENA-META-4-KEY]" },
        value: {
          en: "Three.js · React Three Fiber · drei · custom post-processing",
          ja: "[JA: ARENA-META-4-VALUE]",
        },
      },
      {
        key: { en: "Server", ja: "[JA: ARENA-META-5-KEY]" },
        value: {
          en: "Node · ws (WebSockets) · Zod schemas · PostgreSQL",
          ja: "[JA: ARENA-META-5-VALUE]",
        },
      },
      {
        key: { en: "AI", ja: "[JA: ARENA-META-6-KEY]" },
        value: {
          en: "LLM structured output for decisions · separate narrator",
          ja: "[JA: ARENA-META-6-VALUE]",
        },
      },
      {
        key: { en: "Infra", ja: "[JA: ARENA-META-7-KEY]" },
        value: {
          en: "npm workspaces · Hetzner VPS · Coolify · Docker · Nginx",
          ja: "[JA: ARENA-META-7-VALUE]",
        },
      },
      {
        key: { en: "Status", ja: "[JA: ARENA-META-8-KEY]" },
        value: { en: "[ARENA STATUS]", ja: "[JA: ARENA-META-8-VALUE]" },
      },
    ],
    decisions: [
      {
        title: {
          en: "LLMs choose intent, never outcomes",
          ja: "[JA: ARENA-DECISION-1-TITLE]",
        },
        why: {
          en: "Keeps the game fair, testable and debuggable. Invalid or malformed output becomes a default action, which also contains prompt injection from personality prompts.",
          ja: "[JA: ARENA-DECISION-1-WHY]",
        },
      },
      {
        title: {
          en: "Store a seed plus an event log",
          ja: "[JA: ARENA-DECISION-2-TITLE]",
        },
        why: {
          en: "One source of truth for replays, reconnect catch-up and debugging. Agent memory is rebuilt from the log rather than stored.",
          ja: "[JA: ARENA-DECISION-2-WHY]",
        },
      },
      {
        title: {
          en: "Positions are a viewer concern",
          ja: "[JA: ARENA-DECISION-3-TITLE]",
        },
        why: {
          en: "The engine only knows which zone a tribute is in. The browser picks a repeatable spot from a seeded hash, so match data never carries x/y coordinates.",
          ja: "[JA: ARENA-DECISION-3-WHY]",
        },
      },
      {
        title: {
          en: "One match loop for every mode",
          ja: "[JA: ARENA-DECISION-4-TITLE]",
        },
        why: {
          en: "The loop knows nothing about rooms, accounts or plans. Solo has one connection; multiplayer will broadcast the same stream to several.",
          ja: "[JA: ARENA-DECISION-4-WHY]",
        },
      },
      {
        title: {
          en: "Cost protection in layers",
          ja: "[JA: ARENA-DECISION-5-TITLE]",
        },
        why: {
          en: "Nginx request and connection limits, an Origin check on the WebSocket upgrade, per-connection message limits, and a daily LLM budget that holds even if a bot gets through.",
          ja: "[JA: ARENA-DECISION-5-WHY]",
        },
      },
      {
        title: {
          en: "A PS2-era render style",
          ja: "[JA: ARENA-DECISION-6-TITLE]",
        },
        why: {
          en: "Low-poly flat shading, a low-res render target with dithering and vertex wobble. Distinctive, cheap on phones and forgiving of simple geometry.",
          ja: "[JA: ARENA-DECISION-6-WHY]",
        },
      },
    ],
    diagrams: [
      {
        title: { en: "One round", ja: "[JA: ARENA-DIAGRAM-1-TITLE]" },
        tag: { en: "Section A–A", ja: "[JA: ARENA-DIAGRAM-1-TAG]" },
        note: {
          en: "LLM calls run in parallel within a round. The engine never sees the network, the clock or Math.random(); all randomness comes from the seeded RNG.",
          ja: "[JA: ARENA-DIAGRAM-1-NOTE]",
        },
        steps: [
          {
            kind: { en: "01 · sim", ja: "[JA: ARENA-D1-STEP-1-KIND]" },
            title: { en: "Perception", ja: "[JA: ARENA-D1-STEP-1-TITLE]" },
            description: {
              en: "What each tribute can see",
              ja: "[JA: ARENA-D1-STEP-1-DESC]",
            },
          },
          {
            kind: { en: "02 · agents", ja: "[JA: ARENA-D1-STEP-2-KIND]" },
            title: { en: "Decision", ja: "[JA: ARENA-D1-STEP-2-TITLE]" },
            description: {
              en: "LLM picks from the action menu",
              ja: "[JA: ARENA-D1-STEP-2-DESC]",
            },
          },
          {
            kind: { en: "03 · agents", ja: "[JA: ARENA-D1-STEP-3-KIND]" },
            title: { en: "Validation", ja: "[JA: ARENA-D1-STEP-3-TITLE]" },
            description: {
              en: "Schema check, else fallback",
              ja: "[JA: ARENA-D1-STEP-3-DESC]",
            },
            hatched: true,
          },
          {
            kind: { en: "04 · sim", ja: "[JA: ARENA-D1-STEP-4-KIND]" },
            title: { en: "Resolution", ja: "[JA: ARENA-D1-STEP-4-TITLE]" },
            description: {
              en: "Seeded dice, stats, weapons",
              ja: "[JA: ARENA-D1-STEP-4-DESC]",
            },
          },
          {
            kind: { en: "05 · shared", ja: "[JA: ARENA-D1-STEP-5-KIND]" },
            title: { en: "Events", ja: "[JA: ARENA-D1-STEP-5-TITLE]" },
            description: {
              en: "Sequence-numbered, streamed to clients",
              ja: "[JA: ARENA-D1-STEP-5-DESC]",
            },
          },
        ],
      },
      {
        title: { en: "System", ja: "[JA: ARENA-DIAGRAM-2-TITLE]" },
        tag: { en: "Section B–B", ja: "[JA: ARENA-DIAGRAM-2-TAG]" },
        note: {
          en: "Server-authoritative: the simulation, LLM calls and API keys never leave the server. Clients send requests and render events.",
          ja: "[JA: ARENA-DIAGRAM-2-NOTE]",
        },
        steps: [
          {
            kind: { en: "apps/web", ja: "[JA: ARENA-D2-STEP-1-KIND]" },
            title: { en: "Next.js + R3F", ja: "[JA: ARENA-D2-STEP-1-TITLE]" },
            description: {
              en: "3D arena, creator, playback queue",
              ja: "[JA: ARENA-D2-STEP-1-DESC]",
            },
          },
          {
            kind: { en: "transport", ja: "[JA: ARENA-D2-STEP-2-KIND]" },
            title: { en: "WebSocket (ws)", ja: "[JA: ARENA-D2-STEP-2-TITLE]" },
            description: {
              en: "Commands up, event batches down",
              ja: "[JA: ARENA-D2-STEP-2-DESC]",
            },
          },
          {
            kind: { en: "apps/server", ja: "[JA: ARENA-D2-STEP-3-KIND]" },
            title: { en: "Match loop", ja: "[JA: ARENA-D2-STEP-3-TITLE]" },
            description: {
              en: "startMatch(), buffer, sponsor timing",
              ja: "[JA: ARENA-D2-STEP-3-DESC]",
            },
            hatched: true,
          },
          {
            kind: { en: "packages", ja: "[JA: ARENA-D2-STEP-4-KIND]" },
            title: { en: "sim · agents", ja: "[JA: ARENA-D2-STEP-4-TITLE]" },
            description: {
              en: "Pure engine · prompts and fallback",
              ja: "[JA: ARENA-D2-STEP-4-DESC]",
            },
          },
          {
            kind: { en: "storage", ja: "[JA: ARENA-D2-STEP-5-KIND]" },
            title: { en: "PostgreSQL", ja: "[JA: ARENA-D2-STEP-5-TITLE]" },
            description: {
              en: "Usage, event logs",
              ja: "[JA: ARENA-D2-STEP-5-DESC]",
            },
          },
        ],
      },
    ],
  },
} satisfies Project;
