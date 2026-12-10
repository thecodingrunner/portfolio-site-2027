import { cx } from "@/lib/cx";

export type DimensionLineProps = {
  /** Written over the middle of the line */
  label: string;
  /** Left end, e.g. "MEng Mechanical Engineering" */
  from: string;
  /** Right end, e.g. "Frontend developer". Drawn in red as the current state. */
  to: string;
  /** Optional muted reference before `from`, e.g. "REV A" */
  fromRef?: string;
  /** Optional muted reference after `to`, e.g. "REV E" */
  toRef?: string;
  /** The whole dimension as one sentence for screen readers */
  ariaLabel: string;
  className?: string;
};

// Arrowheads are 11 × 10 viewBox units, drawn at that size.
const ARROW_LEFT = "M0 5 L11 0.5 V9.5 Z";
const ARROW_RIGHT = "M11 5 L0 0.5 V9.5 Z";

/**
 * A dimension line between two states. role="img" with one label, so a
 * screen reader hears a sentence instead of fragments and arrowheads.
 * The design allows one per page.
 */
export function DimensionLine({
  label,
  from,
  to,
  fromRef,
  toRef,
  ariaLabel,
  className,
}: DimensionLineProps) {
  return (
    <div
      role="img"
      aria-label={ariaLabel}
      className={cx("dimension", className)}
    >
      <div className="dimension-line">
        <span className="dimension-ext" />
        <svg width="11" height="10" viewBox="0 0 11 10" aria-hidden="true">
          <path d={ARROW_LEFT} fill="currentColor" />
        </svg>
        <span className="dimension-run" />
        <span className="label px-3.5 text-ink">{label}</span>
        <span className="dimension-run origin-right" />
        <svg width="11" height="10" viewBox="0 0 11 10" aria-hidden="true">
          <path d={ARROW_RIGHT} fill="currentColor" />
        </svg>
        <span className="dimension-ext" />
      </div>
      <div className="dimension-ends">
        <span>
          {fromRef && <span className="nav-index uppercase">{fromRef} ·</span>}{" "}
          {from}
        </span>
        <span className="text-right text-red-text">
          {to} {toRef && <span className="nav-index uppercase">· {toRef}</span>}
        </span>
      </div>
    </div>
  );
}
