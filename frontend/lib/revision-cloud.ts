/** Target spacing between scallops, in viewBox units (from the canvas). */
const SCALLOP = 22;
/** Radius as a fraction of the longer chord. Over 0.5 keeps every arc valid. */
const BULGE = 0.62;

const fmt = (n: number) => Number(n.toFixed(2)).toString();

/**
 * SVG path data for a revision cloud: a w × h rectangle traced clockwise
 * from the top-left as a run of outward-bulging arcs. Pair it with
 * viewBox="0 0 w h", preserveAspectRatio="none" and
 * vector-effect="non-scaling-stroke" so it stretches to any box.
 */
export function revisionCloudPath(w: number, h: number): string {
  if (!(Number.isFinite(w) && Number.isFinite(h) && w > 0 && h > 0)) {
    throw new RangeError(
      `revisionCloudPath needs a positive, finite box; got ${w} × ${h}`,
    );
  }

  const nx = Math.max(4, Math.round(w / SCALLOP));
  const ny = Math.max(2, Math.round(h / SCALLOP));
  const sx = w / nx;
  const sy = h / ny;
  const r = fmt(Math.max(sx, sy) * BULGE);

  // Snap each edge's last point to the exact corner so rounding never
  // leaves a gap where two edges meet.
  const edge = (
    n: number,
    point: (i: number) => [number, number],
    corner: [number, number],
  ) =>
    Array.from({ length: n }, (_, k) => {
      const [x, y] = k === n - 1 ? corner : point(k + 1);
      return `A${r} ${r} 0 0 1 ${fmt(x)} ${fmt(y)}`;
    });

  return [
    "M0 0",
    ...edge(nx, (i) => [i * sx, 0], [w, 0]),
    ...edge(ny, (i) => [w, i * sy], [w, h]),
    ...edge(nx, (i) => [w - i * sx, h], [0, h]),
    ...edge(ny, (i) => [0, h - i * sy], [0, 0]),
    "Z",
  ].join(" ");
}
