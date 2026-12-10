import { describe, expect, it } from "vitest";
import { fontUrlFromCss } from "./og-fonts";

describe("fontUrlFromCss", () => {
  it("finds the TrueType file in a css2 response", () => {
    const css = `@font-face {
  font-family: 'IBM Plex Sans JP';
  font-weight: 600;
  src: url(https://fonts.gstatic.com/l/font?kit=abc&skey=1&v=v5) format('truetype');
}`;
    expect(fontUrlFromCss(css)).toBe(
      "https://fonts.gstatic.com/l/font?kit=abc&skey=1&v=v5",
    );
  });

  it("accepts OpenType too", () => {
    expect(
      fontUrlFromCss(`src: url(https://x.test/f.otf) format("opentype");`),
    ).toBe("https://x.test/f.otf");
  });

  it("ignores woff2, which Satori can't read", () => {
    expect(
      fontUrlFromCss(`src: url(https://x.test/f.woff2) format('woff2');`),
    ).toBeNull();
  });

  it("finds woff2 when asked for it", () => {
    expect(
      fontUrlFromCss(`src: url(https://x.test/f.woff2) format('woff2');`, [
        "woff2",
      ]),
    ).toBe("https://x.test/f.woff2");
  });
});
