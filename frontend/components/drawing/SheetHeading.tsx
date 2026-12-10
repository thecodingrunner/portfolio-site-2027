import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type SheetHeadingProps = {
  /** id for the heading; pass it to SheetFrame's labelledBy */
  id: string;
  /** The sheet reference above the heading, e.g. "Sheet 01 of 07 — About" */
  sheet: string;
  /** Heading level. Sheets use h2; the cover's own title is the page's h1. */
  level?: 2 | 3;
  /** Overrides the gap between the reference and the heading */
  className?: string;
  children: ReactNode;
};

/**
 * The sheet reference and heading that open every sheet. An <hgroup>, so
 * the reference reads as part of the heading rather than loose text.
 */
export function SheetHeading({
  id,
  sheet,
  level = 2,
  className,
  children,
}: SheetHeadingProps) {
  const Heading = `h${level}` as const;
  return (
    <hgroup className={cx("flex flex-col gap-3", className)}>
      <p className="label">{sheet}</p>
      <Heading id={id} className="sheet-heading">
        {children}
      </Heading>
    </hgroup>
  );
}
