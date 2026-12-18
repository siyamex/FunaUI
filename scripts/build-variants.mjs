import fs from "node:fs";
import path from "node:path";

const iconsRoot = path.join(process.cwd(), "icons");
const categories = fs
  .readdirSync(iconsRoot, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => d.name);

let solidCount = 0;
let duotoneCount = 0;

for (const cat of categories) {
  const dir = path.join(iconsRoot, cat);
  const solidDir = path.join(dir, "solid");
  const duoDir = path.join(dir, "duotone");
  fs.mkdirSync(solidDir, { recursive: true });
  fs.mkdirSync(duoDir, { recursive: true });

  const files = fs.readdirSync(dir).filter((f) => f.endsWith(".svg"));
  for (const file of files) {
    const raw = fs.readFileSync(path.join(dir, file), "utf8");
    const inner = raw.replace(/<svg[^>]*>/, "").replace(/<\/svg>/, "").trim();

    const duoInner = inner.replace(
      /<(rect|circle|path)([^>]*)\/>/g,
      (_m, tag, attrs) => {
        const hasClose =
          attrs.includes("z") ||
          attrs.includes("Z") ||
          tag === "rect" ||
          tag === "circle";
        return hasClose
          ? `<${tag}${attrs} fill="#C9A96E" fill-opacity="0.35" stroke="#1A1A1A" />`
          : `<${tag}${attrs} stroke="#1A1A1A" />`;
      },
    );
    const duoSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${duoInner}\n</svg>\n`;
    fs.writeFileSync(path.join(duoDir, file), duoSvg);
    duotoneCount += 1;

    const solidInner = inner.replace(
      /<(rect|circle|path)([^>]*)\/>/g,
      (_m, tag, attrs) => {
        const hasClose =
          attrs.includes("z") ||
          attrs.includes("Z") ||
          tag === "rect" ||
          tag === "circle";
        return hasClose
          ? `<${tag}${attrs} fill="currentColor" stroke="currentColor" />`
          : `<${tag}${attrs} stroke="currentColor" />`;
      },
    );
    const solidSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">\n  ${solidInner}\n</svg>\n`;
    fs.writeFileSync(path.join(solidDir, file), solidSvg);
    solidCount += 1;
  }
}

console.log(`Generated solid: ${solidCount}, duotone: ${duotoneCount}`);
