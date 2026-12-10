export type BomPart = { part: string; spec: string };
export type BomGroup = { name: string; parts: readonly BomPart[] };
export type NumberedBomGroup = {
  name: string;
  /** "01–04", or just "05" for a one-part group */
  range: string;
  parts: (BomPart & { item: string })[];
};

/**
 * Item numbers are derived, never written by hand: they run on from one
 * group to the next, so reordering the content renumbers everything.
 */
export function numberBom(groups: readonly BomGroup[]): NumberedBomGroup[] {
  let n = 0;
  return groups.map(({ name, parts }) => {
    if (parts.length === 0) {
      throw new Error(`BOM group "${name}" has no parts`);
    }
    const numbered = parts.map((p) => ({
      item: String(++n).padStart(2, "0"),
      ...p,
    }));
    const first = numbered[0]!.item;
    const last = numbered.at(-1)!.item;
    return {
      name,
      range: first === last ? first : `${first}–${last}`,
      parts: numbered,
    };
  });
}
