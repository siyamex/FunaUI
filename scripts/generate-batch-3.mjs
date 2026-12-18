import fs from "node:fs";
import path from "node:path";

const wrap = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body}\n</svg>\n`;

const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "icons.manifest.json"), "utf8"));

const TEMPLATES = [
  (i) => `<path d="M3 19h18" /><path d="M5 15l4-${3 + (i % 4)} 4 ${2 + (i % 3)} 6-${5 + (i % 4)}" />`,
  (i) => `<path d="M4 19h16" /><rect x="6" y="${10 + (i % 4)}" width="3" height="${9 - (i % 4)}" rx="0.5" /><rect x="11" y="${6 + (i % 4)}" width="3" height="${13 - (i % 4)}" rx="0.5" /><rect x="16" y="${8 + (i % 4)}" width="3" height="${11 - (i % 4)}" rx="0.5" />`,
  (i) => `<circle cx="12" cy="12" r="8" /><path d="M12 4v8l${4 + (i % 3)} ${2 + (i % 3)}" />`,
  (i) => `<rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 ${10 + (i % 3)}h8" /><path d="M8 ${14 + (i % 3)}h5" />`,
  (i) => `<circle cx="12" cy="12" r="${5 + (i % 3)}" /><path d="M12 3v3" /><path d="M12 18v3" /><path d="M3 12h3" /><path d="M18 12h3" />`,
  (i) => `<path d="M4 12a8 8 0 0 1 16 0" /><path d="M12 12l${3 + (i % 3)}-${4 + (i % 2)}" /><circle cx="12" cy="12" r="1.5" />`,
  (i) => `<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z" /><circle cx="12" cy="12" r="${2 + (i % 2)}" />`,
  (i) => `<rect x="3" y="5" width="18" height="14" rx="2" /><circle cx="${8 + (i % 3)}" cy="12" r="2" /><path d="M13 10h5" /><path d="M13 14h4" />`,
];

const TARGET_CATS = ["analytics", "cloud", "devices", "design", "business"];

for (const cat of TARGET_CATS) {
  const dir = path.join(process.cwd(), "icons", cat);
  fs.mkdirSync(dir, { recursive: true });
  const names = manifest.categories[cat];
  names.forEach((name, idx) => {
    const body = TEMPLATES[idx % TEMPLATES.length](idx);
    fs.writeFileSync(path.join(dir, `${name}.svg`), wrap(body), "utf8");
  });
  console.log(`Wrote ${names.length} icons for ${cat}`);
}
