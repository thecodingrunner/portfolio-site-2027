import type { AriaRole, ReactNode } from "react";
import { cx } from "@/lib/cx";
import { revisionCloudPath } from "@/lib/revision-cloud";

// One shape for every cloud: the SVG stretches to its box, and
// non-scaling-stroke keeps the line weight even while it does.
const VIEW_W = 320;
const VIEW_H = 60;
const CLOUD_PATH = revisionCloudPath(VIEW_W, VIEW_H);

export type RevisionCloudProps = {
  /** Lets the cloud wrap a table row (role="row") without an extra element */
  role?: AriaRole;
  className?: string;
  children: ReactNode;
};

/**
 * Rings its content in a red revision cloud: "this changed". The design
 * allows one per page. The cloud is drawn in once; with reduced motion
 * it's simply there.
 */
export function RevisionCloud({
  role,
  className,
  children,
}: RevisionCloudProps) {
  return (
    <div role={role} className={cx("rev-cloud", className)}>
      <svg
        viewBox={`0 0 ${VIEW_W} ${VIEW_H}`}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="draw-in"
          d={CLOUD_PATH}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      {children}
    </div>
  );
}
