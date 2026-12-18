#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const compManifest = JSON.parse(fs.readFileSync(path.join(rootDir, "components.manifest.json"), "utf8"));
const layManifest = JSON.parse(fs.readFileSync(path.join(rootDir, "layouts.manifest.json"), "utf8"));

function toPascal(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

const compImports = [];
const compEntries = [];
for (const c of compManifest.components) {
  const pascal = toPascal(c.name);
  const alias = `Comp_${pascal}`;
  compImports.push(`import { ${pascal} as ${alias} } from "../../../../components/${c.category}/${c.name}";`);
  compEntries.push(`  "${c.name}": ${alias},`);
}

const layImports = [];
const layEntries = [];
for (const l of layManifest.layouts) {
  const pascal = toPascal(l.name);
  const alias = `Lay_${pascal}`;
  layImports.push(`import { ${pascal} as ${alias} } from "../../../../layouts/${l.category}/${l.name}";`);
  layEntries.push(`  "${l.name}": ${alias},`);
}

const content = `import type * as React from "react";

${compImports.join("\n")}

${layImports.join("\n")}

export const MANIFEST_COMPONENT_MAP: Record<
  string,
  React.ComponentType<any>
> = {
${compEntries.join("\n")}
};

export const MANIFEST_LAYOUT_MAP: Record<
  string,
  React.ComponentType<{ variant?: "atelier-ivory" | "obsidian-gold" | "liquid-glass" }>
> = {
${layEntries.join("\n")}
};
`;

fs.writeFileSync(path.join(rootDir, "apps", "docs", "src", "data", "manifestRegistry.ts"), content);
console.log(`Wrote manifestRegistry.ts (${compEntries.length} components, ${layEntries.length} layouts).`);
