import { cx } from "@/lib/cx";

export type DecisionTableProps = {
  /** The table's accessible name; usually the heading above it */
  label: string;
  columns: { no: string; decision: string; why: string };
  decisions: readonly { title: string; why: string }[];
};

// No. · decision · why. The reasoning gets the wider column.
const COLS = "grid-cols-[56px_minmax(0,1fr)_minmax(0,1.6fr)]";

/**
 * A project's key decisions, numbered like revision notes. Numbers are
 * derived from the order. On mobile each row stacks into labelled lines.
 */
export function DecisionTable({
  label,
  columns,
  decisions,
}: DecisionTableProps) {
  return (
    <div
      role="table"
      aria-label={label}
      className="data-table data-table-stack"
    >
      <div role="row" className={cx("data-head", COLS)}>
        <span role="columnheader" className="data-cell">
          {columns.no}
        </span>
        <span role="columnheader" className="data-cell">
          {columns.decision}
        </span>
        <span role="columnheader" className="data-cell">
          {columns.why}
        </span>
      </div>
      {decisions.map((d, i) => (
        <div key={d.title} role="row" className={cx("data-row", COLS)}>
          <span
            role="cell"
            className="data-cell data text-muted"
            data-label={columns.no}
          >
            {String(i + 1).padStart(2, "0")}
          </span>
          <span
            role="rowheader"
            className="data-cell font-semibold"
            data-label={columns.decision}
          >
            {d.title}
          </span>
          <span role="cell" className="data-cell" data-label={columns.why}>
            {d.why}
          </span>
        </div>
      ))}
    </div>
  );
}
