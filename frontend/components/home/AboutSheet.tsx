import { RevisionTable } from "@/components/data/RevisionTable";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { SheetHeading } from "@/components/drawing/SheetHeading";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import type { LocalizedSite } from "@/content";

export type AboutSheetProps = {
  about: LocalizedSite["about"];
  labels: LocalizedSite["titleBlock"];
  dwg: string;
  currentRev: string;
};

/** Sheet 01: who I am, and the career as a revision history. */
export function AboutSheet({
  about,
  labels,
  dwg,
  currentRev,
}: AboutSheetProps) {
  return (
    <SheetFrame
      id="about"
      labelledBy="h-about"
      titleBlock={
        <TitleBlock
          variant="compact"
          labels={labels}
          dwg={dwg}
          title={about.title}
          rev={currentRev}
        />
      }
    >
      {/* 5 : 7, as on the canvas; one column below 820px */}
      <div className="grid grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-16 @max-narrow:grid-cols-1 @max-narrow:gap-7">
        <div className="flex flex-col gap-5">
          <SheetHeading id="h-about" sheet={about.sheetLabel}>
            {about.heading}
          </SheetHeading>
          {about.paras.map((para) => (
            <p key={para} className="max-w-lead">
              {para}
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-4.5">
          <h3 className="label text-ink">{about.revisionsHeading}</h3>
          <RevisionTable
            label={about.revisionsHeading}
            columns={about.columns}
            currentLabel={about.currentLabel}
            revisions={about.revisions}
          />
        </div>
      </div>
    </SheetFrame>
  );
}
