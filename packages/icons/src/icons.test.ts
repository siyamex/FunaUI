import { describe, expect, it } from "vitest";
import { getIconSvgString, ICON_REGISTRY, validateIconRegistry } from "./index";

describe("@funaui/icons", () => {
  it("passes automated SVG quality validation for all registered icons", () => {
    const result = validateIconRegistry(ICON_REGISTRY);
    expect(result.errors).toEqual([]);
    expect(result.valid).toBe(true);
    expect(ICON_REGISTRY.length).toBeGreaterThanOrEqual(30);
  });

  it("generates valid SVG markup strings", () => {
    const svg = getIconSvgString("sparkle", { size: 24, variant: "outline" });
    expect(svg).toContain('viewBox="0 0 24 24"');
    expect(svg).toContain("<path d=");
    expect(getIconSvgString("nonexistent-icon")).toBeNull();
  });
});
