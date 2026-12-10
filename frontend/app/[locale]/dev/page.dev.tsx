// /dev kitchen sink: every drawing primitive, in both locales. Dev only:
// the .dev.tsx extension is a route under `next dev` and nowhere else (see
// next.config.ts). Sample copy is the design canvas's own draft copy; where
// the canvas has no Japanese (the project pages), placeholders stand in.
import { notFound } from "next/navigation";
import { BOMTable } from "@/components/data/BOMTable";
import { FlowDiagram, type FlowStep } from "@/components/data/FlowDiagram";
import { RevisionTable, type Revision } from "@/components/data/RevisionTable";
import { SpecTable, type SpecRow } from "@/components/data/SpecTable";
import { DimensionLine } from "@/components/drawing/DimensionLine";
import { SectionMarker } from "@/components/drawing/SectionMarker";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { SheetHeading } from "@/components/drawing/SheetHeading";
import { Stamp } from "@/components/drawing/Stamp";
import {
  TitleBlock,
  type TitleBlockLabels,
} from "@/components/drawing/TitleBlock";
import { Button } from "@/components/ui/Button";
import type { BomGroup } from "@/lib/bom";

type Samples = {
  tbl: TitleBlockLabels;
  sheet: [string, string, string];
  heading: [string, string, string];
  spec: {
    title: string;
    rows: SpecRow[];
    status: SpecRow & { revLabel: string };
  };
  dim: { label: string; from: string; to: string; aria: string };
  revs: {
    label: string;
    columns: { rev: string; description: string; date: string };
    current: string;
    rows: Revision[];
  };
  bom: {
    columns: { item: string; part: string; spec: string };
    groups: BomGroup[];
  };
  flow: { title: string; tag: string; steps: FlowStep[] };
  stamp: string;
  buttons: { projects: string; cv: string; contact: string; open: string };
};

const SAMPLES: Record<"en" | "ja", Samples> = {
  en: {
    tbl: {
      dwg: "Dwg no.",
      title: "Title",
      scale: "Scale",
      rev: "Rev",
      date: "Date",
      drawn: "Drawn by",
    },
    sheet: [
      "Sheet 00 of 07",
      "Sheet 01 of 07 — About",
      "Sheet 02 — Bill of materials",
    ],
    heading: [
      "Primitives",
      "An engineer’s precision, applied to the web",
      "Skills",
    ],
    spec: {
      title: "Quick facts",
      rows: [
        { key: "Location", value: "United Kingdom" },
        { key: "Languages", value: "English (native) · Japanese — JLPT N1" },
        { key: "Focus", value: "Frontend & product engineering" },
      ],
      status: {
        key: "Status",
        value: "Open to roles — UK & Japan",
        revLabel: "Revision E",
      },
    },
    dim: {
      label: "Same discipline, new material",
      from: "MEng Mechanical Engineering",
      to: "Frontend developer",
      aria: "Career dimension: from MEng Mechanical Engineering to frontend developer",
    },
    revs: {
      label: "Career — revision history",
      columns: { rev: "Rev", description: "Description", date: "Date" },
      current: "current",
      rows: [
        {
          rev: "A",
          description: "MEng Mechanical Engineering",
          where: "University of Bristol",
          date: "—",
        },
        {
          rev: "B",
          description: "International support",
          where: "Leopalace21, Tokyo",
          date: "2023",
        },
        {
          rev: "C",
          description: "Full-stack software development bootcamp",
          where: "Northcoders",
          date: "—",
        },
        {
          rev: "D",
          description: "Junior frontend developer",
          where: "Hydra Creative, Sheffield",
          date: "2025–26",
        },
        {
          rev: "E",
          description: "Building and self-hosting my own products",
          where: "Independent",
          date: "2026–",
        },
      ],
    },
    bom: {
      columns: { item: "Item", part: "Part", spec: "Spec" },
      groups: [
        {
          name: "Frontend",
          parts: [
            { part: "React", spec: "UI library" },
            { part: "Next.js", spec: "Framework · SSR, routing" },
            { part: "TypeScript", spec: "Typed JavaScript" },
          ],
        },
        {
          name: "Backend & data",
          parts: [
            { part: "Strapi", spec: "Headless CMS · GraphQL" },
            { part: "MongoDB", spec: "Document database" },
          ],
        },
      ],
    },
    flow: {
      title: "Round pipeline",
      tag: "Section A–A",
      steps: [
        {
          kind: "01 · sim",
          title: "Perception",
          description: "What each tribute can see",
        },
        {
          kind: "02 · agents",
          title: "Decision",
          description: "LLM picks from the action menu",
        },
        {
          kind: "03 · agents",
          title: "Validation",
          description: "Schema check, else fallback",
          hatched: true,
        },
        {
          kind: "04 · sim",
          title: "Resolution",
          description: "Seeded dice, stats, weapons",
        },
        {
          kind: "05 · shared",
          title: "Events",
          description: "Sequence-numbered, streamed to clients",
        },
      ],
    },
    stamp: "Preliminary — not for construction",
    buttons: {
      projects: "View projects",
      cv: "Download CV",
      contact: "Contact",
      open: "Open sheet",
    },
  },
  ja: {
    tbl: {
      dwg: "図面番号",
      title: "図名",
      scale: "縮尺",
      rev: "改訂",
      date: "日付",
      drawn: "作成者",
    },
    sheet: ["図面 00／07", "図面 01／07 — プロフィール", "図面 02 — 部品表"],
    heading: ["[PRIMITIVES]", "[ABOUT-HEADING]", "技術スタック"],
    spec: {
      title: "基本情報",
      rows: [
        { key: "所在地", value: "英国" },
        { key: "言語", value: "英語（ネイティブ）・日本語（JLPT N1）" },
        { key: "専門", value: "フロントエンド／プロダクト開発" },
      ],
      status: {
        key: "状況",
        value: "英国・日本で転職活動中",
        revLabel: "改訂 E",
      },
    },
    dim: {
      label: "分野は同じ、材料が変わっただけ",
      from: "機械工学修士（MEng）",
      to: "フロントエンドエンジニア",
      aria: "経歴の寸法線：機械工学修士からフロントエンドエンジニアへ",
    },
    revs: {
      label: "経歴 — 改訂履歴",
      columns: { rev: "改訂", description: "内容", date: "年" },
      current: "[CURRENT]",
      rows: [
        {
          rev: "A",
          description: "工学修士（機械工学）",
          where: "ブリストル大学",
          date: "—",
        },
        {
          rev: "B",
          description: "外国籍入居者向けインターナショナルサポート",
          where: "株式会社レオパレス21（東京）",
          date: "2023",
        },
        {
          rev: "C",
          description: "フルスタック開発ブートキャンプ修了",
          where: "Northcoders（英国）",
          date: "—",
        },
        {
          rev: "D",
          description: "ジュニア・フロントエンドエンジニア",
          where: "Hydra Creative（英国・シェフィールド）",
          date: "2025–26",
        },
        {
          rev: "E",
          description: "個人プロダクトの開発・セルフホスト運用",
          where: "現在",
          date: "2026–",
        },
      ],
    },
    bom: {
      columns: { item: "品番", part: "部品名", spec: "仕様" },
      groups: [
        {
          name: "フロントエンド",
          parts: [
            { part: "React", spec: "UIライブラリ" },
            { part: "Next.js", spec: "フレームワーク（SSR・ルーティング）" },
            { part: "TypeScript", spec: "型付き JavaScript" },
          ],
        },
        {
          name: "[BACKEND-GROUP]",
          parts: [
            { part: "Strapi", spec: "[SPEC]" },
            { part: "MongoDB", spec: "[SPEC]" },
          ],
        },
      ],
    },
    flow: {
      title: "[FLOW-TITLE]",
      tag: "[SECTION-TAG]",
      steps: [
        { kind: "01 · sim", title: "[STEP-1]", description: "[STEP-1-DESC]" },
        {
          kind: "02 · agents",
          title: "[STEP-2]",
          description: "[STEP-2-DESC]",
        },
        {
          kind: "03 · agents",
          title: "[STEP-3]",
          description: "[STEP-3-DESC]",
          hatched: true,
        },
        { kind: "04 · sim", title: "[STEP-4]", description: "[STEP-4-DESC]" },
        {
          kind: "05 · shared",
          title: "[STEP-5]",
          description: "[STEP-5-DESC]",
        },
      ],
    },
    stamp: "検討図 — 製作不可",
    buttons: {
      projects: "制作実績を見る",
      cv: "職務経歴書（PDF）",
      contact: "お問い合わせ",
      open: "[OPEN-SHEET]",
    },
  },
};

// Typed by hand: the generated PageProps<"/[locale]/dev"> only exists while
// this route does, and production typegen never sees it.
type DevPageProps = { params: Promise<{ locale: string }> };

const isSampleLocale = (l: string): l is keyof typeof SAMPLES =>
  Object.hasOwn(SAMPLES, l);

export default async function DevPage({ params }: DevPageProps) {
  const { locale } = await params;
  if (!isSampleLocale(locale)) notFound();
  const t = SAMPLES[locale];

  return (
    <main className="page flex flex-col gap-10">
      {/* Sheet 1: framed cover, spec table with the revision cloud,
          dimension line, buttons, full title block */}
      <SheetFrame
        id="dev-cover"
        labelledBy="dev-h-cover"
        framed
        titleBlock={
          <TitleBlock
            variant="full"
            labels={t.tbl}
            dwg="FM-DEV"
            title="[KITCHEN SINK]"
            scale="1:1"
            rev="E"
            date="[DATE]"
            drawnBy="[DRAWN-BY]"
          />
        }
      >
        <div className="grid grid-cols-2 items-start gap-14 @max-narrow:grid-cols-1 @max-narrow:gap-7">
          <div className="flex flex-col gap-6">
            <SheetHeading id="dev-h-cover" sheet={t.sheet[0]}>
              {t.heading[0]}
            </SheetHeading>
            <div className="btn-row">
              <Button href="#dev-bom" variant="primary" icon="next">
                {t.buttons.projects}
              </Button>
              <Button href="/cv/finn-moffett-cv.pdf" native icon="download">
                {t.buttons.cv}
              </Button>
              <Button href="#dev-flow">{t.buttons.contact}</Button>
            </div>
            <div className="btn-row">
              <Button size="sm" variant="primary" icon="next">
                {t.buttons.open}
              </Button>
              <Button size="sm" disabled>
                {t.buttons.open}
              </Button>
            </div>
          </div>
          <SpecTable
            title={t.spec.title}
            tag="SPEC FM-00"
            rows={t.spec.rows}
            status={{ ...t.spec.status, rev: "E" }}
          />
        </div>
        <DimensionLine
          className="mt-13"
          label={t.dim.label}
          from={t.dim.from}
          to={t.dim.to}
          fromRef="REV A"
          toRef="REV E"
          ariaLabel={t.dim.aria}
        />
      </SheetFrame>

      {/* Sheet 2: revision table and stamp, compact title block */}
      <SheetFrame
        id="dev-about"
        labelledBy="dev-h-about"
        titleBlock={
          <TitleBlock
            variant="compact"
            labels={t.tbl}
            dwg="FM-01"
            title="[ABOUT]"
            rev="E"
          />
        }
      >
        {/* 5 : 7 split, as on the canvas's About sheet */}
        <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-16 @max-narrow:grid-cols-1 @max-narrow:gap-7">
          <div className="relative flex flex-col gap-5">
            <SheetHeading id="dev-h-about" sheet={t.sheet[1]}>
              {t.heading[1]}
            </SheetHeading>
            <Stamp className="relative self-start">{t.stamp}</Stamp>
          </div>
          <RevisionTable
            label={t.revs.label}
            columns={t.revs.columns}
            currentLabel={t.revs.current}
            revisions={t.revs.rows}
          />
        </div>
      </SheetFrame>

      {/* Sheet 3: BOM, section marker and flow diagram */}
      <SheetFrame
        id="dev-bom"
        labelledBy="dev-h-bom"
        titleBlock={
          <TitleBlock
            variant="compact"
            labels={t.tbl}
            dwg="FM-02"
            title="[BOM]"
            rev="E"
          />
        }
      >
        <div className="flex flex-col gap-10">
          <SheetHeading id="dev-h-bom" sheet={t.sheet[2]}>
            {t.heading[2]}
          </SheetHeading>
          <BOMTable groups={t.bom.groups} columns={t.bom.columns} />
          <div id="dev-flow" className="flex flex-col gap-4">
            <SectionMarker tag={t.flow.tag}>{t.flow.title}</SectionMarker>
            <FlowDiagram label={t.flow.title} steps={t.flow.steps} />
          </div>
        </div>
      </SheetFrame>
    </main>
  );
}
