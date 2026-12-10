import { cx } from "@/lib/cx";

export type Revision = {
  /** Revision letter, e.g. "A" */
  rev: string;
  description: string;
  /** Muted second line, e.g. the organisation */
  where?: string;
  date: string;
};

export type RevisionTableProps = {
  /** The table's accessible name; usually the heading above it */
  label: string;
  columns: { rev: string; description: string; date: string };
  /** Screen-reader text for the current revision, which is otherwise only red */
  currentLabel: string;
  /** Oldest first. The last revision is the current one. */
  revisions: readonly Revision[];
};

// Rev balloon · description · date. 112px fits "2025–26" in mono.
const COLS = "grid-cols-[64px_minmax(0,1fr)_112px]";

/**
 * A revision history (the career on the About sheet). On mobile each row
 * stacks into labelled lines.
 */
export function RevisionTable({
  label,
  columns,
  currentLabel,
  revisions,
}: RevisionTableProps) {
  const last = revisions.length - 1;
  return (
    <div
      role="table"
      aria-label={label}
      className="data-table data-table-stack"
    >
      <div role="row" className={cx("data-head", COLS)}>
        <span role="columnheader" className="data-cell">
          {columns.rev}
        </span>
        <span role="columnheader" className="data-cell">
          {columns.description}
        </span>
        <span role="columnheader" className="data-cell">
          {columns.date}
        </span>
      </div>
      {revisions.map((r, i) => (
        <div key={r.rev} role="row" className={cx("data-row", COLS)}>
          <span role="rowheader" className="data-cell" data-label={columns.rev}>
            <span className={cx("balloon", i === last && "balloon-active")}>
              {r.rev}
            </span>
            {i === last && <span className="sr-only"> ({currentLabel})</span>}
          </span>
          <span
            role="cell"
            className="data-cell"
            data-label={columns.description}
          >
            <span className="flex flex-col">
              <strong className="font-semibold">{r.description}</strong>
              {r.where && <span className="text-sm text-muted">{r.where}</span>}
            </span>
          </span>
          <span
            role="cell"
            className="data-cell data"
            data-label={columns.date}
          >
            {r.date}
          </span>
        </div>
      ))}
    </div>
  );
}
