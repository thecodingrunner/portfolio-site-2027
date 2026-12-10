import { useId } from "react";
import { numberBom, type BomGroup } from "@/lib/bom";

export type BOMTableProps = {
  groups: readonly BomGroup[];
  /** Column names; visually hidden, but announced with every cell */
  columns: { item: string; part: string; spec: string };
};

/**
 * The bill of materials: one table per group, item numbers derived and
 * running on across groups. Parts are listed, never rated.
 */
export function BOMTable({ groups, columns }: BOMTableProps) {
  const baseId = useId();
  return (
    // 520px: two groups side by side on desktop, one column below that
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(520px,100%),1fr))] gap-x-12 gap-y-7">
      {numberBom(groups).map((group, g) => {
        const headingId = `${baseId}-${g}`;
        return (
          <div key={group.name}>
            <div className="data-group-head">
              <h3 id={headingId} className="text-lg font-semibold">
                {group.name}
              </h3>
              <span className="label" aria-hidden="true">
                {group.range}
              </span>
            </div>
            <div
              role="table"
              aria-labelledby={headingId}
              className="data-table"
            >
              <div role="row" className="sr-only">
                <span role="columnheader">{columns.item}</span>
                <span role="columnheader">{columns.part}</span>
                <span role="columnheader">{columns.spec}</span>
              </div>
              {group.parts.map((p) => (
                // 44px fits a two-digit item number
                <div
                  key={p.item}
                  role="row"
                  className="data-row grid-cols-[44px_minmax(0,1fr)_minmax(0,1fr)] items-baseline"
                >
                  <span role="cell" className="data-cell data pl-0 text-muted">
                    {p.item}
                  </span>
                  <span
                    role="rowheader"
                    className="data-cell text-body font-semibold"
                  >
                    {p.part}
                  </span>
                  <span role="cell" className="data-cell text-muted">
                    {p.spec}
                  </span>
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
