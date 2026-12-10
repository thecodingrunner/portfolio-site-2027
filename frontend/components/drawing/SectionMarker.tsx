import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type SectionMarkerProps = {
  /** Section reference on the right, e.g. "Section A–A" or "Revision notes" */
  tag: string;
  id?: string;
  /** Rule the row off from what follows (as over a table) */
  ruled?: boolean;
  /** "section" heads a major part of a sheet; "view" (default) one drawing */
  size?: "view" | "section";
  children: ReactNode;
};

/**
 * A view's heading with its section reference, the way a sectional view
 * is labelled "SECTION A–A" on a drawing. Used above diagrams and tables
 * within a sheet; the sheet itself opens with a SheetHeading.
 */
export function SectionMarker({
  tag,
  id,
  ruled = false,
  size = "view",
  children,
}: SectionMarkerProps) {
  return (
    <hgroup
      className={cx(
        "flex flex-wrap items-end justify-between gap-3",
        // 1.5px: the draft line weight, as under a table caption
        ruled && "border-b-[1.5px] border-line pb-2.5",
      )}
    >
      <h2 id={id} className={size === "section" ? "text-h2-m" : "text-h3"}>
        {children}
      </h2>
      <p className="label">{tag}</p>
    </hgroup>
  );
}
