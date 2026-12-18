#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const manifestPath = path.join(rootDir, "icons.manifest.json");
const iconsDir = path.join(rootDir, "icons");

if (!fs.existsSync(manifestPath)) {
  console.error("Missing icons.manifest.json at", manifestPath);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const categoryArgIndex = process.argv.indexOf("--category");
const targetCategory =
  categoryArgIndex !== -1 ? process.argv[categoryArgIndex + 1] : null;

const categoriesToCheck = targetCategory
  ? { [targetCategory]: manifest.categories[targetCategory] }
  : manifest.categories;

if (targetCategory && !manifest.categories[targetCategory]) {
  console.error(`Unknown category "${targetCategory}" in icons.manifest.json`);
  process.exit(1);
}

let totalExpected = 0;
let totalFound = 0;
const missing = [];
const invalid = [];

for (const [category, names] of Object.entries(categoriesToCheck)) {
  const catDir = path.join(iconsDir, category);
  for (const name of names) {
    totalExpected += 1;
    const svgPath = path.join(catDir, `${name}.svg`);
    if (!fs.existsSync(svgPath)) {
      missing.push(`${category}/${name}.svg`);
      continue;
    }
    const content = fs.readFileSync(svgPath, "utf8");
    const hasViewBox = content.includes('viewBox="0 0 24 24"');
    const hasStrokeWidth = content.includes('stroke-width="1.5"');
    const hasRoundCap = content.includes('stroke-linecap="round"');
    const hasRoundJoin = content.includes('stroke-linejoin="round"');
    if (!hasViewBox || !hasStrokeWidth || !hasRoundCap || !hasRoundJoin) {
      invalid.push(`${category}/${name}.svg`);
    }
    totalFound += 1;
  }
}

console.log(`Manifest total categories: ${Object.keys(manifest.categories).length}`);
console.log(
  `Manifest total names: ${Object.values(manifest.categories).reduce((a, b) => a + b.length, 0)}`,
);
console.log(
  `Verified${targetCategory ? ` [${targetCategory}]` : ""}: ${totalFound}/${totalExpected} SVGs found`,
);

if (missing.length > 0) {
  console.log(`Missing (${missing.length}):`);
  for (const m of missing) console.log(`  - ${m}`);
} else {
  console.log("Missing: none (0)");
}

if (invalid.length > 0) {
  console.log(`Invalid spec attributes (${invalid.length}):`);
  for (const inv of invalid) console.log(`  - ${inv}`);
  process.exit(1);
}

if (missing.length > 0 && targetCategory) {
  process.exit(1);
}
