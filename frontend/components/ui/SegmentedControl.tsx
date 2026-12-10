import type { ReactNode } from "react";

export type SegmentedControlProps = {
  /** The group's accessible name, e.g. "Theme" */
  label: string;
  /** The segments: buttons with aria-pressed */
  children: ReactNode;
};

/**
 * The bordered frame and group semantics for a row of toggle buttons. It
 * holds no state, so it stays a Server Component; the leaf that owns the
 * state (ThemeSwitch) renders the buttons.
 */
export function SegmentedControl({ label, children }: SegmentedControlProps) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {children}
    </div>
  );
}
