// Kanjify: register entry (no project sheet yet).
// Copy from the design canvas.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const kanjify = {
  slug: "kanjify",
  name: both("Kanjify"),
  displayUrl: both("kanjify.net"),
  liveUrl: "https://kanjify.net",
  status: { en: "Live", ja: "公開中" },
  preliminary: false,
  scope: {
    en: "Kanji learning with AI mnemonics and spaced repetition",
    ja: "AIの記憶術と間隔反復で漢字を覚える学習アプリ",
  },
  stackShort: "Next.js · MongoDB · OpenAI",
  stack: both("Next.js · React · MongoDB · OpenAI API · Tailwind"),
  summary: {
    en: "Learners create AI-generated mnemonic flashcards with AI images, share them with a community, and review with built-in spaced repetition.",
    ja: "AIが生成する記憶術と画像つきの漢字カードを作成し、コミュニティで共有。内蔵の間隔反復（SRS）で復習できます。",
  },
  decision: {
    en: "Recognition only, by design: no stroke order, so every screen serves reading and recall.",
    ja: "書き順はあえて扱わず、「見て意味がわかる」認識に特化。すべての画面をその目的に絞りました。",
  },
  schematic: {
    kind: "flashcard",
    caption: {
      en: "MNEMONIC · AI IMAGE",
      ja: "[JA: KANJIFY-SCHEMATIC-CAPTION]",
    },
  },
} satisfies Project;
