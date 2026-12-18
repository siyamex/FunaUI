#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const iconsManifestPath = path.join(rootDir, "icons.manifest.json");
const componentsManifestPath = path.join(rootDir, "components.manifest.json");
const layoutsManifestPath = path.join(rootDir, "layouts.manifest.json");

const args = process.argv.slice(2);
const categoryArgIndex = args.indexOf("--category");
const targetCategory =
  categoryArgIndex !== -1 ? args[categoryArgIndex + 1] : null;
const strictMode = args.includes("--strict");

function verifyIcons() {
  if (!fs.existsSync(iconsManifestPath)) {
    console.error("Missing icons.manifest.json at", iconsManifestPath);
    process.exit(1);
  }

  const manifest = JSON.parse(fs.readFileSync(iconsManifestPath, "utf8"));
  const iconsDir = path.join(rootDir, "icons");

  if (targetCategory && !manifest.categories[targetCategory]) {
    console.error(`Unknown category "${targetCategory}" in icons.manifest.json`);
    process.exit(1);
  }

  const allNames = Object.values(manifest.categories).flat();
  const seen = new Set();
  const duplicates = [];
  for (const name of allNames) {
    if (seen.has(name)) duplicates.push(name);
    seen.add(name);
  }

  const categoriesToCheck = targetCategory
    ? { [targetCategory]: manifest.categories[targetCategory] }
    : manifest.categories;

  let expected = 0;
  let done = 0;
  const missing = [];
  const invalid = [];

  for (const [category, names] of Object.entries(categoriesToCheck)) {
    const catDir = path.join(iconsDir, category);
    for (const name of names) {
      expected += 1;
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
      done += 1;
    }
  }

  return {
    categoriesCount: Object.keys(manifest.categories).length,
    manifestTotal: allNames.length,
    uniqueCount: seen.size,
    duplicates,
    expected,
    done,
    missing,
    invalid,
  };
}

function verifyCollection(manifestPath, baseDirName, listKey) {
  if (!fs.existsSync(manifestPath)) {
    return null;
  }

  const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
  const items = manifest[listKey] || [];
  const baseDir = path.join(rootDir, baseDirName);

  const seen = new Set();
  const duplicates = [];
  let done = 0;
  const missing = [];

  for (const item of items) {
    if (seen.has(item.name)) duplicates.push(item.name);
    seen.add(item.name);

    const tsxPath = path.join(baseDir, item.category, `${item.name}.tsx`);
    if (fs.existsSync(tsxPath)) {
      done += 1;
    } else {
      missing.push(`${item.category}/${item.name}.tsx`);
    }
  }

  return {
    groupsCount: (manifest.groups || []).length,
    manifestTotal: items.length,
    uniqueCount: seen.size,
    duplicates,
    done,
    missing,
  };
}

const icons = verifyIcons();
console.log("=== FunaUI Manifest Verification ===");
console.log(
  `[Icons] Categories: ${icons.categoriesCount} | Manifest: ${icons.manifestTotal} (unique: ${icons.uniqueCount}, duplicates: ${icons.duplicates.length})`,
);
console.log(
  `[Icons${targetCategory ? `:${targetCategory}` : ""}] Done: ${icons.done} / ${icons.expected} | Missing: ${icons.missing.length}`,
);

if (icons.duplicates.length > 0) {
  console.log(`  Duplicate icon names: ${icons.duplicates.join(", ")}`);
}
if (icons.invalid.length > 0) {
  console.log(`  Invalid SVG spec (${icons.invalid.length}): ${icons.invalid.join(", ")}`);
}
if (targetCategory && icons.missing.length > 0) {
  console.log(`  Missing (${icons.missing.length}):`);
  for (const m of icons.missing) console.log(`    - ${m}`);
}

if (!targetCategory) {
  const components = verifyCollection(componentsManifestPath, "components", "components");
  if (components) {
    console.log(
      `[Components] Groups: ${components.groupsCount} | Manifest: ${components.manifestTotal} (unique: ${components.uniqueCount}, duplicates: ${components.duplicates.length})`,
    );
    console.log(
      `[Components] Done: ${components.done} / ${components.manifestTotal} | Missing: ${components.missing.length}`,
    );
  }

  const layouts = verifyCollection(layoutsManifestPath, "layouts", "layouts");
  if (layouts) {
    console.log(
      `[Layouts] Groups: ${layouts.groupsCount} | Manifest: ${layouts.manifestTotal} (unique: ${layouts.uniqueCount}, duplicates: ${layouts.duplicates.length})`,
    );
    console.log(
      `[Layouts] Done: ${layouts.done} / ${layouts.manifestTotal} | Missing: ${layouts.missing.length}`,
    );
  }

  if (
    strictMode &&
    (icons.missing.length > 0 ||
      (components && components.missing.length > 0) ||
      (layouts && layouts.missing.length > 0))
  ) {
    process.exit(1);
  }
}

if (icons.duplicates.length > 0 || icons.invalid.length > 0) {
  process.exit(1);
}
if (targetCategory && icons.missing.length > 0) {
  process.exit(1);
}
