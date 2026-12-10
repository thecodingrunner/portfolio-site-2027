// Citifi: register entry (no project sheet yet).
// Copy from the design canvas.
import { both } from "@/lib/locale";
import type { Project } from "../types";

export const citifi = {
  slug: "citifi",
  name: both("Citifi"),
  displayUrl: both("citifi.biz"),
  liveUrl: "https://citifi.biz",
  status: { en: "Live", ja: "公開中" },
  preliminary: false,
  scope: {
    en: "Website for a city-branding and marketing agency",
    ja: "シティブランディング・マーケティング会社のWebサイト",
  },
  stackShort: "React (Vite) · Docker",
  stack: both("React (Vite) · Docker · Nginx · Coolify"),
  summary: {
    en: "Marketing site for a city-branding agency, migrated from a managed host onto my own VPS.",
    ja: "シティブランディング会社のコーポレートサイト。マネージドホスティングから自前のVPSへ移行しました。",
  },
  decision: {
    en: "Static Vite build in a Docker image, served by Nginx with an SPA fallback and deployed through Coolify.",
    ja: "Vite の静的ビルドを Docker イメージ化し、Nginx の SPA フォールバックで配信。デプロイは Coolify。",
  },
  schematic: { kind: "page-layout" },
} satisfies Project;
