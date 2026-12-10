import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

const GRID_X = ["1", "2", "3", "4", "5", "6", "7", "8"] as const;
const GRID_Y = ["A", "B", "C", "D", "E", "F"] as const;

export type SheetFrameProps = {
  /** Anchor id for the sheet (also the nav target) */
  id: string;
  /** id of the sheet's heading, usually a SheetHeading's */
  labelledBy: string;
  /** Double border and grid references. The design allows this on the cover only. */
  framed?: boolean;
  /** The title block, bottom right of the sheet */
  titleBlock?: ReactNode;
  /** Optional note at the bottom left, opposite the title block */
  footNote?: ReactNode;
  children: ReactNode;
};

export function SheetFrame({
  id,
  labelledBy,
  framed = false,
  titleBlock,
  footNote,
  children,
}: SheetFrameProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cx("sheet", framed && "sheet-framed")}
    >
      {/* Grid references are decorative: they only echo a paper drawing's border */}
      {framed &&
        (["top-0", "bottom-0"] as const).map((edge) => (
          <div
            key={edge}
            className={cx("grid-refs-x", edge)}
            aria-hidden="true"
          >
            {GRID_X.map((x) => (
              <span key={x}>{x}</span>
            ))}
          </div>
        ))}
      {framed &&
        (["left-0", "right-0"] as const).map((edge) => (
          <div
            key={edge}
            className={cx("grid-refs-y", edge)}
            aria-hidden="true"
          >
            {GRID_Y.map((y) => (
              <span key={y}>{y}</span>
            ))}
          </div>
        ))}
      <div className="sheet-inner">
        {children}
        {(titleBlock || footNote) && (
          <div className="sheet-foot">
            {footNote ?? <span />}
            {titleBlock}
          </div>
        )}
      </div>
    </section>
  );
}
