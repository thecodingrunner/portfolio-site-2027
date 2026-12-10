export type RevisionMarkerProps = {
  /** The revision letter inside the triangle */
  rev: string;
  /** What the marker means, e.g. "Revision E" */
  label: string;
};

/** The revision delta: a red triangle with the revision letter in it. */
export function RevisionMarker({ rev, label }: RevisionMarkerProps) {
  // Geometry is in viewBox units and drawn at 26 × 23.
  return (
    <svg
      width="26"
      height="23"
      viewBox="0 0 26 23"
      role="img"
      aria-label={label}
      className="flex-none"
    >
      <path
        d="M13 1.5 L24.5 21.5 H1.5 Z"
        fill="none"
        strokeWidth="1.5"
        className="stroke-red"
      />
      {/* 10px fits one capital inside the triangle; no type token is that small */}
      <text
        x="13"
        y="18"
        textAnchor="middle"
        className="fill-red-text font-mono text-[10px] font-semibold"
      >
        {rev}
      </text>
    </svg>
  );
}
