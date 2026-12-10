import { describe, expect, it } from "vitest";
import { clientIp } from "./client-ip";

describe("clientIp", () => {
  it("takes the address our proxy added: the last one, with one hop", () => {
    expect(clientIp("203.0.113.9", 1)).toBe("203.0.113.9");
    // A client can send its own X-Forwarded-For; the proxy appends after it
    expect(clientIp("1.2.3.4, 203.0.113.9", 1)).toBe("203.0.113.9");
  });

  it("counts back past each trusted proxy", () => {
    expect(clientIp("1.2.3.4, 203.0.113.9, 10.0.0.2", 2)).toBe("203.0.113.9");
  });

  it("uses the first address when there are fewer than the trusted hops", () => {
    expect(clientIp("203.0.113.9", 2)).toBe("203.0.113.9");
  });

  it("trims spaces and ignores empty entries", () => {
    expect(clientIp(" 1.2.3.4 ,  203.0.113.9 , ", 1)).toBe("203.0.113.9");
  });

  it("returns null without a header", () => {
    expect(clientIp(null, 1)).toBeNull();
    expect(clientIp("  ", 1)).toBeNull();
  });
});
