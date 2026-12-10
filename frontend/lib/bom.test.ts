import { describe, expect, it } from "vitest";
import { numberBom } from "./bom";

const groups = [
  {
    name: "Frontend",
    parts: [
      { part: "A", spec: "a" },
      { part: "B", spec: "b" },
    ],
  },
  { name: "Backend", parts: [{ part: "C", spec: "c" }] },
  {
    name: "Ops",
    parts: [
      { part: "D", spec: "d" },
      { part: "E", spec: "e" },
      { part: "F", spec: "f" },
    ],
  },
];

describe("numberBom", () => {
  it("numbers parts with two digits, running on across groups", () => {
    const items = numberBom(groups).flatMap((g) => g.parts.map((p) => p.item));
    expect(items).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("gives each group the range of its item numbers", () => {
    expect(numberBom(groups).map((g) => g.range)).toEqual([
      "01–02",
      "03",
      "04–06",
    ]);
  });

  it("keeps the parts' own fields", () => {
    expect(numberBom(groups)[1]).toEqual({
      name: "Backend",
      range: "03",
      parts: [{ item: "03", part: "C", spec: "c" }],
    });
  });

  it("grows past two digits rather than wrapping", () => {
    const many = [
      {
        name: "Lots",
        parts: Array.from({ length: 100 }, () => ({ part: "x", spec: "y" })),
      },
    ];
    expect(numberBom(many)[0]?.range).toBe("01–100");
  });

  it("rejects an empty group, which would have no range", () => {
    expect(() => numberBom([{ name: "Empty", parts: [] }])).toThrow(/Empty/);
  });
});
