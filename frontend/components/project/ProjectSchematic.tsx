import type { LocalizedProject } from "@/content";

export type ProjectSchematicProps = {
  schematic: LocalizedProject["schematic"];
  /** What the drawing shows, for screen readers */
  label: string;
};

// Drawn in a 320 × 170 viewBox. Coordinates, stroke widths and font sizes
// are viewBox units (they scale with the card); colours come from tokens.
const VIEW_BOX = "0 0 320 170";

/**
 * The schematic standing in for a project's screenshot on its card,
 * ported from the design canvas. Placeholders until real screenshots
 * exist (brief §2, Images).
 */
export function ProjectSchematic({ schematic, label }: ProjectSchematicProps) {
  const svg = "size-full overflow-visible bg-paper";
  const mono = "font-mono font-medium";

  switch (schematic.kind) {
    case "flashcard":
      return (
        <svg className={svg} viewBox={VIEW_BOX} role="img" aria-label={label}>
          <g fill="none" strokeWidth="1.25" className="stroke-line">
            <rect
              x="128"
              y="24"
              width="92"
              height="118"
              strokeDasharray="4 3"
            />
            <rect className="draw-in" x="112" y="14" width="92" height="118" />
            <line x1="112" y1="108" x2="204" y2="108" />
            <line x1="30" y1="158" x2="290" y2="158" />
            {[40, 70, 130, 250].map((x) => (
              <line key={x} x1={x} y1="153" x2={x} y2="163" />
            ))}
          </g>
          <text
            x="158"
            y="80"
            textAnchor="middle"
            fontSize="52"
            className="fill-ink font-sans font-medium"
          >
            漢
          </text>
          <text
            x="158"
            y="124"
            textAnchor="middle"
            fontSize="9"
            className={`fill-muted ${mono}`}
          >
            {schematic.caption}
          </text>
          {/* Spaced-repetition intervals: the same notation in any language */}
          {(
            [
              [40, "1d"],
              [70, "3d"],
              [130, "7d"],
            ] as const
          ).map(([x, t]) => (
            <text
              key={t}
              x={x}
              y="150"
              textAnchor="middle"
              fontSize="8"
              className={`fill-muted ${mono}`}
            >
              {t}
            </text>
          ))}
          <text
            x="250"
            y="150"
            textAnchor="middle"
            fontSize="8"
            className={`fill-red-text ${mono}`}
          >
            SRS →
          </text>
        </svg>
      );

    case "route":
      return (
        <svg className={svg} viewBox={VIEW_BOX} role="img" aria-label={label}>
          <polyline
            className="draw-in stroke-red"
            points="36,150 58,138 74,140 96,122 126,112 150,96 176,90 198,72 220,62 244,48 262,40 286,20"
            fill="none"
            strokeWidth="1.75"
          />
          <g strokeWidth="1.25" className="fill-paper stroke-line">
            <circle cx="36" cy="150" r="4" />
            <circle cx="96" cy="122" r="3" />
            <circle cx="150" cy="96" r="3" />
            <circle cx="198" cy="72" r="3" />
            <circle cx="244" cy="48" r="3" />
            <circle cx="286" cy="20" r="4" />
          </g>
          <line
            x1="20"
            y1="160"
            x2="300"
            y2="10"
            strokeWidth="0.75"
            strokeDasharray="10 3 2 3"
            className="stroke-line opacity-60"
          />
          <text x="44" y="166" fontSize="9" className={`fill-ink ${mono}`}>
            {schematic.from}
          </text>
          <text
            x="252"
            y="16"
            textAnchor="end"
            fontSize="9"
            className={`fill-ink ${mono}`}
          >
            {schematic.to}
          </text>
        </svg>
      );

    case "page-layout":
      return (
        <svg className={svg} viewBox={VIEW_BOX} role="img" aria-label={label}>
          <g fill="none" strokeWidth="1.25" className="stroke-line">
            <line x1="24" y1="22" x2="296" y2="22" />
            <rect x="24" y="8" width="38" height="8" />
            <rect className="draw-in" x="24" y="40" width="200" height="16" />
            <rect x="24" y="62" width="150" height="16" />
            <rect x="24" y="96" width="82" height="56" />
            <rect x="119" y="96" width="82" height="56" />
            <rect x="214" y="96" width="82" height="56" />
            <line x1="246" y1="40" x2="246" y2="78" className="stroke-red" />
          </g>
          {/* Marks the page's main heading: the HTML element name */}
          <text x="252" y="62" fontSize="8" className={`fill-red-text ${mono}`}>
            H1
          </text>
        </svg>
      );

    case "radar":
      return (
        <svg className={svg} viewBox={VIEW_BOX} role="img" aria-label={label}>
          <g fill="none" strokeWidth="1" className="stroke-line">
            <polygon points="160,14 222,50 222,122 160,158 98,122 98,50" />
            <polygon
              points="160,50 191,68 191,104 160,122 129,104 129,68"
              className="opacity-60"
            />
            <g strokeDasharray="3 3">
              <line x1="160" y1="14" x2="160" y2="158" />
              <line x1="98" y1="50" x2="222" y2="122" />
              <line x1="222" y1="50" x2="98" y2="122" />
            </g>
          </g>
          <polygon
            className="draw-in fill-tint stroke-red"
            points="160,28 206,59 196,112 160,142 118,110 126,64"
            strokeWidth="1.5"
          />
          {/* Stat abbreviations, as the game shows them */}
          <text
            x="160"
            y="9"
            textAnchor="middle"
            fontSize="8"
            className={`fill-muted ${mono}`}
          >
            STR
          </text>
          <text x="230" y="48" fontSize="8" className={`fill-muted ${mono}`}>
            SPD
          </text>
          <text x="230" y="128" fontSize="8" className={`fill-muted ${mono}`}>
            INT
          </text>
        </svg>
      );
  }
}
