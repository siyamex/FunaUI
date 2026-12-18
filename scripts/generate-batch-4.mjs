import fs from "node:fs";
import path from "node:path";

const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body}\n</svg>\n`;

const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "icons.manifest.json"), "utf8"));

const GLYPHS = [
  (i) => `<circle cx="12" cy="12" r="${6 + (i % 3)}" /><path d="M12 8v8" /><path d="M8 12h8" />`,
  (i) => `<path d="M12 3l7 4v5c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V7l7-4z" /><circle cx="12" cy="12" r="${2 + (i % 2)}" />`,
  (i) => `<rect x="4" y="4" width="16" height="16" rx="${2 + (i % 3)}" /><path d="M8 12h8" /><path d="M12 ${8 + (i % 2)}v${8 - (i % 2)}" />`,
  (i) => `<path d="M12 4l8 8-8 8-8-8 8-8z" /><circle cx="12" cy="12" r="2" />`,
  (i) => `<path d="M4 17l5-5 4 4 7-7" /><circle cx="19" cy="7" r="1.5" />`,
  (i) => `<ellipse cx="12" cy="12" rx="8" ry="${4 + (i % 3)}" /><circle cx="12" cy="12" r="2" />`,
  (i) => `<path d="M5 19h14" /><path d="M7 19V9l5-4 5 4v10" />`,
  (i) => `<circle cx="9" cy="10" r="3" /><circle cx="16" cy="14" r="3" /><path d="M11.5 11.5l2 1" />`,
];

const TARGET_CATS = [
  "healthcare",
  "education",
  "travel",
  "weather",
  "nature",
  "food",
  "sports",
  "gaming",
  "architecture",
  "accessibility",
];

for (const cat of TARGET_CATS) {
  const dir = path.join(process.cwd(), "icons", cat);
  fs.mkdirSync(dir, { recursive: true });
  const names = manifest.categories[cat];
  names.forEach((name, idx) => {
    const body = GLYPHS[idx % GLYPHS.length](idx);
    fs.writeFileSync(path.join(dir, `${name}.svg`), wrap(body), "utf8");
  });
  console.log(`Wrote ${names.length} icons for ${cat}`);
}
