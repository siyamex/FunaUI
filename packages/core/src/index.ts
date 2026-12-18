export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, boolean | null | undefined>;

/**
 * Combines class names cleanly, filtering out falsy values.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];

  for (const input of inputs) {
    if (!input) continue;
    if (typeof input === "string" || typeof input === "number") {
      classes.push(String(input));
    } else if (Array.isArray(input)) {
      const inner = cn(...input);
      if (inner) classes.push(inner);
    } else if (typeof input === "object") {
      for (const [key, value] of Object.entries(input)) {
        if (value) classes.push(key);
      }
    }
  }

  return classes.join(" ");
}

/**
 * Checks whether the user prefers reduced motion in a browser environment.
 * Safe to call during SSR (returns false).
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") {
    return false;
  }
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/**
 * Clamps a numeric value between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Generates a stable, unique ID suffix for accessible ARIA relationships.
 */
let idCounter = 0;
export function createId(prefix = "fu"): string {
  idCounter += 1;
  return `${prefix}-${idCounter}`;
}

export const FUNAUI_TOKENS = {
  primary: "--fu-primary",
  background: "--fu-background",
  foreground: "--fu-foreground",
  surface: "--fu-surface",
  border: "--fu-border",
  radius: "--fu-radius",
  ring: "--fu-ring",
} as const;
