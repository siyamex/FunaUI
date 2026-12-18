import { describe, expect, it } from "vitest";
import { MOTION_PRESETS } from "./index";

describe("@funaui/motion", () => {
  it("defines valid motion presets with positive durations and cubic-bezier easings", () => {
    expect(Object.keys(MOTION_PRESETS)).toEqual([
      "smooth",
      "snappy",
      "bouncy",
      "elastic",
      "gentle",
      "dramatic",
    ]);
    for (const preset of Object.values(MOTION_PRESETS)) {
      expect(preset.durationMs).toBeGreaterThan(0);
      expect(preset.easing).toContain("cubic-bezier");
    }
  });
});
