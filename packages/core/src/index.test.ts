import { describe, expect, it } from "vitest";
import { clamp, cn, createId } from "./index";

describe("@funaui/core", () => {
  it("combines class names and filters falsy values", () => {
    expect(cn("a", false && "b", undefined, { c: true, d: false }, ["e"])).toBe("a c e");
  });

  it("clamps numbers within bounds", () => {
    expect(clamp(10, 0, 5)).toBe(5);
    expect(clamp(-3, 0, 5)).toBe(0);
    expect(clamp(3, 0, 5)).toBe(3);
  });

  it("generates unique IDs", () => {
    const a = createId("test");
    const b = createId("test");
    expect(a).not.toBe(b);
    expect(a.startsWith("test-")).toBe(true);
  });
});
