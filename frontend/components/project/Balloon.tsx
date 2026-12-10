import type { CSSProperties } from "react";
import { cx } from "@/lib/cx";

export type BalloonProps = {
  n: number;
  active?: boolean;
  /**
   * Where to pin it over a view, as percentages of the view's width and
   * height. Without one it sits in the flow, as in the callout list.
   */
  at?: { x: number; y: number };
};

/**
 * A numbered callout balloon. Decorative: the callout list's order
 * already numbers the notes for screen readers.
 */
export function Balloon({ n, active = false, at }: BalloonProps) {
  // Positions are content (per-callout data), so they're inline styles;
  // -ml-3 -mt-3 centre the 24px balloon on its point.
  const style: CSSProperties | undefined = at && {
    left: `${at.x}%`,
    top: `${at.y}%`,
  };
  return (
    <span
      aria-hidden="true"
      data-balloon={n}
      className={cx(
        "balloon",
        active && "balloon-active",
        at && "absolute z-10 -mt-3 -ml-3",
      )}
      style={style}
    >
      {n}
    </span>
  );
}
