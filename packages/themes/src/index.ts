export type ThemeName =
  | "atelier"
  | "monochrome"
  | "obsidian"
  | "bronze"
  | "high-contrast";

export interface ThemeTokens {
  primary: string;
  primaryHover: string;
  primaryForeground: string;
  accent: string;
  background: string;
  surface: string;
  foreground: string;
  border: string;
  radius: string;
}

export interface FunaTheme {
  name: ThemeName;
  label: string;
  description: string;
  light: ThemeTokens;
  dark: ThemeTokens;
}

export const themes: Record<ThemeName, FunaTheme> = {
  atelier: {
    name: "atelier",
    label: "Atelier Ivory",
    description: "Warm alabaster paper, deep obsidian ink, and restrained champagne bronze.",
    light: {
      primary: "#141312",
      primaryHover: "#2b2926",
      primaryForeground: "#f6f4ef",
      accent: "#8c6d46",
      background: "#f6f4ef",
      surface: "#ffffff",
      foreground: "#141312",
      border: "#dcd6ca",
      radius: "0.375rem",
    },
    dark: {
      primary: "#e8e3d9",
      primaryHover: "#ffffff",
      primaryForeground: "#0c0c0b",
      accent: "#c5a47e",
      background: "#0c0c0b",
      surface: "#191816",
      foreground: "#f2efe9",
      border: "#272521",
      radius: "0.375rem",
    },
  },
  monochrome: {
    name: "monochrome",
    label: "Swiss Monochrome",
    description: "Architectural paper and carbon black with sharp 2px geometry.",
    light: {
      primary: "#111111",
      primaryHover: "#2a2a2a",
      primaryForeground: "#ffffff",
      accent: "#525252",
      background: "#fafafa",
      surface: "#ffffff",
      foreground: "#111111",
      border: "#e0e0e0",
      radius: "0.125rem",
    },
    dark: {
      primary: "#f5f5f5",
      primaryHover: "#ffffff",
      primaryForeground: "#0a0a0a",
      accent: "#a3a3a3",
      background: "#0a0a0a",
      surface: "#141414",
      foreground: "#f5f5f5",
      border: "#262626",
      radius: "0.125rem",
    },
  },
  obsidian: {
    name: "obsidian",
    label: "Nocturne Pewter",
    description: "Cool slate limestone and brushed pewter for editorial dashboards.",
    light: {
      primary: "#1e242b",
      primaryHover: "#303944",
      primaryForeground: "#f7f8fa",
      accent: "#5c6b7a",
      background: "#f2f4f7",
      surface: "#ffffff",
      foreground: "#181d23",
      border: "#d8dee6",
      radius: "0.375rem",
    },
    dark: {
      primary: "#dce2ea",
      primaryHover: "#ffffff",
      primaryForeground: "#0e1116",
      accent: "#8fa1b3",
      background: "#0b0d11",
      surface: "#13171e",
      foreground: "#e8edf3",
      border: "#232933",
      radius: "0.375rem",
    },
  },
  bronze: {
    name: "bronze",
    label: "Burnished Bronze",
    description: "Rich espresso surfaces paired with warm cognac and travertine.",
    light: {
      primary: "#735735",
      primaryHover: "#5b4428",
      primaryForeground: "#faf7f2",
      accent: "#9a7448",
      background: "#f8f4ed",
      surface: "#fffdf9",
      foreground: "#1f1812",
      border: "#e3d9ca",
      radius: "0.5rem",
    },
    dark: {
      primary: "#c5a47e",
      primaryHover: "#d8bc9a",
      primaryForeground: "#14100c",
      accent: "#c5a47e",
      background: "#120f0c",
      surface: "#1c1712",
      foreground: "#f5efe6",
      border: "#322a21",
      radius: "0.5rem",
    },
  },
  "high-contrast": {
    name: "high-contrast",
    label: "Editorial High Contrast",
    description: "Maximum WCAG AAA legibility with crisp ink borders.",
    light: {
      primary: "#000000",
      primaryHover: "#1a1a1a",
      primaryForeground: "#ffffff",
      accent: "#000000",
      background: "#ffffff",
      surface: "#ffffff",
      foreground: "#000000",
      border: "#000000",
      radius: "0.125rem",
    },
    dark: {
      primary: "#ffffff",
      primaryHover: "#e5e5e5",
      primaryForeground: "#000000",
      accent: "#ffffff",
      background: "#000000",
      surface: "#0d0d0d",
      foreground: "#ffffff",
      border: "#ffffff",
      radius: "0.125rem",
    },
  },
};

const TOKEN_VAR_MAP: Record<keyof ThemeTokens, string> = {
  primary: "--fu-primary",
  primaryHover: "--fu-primary-hover",
  primaryForeground: "--fu-primary-foreground",
  accent: "--fu-accent",
  background: "--fu-background",
  surface: "--fu-surface",
  foreground: "--fu-foreground",
  border: "--fu-border",
  radius: "--fu-radius",
};

/**
 * Generates CSS custom property declarations for a theme.
 */
export function themeToCssString(tokens: ThemeTokens, selector = ":root"): string {
  const lines = (Object.keys(TOKEN_VAR_MAP) as Array<keyof ThemeTokens>).map(
    (key) => `  ${TOKEN_VAR_MAP[key]}: ${tokens[key]};`,
  );
  return `${selector} {\n${lines.join("\n")}\n}`;
}

/**
 * Applies a partial or full set of ThemeTokens to a DOM element (defaults to document.documentElement).
 */
export function applyThemeTokens(
  tokens: Partial<ThemeTokens>,
  target?: HTMLElement | null,
): void {
  const el = target ?? (typeof document !== "undefined" ? document.documentElement : null);
  if (!el) return;

  for (const [key, value] of Object.entries(tokens)) {
    const cssVar = TOKEN_VAR_MAP[key as keyof ThemeTokens];
    if (cssVar && value) {
      el.style.setProperty(cssVar, value);
    }
  }
}
