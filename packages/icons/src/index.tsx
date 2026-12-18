import React from "react";
import { ICON_REGISTRY, type IconDefinition } from "./registry";

export type { IconCategory, IconDefinition } from "./registry";
export { ICON_REGISTRY } from "./registry";

export interface IconProps extends React.SVGProps<SVGSVGElement> {
  /** Registered icon name from ICON_REGISTRY */
  name?: string;
  /** Icon size in pixels or CSS unit (default: 20) */
  size?: number | string;
  /** Stroke weight preset or numeric strokeWidth */
  weight?: "thin" | "regular" | "bold";
  /** Explicit stroke width override (default: 1.65) */
  strokeWidth?: number;
  /** Optional accessible label. When omitted, icon is aria-hidden="true". */
  label?: string;
  /** Visual style variant */
  variant?: "outline" | "filled";
}

const WEIGHT_MAP = {
  thin: 1.25,
  regular: 1.65,
  bold: 2.1,
} as const;

const ICON_MAP = new Map<string, IconDefinition>(
  ICON_REGISTRY.map((icon) => [icon.name, icon]),
);

/**
 * Renders an original FunaUI 24x24 SVG icon by name or custom children.
 */
export const Icon = React.forwardRef<SVGSVGElement, IconProps>(function Icon(
  {
    name,
    size = 20,
    weight = "regular",
    strokeWidth,
    label,
    variant = "outline",
    className,
    children,
    ...props
  },
  ref,
) {
  const def = name ? ICON_MAP.get(name) : undefined;
  const isFilled = variant === "filled";
  const resolvedStroke = strokeWidth ?? WEIGHT_MAP[weight];

  return (
    <svg
      ref={ref}
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={isFilled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth={resolvedStroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      {...props}
    >
      {label ? <title>{label}</title> : null}
      {def
        ? def.paths.map((d, idx) => (
            <path key={idx} d={d} fill={isFilled ? "currentColor" : "none"} />
          ))
        : children}
    </svg>
  );
});

export interface IconValidationResult {
  valid: boolean;
  errors: string[];
}

/**
 * Automated SVG quality validator for FunaUI icon contributions.
 */
export function validateIconRegistry(
  registry: IconDefinition[] = ICON_REGISTRY,
): IconValidationResult {
  const errors: string[] = [];
  const seen = new Set<string>();

  for (const icon of registry) {
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(icon.name)) {
      errors.push(`Invalid kebab-case icon name: "${icon.name}"`);
    }
    if (seen.has(icon.name)) {
      errors.push(`Duplicate icon name: "${icon.name}"`);
    }
    seen.add(icon.name);

    if (icon.paths.length === 0) {
      errors.push(`Icon "${icon.name}" has no SVG paths`);
    }
    for (const d of icon.paths) {
      if (!/^[Mm]/.test(d.trim())) {
        errors.push(`Icon "${icon.name}" path must start with M/m command: "${d}"`);
      }
    }
    if (icon.keywords.length === 0) {
      errors.push(`Icon "${icon.name}" must include at least one search keyword`);
    }
  }

  return { valid: errors.length === 0, errors };
}

/**
 * Returns raw SVG markup string for copy/download workflows.
 */
export function getIconSvgString(
  name: string,
  options: { size?: number; strokeWidth?: number; variant?: "outline" | "filled" } = {},
): string | null {
  const def = ICON_MAP.get(name);
  if (!def) return null;
  const size = options.size ?? 24;
  const strokeWidth = options.strokeWidth ?? 1.85;
  const fill = options.variant === "filled" ? "currentColor" : "none";
  const pathTags = def.paths
    .map((d) => `  <path d="${d}" />`)
    .join("\n");
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="${fill}" stroke="currentColor" stroke-width="${strokeWidth}" stroke-linecap="round" stroke-linejoin="round">\n${pathTags}\n</svg>`;
}
