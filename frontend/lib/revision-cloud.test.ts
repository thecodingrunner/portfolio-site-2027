import { describe, expect, it } from "vitest";
import { revisionCloudPath } from "./revision-cloud";

type Arc = { r: number; sweep: number; x: number; y: number };

// Pull every "A r r 0 0 sweep x y" command out of a path string.
function arcs(d: string): Arc[] {
  const pattern = /A(\S+) (\S+) 0 0 (\d) (\S+) (\S+)/g;
  return [...d.matchAll(pattern)].map((m) => ({
    r: Number(m[1]),
    sweep: Number(m[3]),
    x: Number(m[4]),
    y: Number(m[5]),
  }));
}

describe("revisionCloudPath", () => {
  it("starts at the top-left corner and closes the path", () => {
    const d = revisionCloudPath(320, 60);
    expect(d.startsWith("M0 0 ")).toBe(true);
    expect(d.endsWith(" Z")).toBe(true);
  });

  it("puts one scallop roughly every 22 units along each edge", () => {
    // 320 / 22 ≈ 15 across, 60 / 22 ≈ 3 down, so 2 × (15 + 3) arcs.
    expect(arcs(revisionCloudPath(320, 60))).toHaveLength(36);
  });

  it("keeps at least 4 scallops across and 2 down on small boxes", () => {
    expect(arcs(revisionCloudPath(10, 10))).toHaveLength(2 * (4 + 2));
  });

  it("walks clockwise and lands exactly on each corner", () => {
    const a = arcs(revisionCloudPath(320, 60));
    // 15 top, 3 right, 15 bottom, 3 left
    expect(a[14]).toMatchObject({ x: 320, y: 0 });
    expect(a[17]).toMatchObject({ x: 320, y: 60 });
    expect(a[32]).toMatchObject({ x: 0, y: 60 });
    expect(a[35]).toMatchObject({ x: 0, y: 0 });
  });

  it("stays on the rectangle's edges between corners", () => {
    const a = arcs(revisionCloudPath(200, 80));
    for (const { x, y } of a) {
      const onEdge = x === 0 || x === 200 || y === 0 || y === 80;
      expect(onEdge, `(${x}, ${y})`).toBe(true);
    }
  });

  it("bulges every scallop outward (sweep flag 1 on a clockwise walk)", () => {
    for (const { sweep } of arcs(revisionCloudPath(320, 60))) {
      expect(sweep).toBe(1);
    }
  });

  it("uses a radius larger than half of every chord, so the arcs never degenerate", () => {
    const w = 320;
    const h = 60;
    const longestChord = Math.max(w / 15, h / 3);
    for (const { r } of arcs(revisionCloudPath(w, h))) {
      expect(r).toBeGreaterThan(longestChord / 2);
    }
  });

  it.each([
    [0, 60],
    [320, 0],
    [-1, 60],
    [Number.NaN, 60],
    [320, Number.POSITIVE_INFINITY],
  ])("rejects a %s × %s box", (w, h) => {
    expect(() => revisionCloudPath(w, h)).toThrow(RangeError);
  });
});
