export type ViewSchematicProps = {
  /** Which drawing; without one, a blank hatched view */
  kind?: "explorer" | "match";
  /** What the view shows, for screen readers */
  label: string;
  /** Start and end of the route (explorer only), as the language writes them */
  route?: { from: string; to: string };
};

// Drawn in an 800 × 470 viewBox. Coordinates and stroke widths are viewBox
// units (they scale with the view); colours come from tokens.
const VIEW_BOX = "0 0 800 470";
const SVG = "size-full bg-paper";

/**
 * The schematic standing in for a project page's screenshot, ported from
 * the design canvas. The canvas labels the product's UI in English; those
 * labels are dropped (they'd be English on the Japanese page) and only the
 * place names, which content gives in both languages, are kept.
 */
export function ViewSchematic({ kind, label, route }: ViewSchematicProps) {
  switch (kind) {
    case "explorer":
      return <Explorer label={label} route={route} />;
    case "match":
      return <Match label={label} />;
    default:
      return (
        <svg className={SVG} viewBox={VIEW_BOX} role="img" aria-label={label}>
          <rect width="800" height="470" className="fill-tint" />
        </svg>
      );
  }
}

const ROUTE =
  "270,350 310,330 345,334 380,306 420,292 455,268 490,258 520,232 556,218 590,192 625,176 660,150 700,128 745,96";

// Timeline ticks, every 26 units along the playback bar
const TICKS = Array.from({ length: 26 }, (_, i) => 100 + i * 26)
  .map((x) => `M${x} 407 V419`)
  .join(" ");

function Explorer({
  label,
  route,
}: {
  label: string;
  route?: ViewSchematicProps["route"];
}) {
  return (
    <svg className={SVG} viewBox={VIEW_BOX} role="img" aria-label={label}>
      {/* Terrain contours */}
      <g fill="none" strokeWidth="0.9" className="stroke-line opacity-45">
        <path d="M250 330 C 330 300, 380 340, 460 300 S 620 250, 780 270" />
        <path d="M250 280 C 340 250, 400 290, 480 250 S 640 200, 780 215" />
        <path d="M260 230 C 340 200, 420 230, 500 195 S 650 150, 780 160" />
        <path d="M290 180 C 360 150, 440 175, 520 140 S 660 100, 780 105" />
        <path d="M340 130 C 400 110, 470 120, 540 90 S 680 60, 780 55" />
      </g>
      {/* The route: a soft halo, then the line */}
      <polyline
        points={ROUTE}
        fill="none"
        strokeWidth="22"
        strokeLinejoin="round"
        className="stroke-red opacity-10"
      />
      <polyline
        points={ROUTE}
        fill="none"
        strokeWidth="2.25"
        strokeLinejoin="round"
        className="draw-in draw-on-scroll stroke-red"
      />
      <g strokeWidth="1.5" className="fill-paper stroke-line">
        <circle cx="270" cy="350" r="5" />
        {[
          [380, 306],
          [455, 268],
          [556, 218],
          [625, 176],
          [700, 128],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="3.5" />
        ))}
        <circle cx="745" cy="96" r="5" />
      </g>
      <circle cx="520" cy="232" r="7" className="fill-red" />
      {/* Stage panel and playback bar */}
      <g fill="none" strokeWidth="1.25" className="stroke-line">
        <rect x="24" y="24" width="196" height="320" className="fill-paper" />
        <line x1="40" y1="52" x2="140" y2="52" strokeWidth="3" />
        <line x1="40" y1="70" x2="170" y2="70" className="opacity-50" />
        <line x1="40" y1="84" x2="204" y2="84" />
        <line x1="40" y1="110" x2="196" y2="110" className="opacity-50" />
        <line x1="40" y1="126" x2="180" y2="126" className="opacity-50" />
        <line x1="40" y1="142" x2="188" y2="142" className="opacity-50" />
        <rect x="40" y="166" width="72" height="44" />
        <rect x="124" y="166" width="72" height="44" />
        <rect x="24" y="380" width="752" height="66" className="fill-paper" />
        <circle cx="56" cy="413" r="14" />
      </g>
      <path d="M51 405 L63 413 L51 421 Z" className="fill-ink" />
      <line
        x1="92"
        y1="413"
        x2="756"
        y2="413"
        strokeWidth="1"
        className="stroke-line"
      />
      <path d={TICKS} fill="none" strokeWidth="1" className="stroke-line" />
      <line
        x1="430"
        y1="392"
        x2="430"
        y2="434"
        strokeWidth="2"
        className="stroke-red"
      />
      {route && (
        <g fontSize="11" className="fill-ink font-mono font-semibold">
          <text x="250" y="370">
            {route.from}
          </text>
          <text x="745" y="84" textAnchor="end">
            {route.to}
          </text>
        </g>
      )}
    </svg>
  );
}

function Match({ label }: { label: string }) {
  return (
    <svg className={SVG} viewBox={VIEW_BOX} role="img" aria-label={label}>
      {/* Camera switch */}
      <g fill="none" strokeWidth="1.25" className="stroke-line">
        <rect x="24" y="16" width="232" height="28" />
        <rect x="24" y="16" width="104" height="28" className="fill-tint" />
        <line x1="128" y1="16" x2="128" y2="44" />
      </g>
      {/* The arena: five zones round a central mirror */}
      <g fill="none" strokeWidth="1.25" className="stroke-line">
        <polygon
          className="draw-in"
          points="290,70 420,96 486,200 452,330 300,372 160,320 112,200 170,96"
        />
        <polygon
          points="290,170 352,190 362,250 310,286 248,266 236,206"
          className="fill-tint"
        />
        <line x1="290" y1="70" x2="290" y2="170" />
        <line x1="486" y1="200" x2="362" y2="230" />
        <line x1="300" y1="372" x2="310" y2="286" />
        <line x1="112" y1="200" x2="236" y2="220" />
      </g>
      {/* The sink zone, hatched */}
      <g strokeWidth="1" className="stroke-hatch">
        <line x1="380" y1="300" x2="420" y2="270" />
        <line x1="370" y1="318" x2="430" y2="280" />
        <line x1="372" y1="334" x2="440" y2="290" />
      </g>
      {/* Tributes; the red one is followed */}
      <g strokeWidth="1.5" className="fill-paper stroke-line">
        {[
          [250, 140],
          [300, 250],
          [430, 180],
          [210, 250],
          [340, 320],
        ].map(([cx, cy]) => (
          <circle key={cx} cx={cx} cy={cy} r="9" />
        ))}
      </g>
      <circle cx="320" cy="214" r="9" className="fill-red stroke-red" />
      {/* Announcer feed, sponsor gift and match clock */}
      <g fill="none" strokeWidth="1.25" className="stroke-line">
        <rect x="540" y="62" width="236" height="290" className="fill-paper" />
        <line x1="556" y1="82" x2="700" y2="82" strokeWidth="3" />
        <line x1="556" y1="98" x2="760" y2="98" />
        <line x1="556" y1="124" x2="750" y2="124" className="opacity-50" />
        <line x1="556" y1="140" x2="730" y2="140" className="opacity-50" />
        <line x1="556" y1="172" x2="756" y2="172" className="opacity-50" />
        <line x1="556" y1="188" x2="700" y2="188" className="opacity-50" />
        <line x1="556" y1="220" x2="744" y2="220" className="opacity-50" />
        <line x1="556" y1="236" x2="720" y2="236" className="opacity-50" />
        <rect
          x="540"
          y="372"
          width="236"
          height="74"
          className="fill-paper stroke-red"
        />
        <line
          x1="556"
          y1="394"
          x2="720"
          y2="394"
          strokeWidth="3"
          className="stroke-red"
        />
        <line x1="556" y1="416" x2="680" y2="416" />
        <rect x="24" y="408" width="232" height="38" />
        <line x1="40" y1="428" x2="200" y2="428" />
      </g>
    </svg>
  );
}
