import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(root, "icons.manifest.json"), "utf8"),
);

const entries = [];

// Preserve short aliases used across @funaui/react and docs
const SHORT_ALIASES = {
  sparkle: ["interface", "interface-sparkle"],
  search: ["interface", "interface-search"],
  close: ["interface", "interface-close"],
  check: ["interface", "interface-check"],
  plus: ["interface", "interface-plus"],
  minus: ["interface", "interface-minus"],
  "arrow-right": ["navigation", "navigation-arrow-right"],
  "arrow-left": ["navigation", "navigation-arrow-left"],
  "chevron-down": ["navigation", "navigation-chevron-down"],
  "chevron-right": ["navigation", "navigation-chevron-right"],
  menu: ["interface", "interface-menu"],
  home: ["navigation", "navigation-home"],
  sun: ["weather", "weather-sun"],
  moon: ["weather", "weather-moon"],
  copy: ["interface", "interface-copy"],
  code: ["developer", "developer-code"],
  terminal: ["developer", "developer-terminal"],
  layers: ["navigation", "navigation-layers"],
  palette: ["design", "design-palette"],
  sliders: ["interface", "interface-sliders"],
  bell: ["interface", "interface-bell"],
  mail: ["communication", "communication-mail"],
  lock: ["security", "security-lock"],
  shield: ["security", "security-shield"],
  info: ["interface", "interface-info"],
  alert: ["interface", "interface-warning"],
  play: ["media", "media-play"],
  pause: ["media", "media-pause"],
  volume: ["media", "media-volume-high"],
  download: ["interface", "interface-download"],
  "external-link": ["navigation", "navigation-external-link"],
  zap: ["weather", "weather-lightning"],
};

function extractPaths(svgContent) {
  const paths = [];
  const pathRegex = /<path[^>]*d="([^"]+)"[^>]*\/?>/g;
  let m;
  while ((m = pathRegex.exec(svgContent)) !== null) {
    paths.push(m[1]);
  }
  const rectRegex = /<rect[^>]*x="([^"]+)"[^>]*y="([^"]+)"[^>]*width="([^"]+)"[^>]*height="([^"]+)"[^>]*\/?>/g;
  while ((m = rectRegex.exec(svgContent)) !== null) {
    const [, x, y, w, h] = m;
    paths.push(`M${x} ${y}h${w}v${h}h-${w}z`);
  }
  const circleRegex = /<circle[^>]*cx="([^"]+)"[^>]*cy="([^"]+)"[^>]*r="([^"]+)"[^>]*\/?>/g;
  while ((m = circleRegex.exec(svgContent)) !== null) {
    const cx = Number(m[1]);
    const cy = Number(m[2]);
    const r = Number(m[3]);
    paths.push(`M${cx - r} ${cy}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 -${r * 2} 0`);
  }
  return paths.length > 0 ? paths : ["M4 12h16"];
}

for (const [alias, [cat, fullName]] of Object.entries(SHORT_ALIASES)) {
  const svgPath = path.join(root, "icons", cat, `${fullName}.svg`);
  const svg = fs.readFileSync(svgPath, "utf8");
  entries.push({
    name: alias,
    category: cat,
    keywords: [alias, cat, fullName],
    paths: extractPaths(svg),
  });
}

for (const [cat, names] of Object.entries(manifest.categories)) {
  for (const name of names) {
    const svgPath = path.join(root, "icons", cat, `${name}.svg`);
    const svg = fs.readFileSync(svgPath, "utf8");
    entries.push({
      name,
      category: cat,
      keywords: [cat, ...name.split("-")],
      paths: extractPaths(svg),
    });
  }
}

const out = `export type IconCategory = string;

export interface IconDefinition {
  name: string;
  category: IconCategory;
  keywords: string[];
  paths: string[];
}

export const ICON_REGISTRY: IconDefinition[] = ${JSON.stringify(entries, null, 2)};
`;

fs.writeFileSync(path.join(root, "packages", "icons", "src", "registry.ts"), out, "utf8");
console.log(`Synced ${entries.length} icon definitions into packages/icons/src/registry.ts`);
