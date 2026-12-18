import { describe, expect, it } from "vitest";
import { themes, themeToCssString } from "./index";

describe("@funaui/themes", () => {
  it("exports all 5 art-directed theme presets with light and dark tokens", () => {
    expect(Object.keys(themes)).toEqual([
      "atelier",
      "monochrome",
      "obsidian",
      "bronze",
      "high-contrast",
    ]);
    for (const theme of Object.values(themes)) {
      expect(theme.light.primary).toBeTruthy();
      expect(theme.dark.primary).toBeTruthy();
      expect(theme.light.accent).toBeTruthy();
    }
  });

  it("serializes theme tokens into CSS custom properties", () => {
    const css = themeToCssString(themes.atelier.light, ":root");
    expect(css).toContain(":root {");
    expect(css).toContain("--fu-primary: #141312;");
    expect(css).toContain("--fu-accent: #8c6d46;");
    expect(css).toContain("--fu-radius: 0.375rem;");
  });
});
