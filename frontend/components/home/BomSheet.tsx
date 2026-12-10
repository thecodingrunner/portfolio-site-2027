import { BOMTable } from "@/components/data/BOMTable";
import { SheetFrame } from "@/components/drawing/SheetFrame";
import { SheetHeading } from "@/components/drawing/SheetHeading";
import { TitleBlock } from "@/components/drawing/TitleBlock";
import type { LocalizedSite } from "@/content";

export type BomSheetProps = {
  bom: LocalizedSite["bom"];
  labels: LocalizedSite["titleBlock"];
  dwg: string;
  currentRev: string;
};

/** Sheet 02: skills as a bill of materials. Listed, never rated. */
export function BomSheet({ bom, labels, dwg, currentRev }: BomSheetProps) {
  return (
    <SheetFrame
      id="bom"
      labelledBy="h-bom"
      titleBlock={
        <TitleBlock
          variant="compact"
          labels={labels}
          dwg={dwg}
          title={bom.title}
          rev={currentRev}
        />
      }
    >
      <div className="mb-7 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <SheetHeading id="h-bom" sheet={bom.sheetLabel}>
          {bom.heading}
        </SheetHeading>
        <p className="max-w-lead text-body-sm text-muted">{bom.lead}</p>
      </div>
      <BOMTable groups={bom.groups} columns={bom.columns} />
    </SheetFrame>
  );
}
