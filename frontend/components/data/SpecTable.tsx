import { useId, type ReactNode } from "react";
import { RevisionCloud } from "@/components/drawing/RevisionCloud";
import { RevisionMarker } from "@/components/drawing/RevisionMarker";
import { cx } from "@/lib/cx";

export type SpecRow = { key: string; value: ReactNode };

export type SpecTableProps = {
  /** Caption, and the table's accessible name */
  title: string;
  /** Muted reference on the right of the caption, e.g. "SPEC FM-00" */
  tag?: string;
  rows: readonly SpecRow[];
  /**
   * An optional last row ringed in a revision cloud, with the revision
   * marker beside it. Uses the page's one revision cloud.
   */
  status?: SpecRow & { rev: string; revLabel: string };
  /** An optional last row set apart in red, e.g. "Availability: Available now" */
  emphasis?: SpecRow;
  /** Overrides the cell text style, e.g. "data" for mono values */
  valueClassName?: string;
};

/**
 * A boxed key/value table (the cover's spec, a project's data). Each key
 * is a row header, so a screen reader says "Location, United Kingdom".
 */
export function SpecTable({
  title,
  tag,
  rows,
  status,
  emphasis,
  valueClassName,
}: SpecTableProps) {
  const captionId = useId();
  return (
    // The caption sits in the box but outside role="table", which may only
    // hold rows; aria-labelledby ties it back as the table's name.
    <div className="data-table data-table-boxed">
      <div className="data-caption">
        <span id={captionId} className="label text-ink">
          {title}
        </span>
        {tag && (
          <span className="label" aria-hidden="true">
            {tag}
          </span>
        )}
      </div>
      <div role="table" aria-labelledby={captionId}>
        {rows.map((row) => (
          // 112px holds the longest key label in either language
          <div
            key={row.key}
            role="row"
            className="data-row grid-cols-[112px_minmax(0,1fr)]"
          >
            <span role="rowheader" className="data-cell label pt-3">
              {row.key}
            </span>
            <span role="cell" className={cx("data-cell", valueClassName)}>
              {row.value}
            </span>
          </div>
        ))}
        {status && (
          // 108px: the key column above, less the cloud's inset
          <RevisionCloud
            role="row"
            className="m-3 mt-2.5 grid grid-cols-[108px_minmax(0,1fr)] pl-1"
          >
            <span role="rowheader" className="label py-0.5">
              {status.key}
            </span>
            <span
              role="cell"
              className="flex items-center justify-between gap-2.5 font-semibold"
            >
              <span>{status.value}</span>
              <RevisionMarker rev={status.rev} label={status.revLabel} />
            </span>
          </RevisionCloud>
        )}
        {emphasis && (
          // 1.5px: the draft line weight, closing off the block above
          <div
            role="row"
            className="flex flex-col gap-1 border-t-[1.5px] border-line px-3 pt-2 pb-2.5"
          >
            <span role="rowheader" className="label">
              {emphasis.key}
            </span>
            <span role="cell" className="data font-semibold text-red-text">
              {emphasis.value}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
