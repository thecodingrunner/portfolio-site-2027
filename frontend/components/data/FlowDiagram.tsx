import { cx } from "@/lib/cx";

export type FlowStep = {
  /** Small caps label, e.g. "Client" */
  kind: string;
  /** Mono title, e.g. "POST /api/match" */
  title: string;
  description: string;
  /** Hatch the box to pick out one step, e.g. the server boundary */
  hatched?: boolean;
};

export type FlowDiagramProps = {
  /** The list's accessible name; usually the diagram's heading */
  label: string;
  steps: readonly FlowStep[];
};

/**
 * Boxes joined by arrows, as an ordered list so the order is read out.
 * The arrows are decorative and turn downward when the boxes stack.
 */
export function FlowDiagram({ label, steps }: FlowDiagramProps) {
  return (
    <ol className="flow" aria-label={label}>
      {steps.map((s, i) => (
        <li key={`${i}-${s.title}`} className="flow-step">
          <div className={cx("flow-box", s.hatched && "bg-hatch")}>
            <span className="label">{s.kind}</span>
            <span className="font-mono text-sm font-semibold">{s.title}</span>
            <span className="text-sm text-muted">{s.description}</span>
          </div>
          {i < steps.length - 1 && (
            <span className="flow-arrow" aria-hidden="true">
              <span className="h-px flex-1 bg-current" />
              {/* Arrowhead: 9 × 8 viewBox units, drawn at that size */}
              <svg width="9" height="8" viewBox="0 0 9 8">
                <path d="M9 4 L0 0.5 V7.5 Z" fill="currentColor" />
              </svg>
            </span>
          )}
        </li>
      ))}
    </ol>
  );
}
