import type { ReactNode } from "react";
import { cx } from "@/lib/cx";

export type StampProps = {
  /**
   * Position it. The stamp is absolute by default (over a card); pass
   * "relative self-end" to set it in flow, as on the project pages.
   */
  className?: string;
  children: ReactNode;
};

/** A rubber stamp, e.g. "Preliminary". Real text, so it's read in order. */
export function Stamp({ className, children }: StampProps) {
  return <p className={cx("stamp", className)}>{children}</p>;
}
