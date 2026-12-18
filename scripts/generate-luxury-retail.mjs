#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const baseDir = path.join(rootDir, "icons", "luxury-retail");
const solidDir = path.join(baseDir, "solid");
const duotoneDir = path.join(baseDir, "duotone");

for (const dir of [baseDir, solidDir, duotoneDir]) {
  fs.mkdirSync(dir, { recursive: true });
}

const icons = [
  {
    name: "luxury-retail-flagship",
    outline: [
      '<path d="M3 8.5L12 3.5l9 5H3z" />',
      '<path d="M4.5 8.5V20" />',
      '<path d="M19.5 8.5V20" />',
      '<path d="M7.5 11.5v5.5" />',
      '<path d="M16.5 11.5v5.5" />',
      '<path d="M9.5 20v-5a2.5 2.5 0 0 1 5 0v5" />',
      '<path d="M3 20h18" />',
    ],
    solid: [
      '<path d="M3 8.5L12 3.5l9 5H3z" fill="currentColor" stroke="currentColor" />',
      '<path d="M4.5 8.5V20" stroke="currentColor" />',
      '<path d="M19.5 8.5V20" stroke="currentColor" />',
      '<path d="M7.5 11.5v5.5" stroke="currentColor" />',
      '<path d="M16.5 11.5v5.5" stroke="currentColor" />',
      '<path d="M9.5 20v-5a2.5 2.5 0 0 1 5 0v5H9.5z" fill="currentColor" stroke="currentColor" />',
      '<path d="M3 20h18" stroke="currentColor" />',
    ],
    duotone: [
      '<path d="M3 8.5L12 3.5l9 5H3z" fill="#C9A96E" fill-opacity="0.35" stroke="#1A1A1A" />',
      '<path d="M4.5 8.5V20" stroke="#1A1A1A" />',
      '<path d="M19.5 8.5V20" stroke="#1A1A1A" />',
      '<path d="M7.5 11.5v5.5" stroke="#1A1A1A" />',
      '<path d="M16.5 11.5v5.5" stroke="#1A1A1A" />',
      '<path d="M9.5 20v-5a2.5 2.5 0 0 1 5 0v5" fill="#C9A96E" fill-opacity="0.45" stroke="#1A1A1A" />',
      '<path d="M3 20h18" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-showroom",
    outline: [
      '<path d="M9 3.5h6l-1 2.5h-4L9 3.5z" />',
      '<path d="M7.5 8l-2 3.5" />',
      '<path d="M16.5 8l2 3.5" />',
      '<path d="M12 8.5l2 2-2 2-2-2 2-2z" />',
      '<rect x="7.5" y="15" width="9" height="5.5" rx="0.8" />',
      '<path d="M5.5 20.5h13" />',
    ],
    solid: [
      '<path d="M9 3.5h6l-1 2.5h-4L9 3.5z" fill="currentColor" stroke="currentColor" />',
      '<path d="M7.5 8l-2 3.5" stroke="currentColor" />',
      '<path d="M16.5 8l2 3.5" stroke="currentColor" />',
      '<path d="M12 8.5l2 2-2 2-2-2 2-2z" fill="currentColor" stroke="currentColor" />',
      '<rect x="7.5" y="15" width="9" height="5.5" rx="0.8" fill="currentColor" stroke="currentColor" />',
      '<path d="M5.5 20.5h13" stroke="currentColor" />',
    ],
    duotone: [
      '<path d="M9 3.5h6l-1 2.5h-4L9 3.5z" fill="#C9A96E" fill-opacity="0.4" stroke="#1A1A1A" />',
      '<path d="M7.5 8l-2 3.5" stroke="#C9A96E" />',
      '<path d="M16.5 8l2 3.5" stroke="#C9A96E" />',
      '<path d="M12 8.5l2 2-2 2-2-2 2-2z" fill="#C9A96E" fill-opacity="0.65" stroke="#1A1A1A" />',
      '<rect x="7.5" y="15" width="9" height="5.5" rx="0.8" fill="#C9A96E" fill-opacity="0.28" stroke="#1A1A1A" />',
      '<path d="M5.5 20.5h13" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-garment-bag",
    outline: [
      '<path d="M10.5 4.5a1.5 1.5 0 0 1 3 0c0 .9-1.5 1.3-1.5 2.5" />',
      '<path d="M6 10l6-3 6 3v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10z" />',
      '<path d="M12 7v14" />',
      '<path d="M9.5 12h2.5" />',
    ],
    solid: [
      '<path d="M10.5 4.5a1.5 1.5 0 0 1 3 0c0 .9-1.5 1.3-1.5 2.5" stroke="currentColor" />',
      '<path d="M6 10l6-3 6 3v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10z" fill="currentColor" stroke="currentColor" />',
      '<path d="M12 7v14" stroke="#FFFFFF" />',
      '<path d="M9.5 12h2.5" stroke="#FFFFFF" />',
    ],
    duotone: [
      '<path d="M10.5 4.5a1.5 1.5 0 0 1 3 0c0 .9-1.5 1.3-1.5 2.5" stroke="#1A1A1A" />',
      '<path d="M6 10l6-3 6 3v10a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V10z" fill="#C9A96E" fill-opacity="0.32" stroke="#1A1A1A" />',
      '<path d="M12 7v14" stroke="#1A1A1A" />',
      '<path d="M9.5 12h2.5" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-ribbon-box",
    outline: [
      '<path d="M12 7.5C9.8 7.5 8 5.9 8 4.6a1.4 1.4 0 0 1 2.6-.7L12 6.2l1.4-2.3A1.4 1.4 0 0 1 16 4.6c0 1.3-1.8 2.9-4 2.9z" />',
      '<rect x="3.5" y="7.5" width="17" height="3.2" rx="0.6" />',
      '<path d="M4.8 10.7h14.4v9.3a1 1 0 0 1-1 1H5.8a1 1 0 0 1-1-1v-9.3z" />',
      '<path d="M12 7.5V21" />',
    ],
    solid: [
      '<path d="M12 7.5C9.8 7.5 8 5.9 8 4.6a1.4 1.4 0 0 1 2.6-.7L12 6.2l1.4-2.3A1.4 1.4 0 0 1 16 4.6c0 1.3-1.8 2.9-4 2.9z" fill="currentColor" stroke="currentColor" />',
      '<rect x="3.5" y="7.5" width="17" height="3.2" rx="0.6" fill="currentColor" stroke="currentColor" />',
      '<path d="M4.8 10.7h14.4v9.3a1 1 0 0 1-1 1H5.8a1 1 0 0 1-1-1v-9.3z" fill="currentColor" stroke="currentColor" />',
      '<path d="M12 7.5V21" stroke="#FFFFFF" />',
    ],
    duotone: [
      '<path d="M12 7.5C9.8 7.5 8 5.9 8 4.6a1.4 1.4 0 0 1 2.6-.7L12 6.2l1.4-2.3A1.4 1.4 0 0 1 16 4.6c0 1.3-1.8 2.9-4 2.9z" fill="#C9A96E" fill-opacity="0.55" stroke="#1A1A1A" />',
      '<rect x="3.5" y="7.5" width="17" height="3.2" rx="0.6" fill="#C9A96E" fill-opacity="0.35" stroke="#1A1A1A" />',
      '<path d="M4.8 10.7h14.4v9.3a1 1 0 0 1-1 1H5.8a1 1 0 0 1-1-1v-9.3z" fill="#C9A96E" fill-opacity="0.22" stroke="#1A1A1A" />',
      '<path d="M12 7.5V21" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-vip-lounge",
    outline: [
      '<path d="M5.5 13V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v4" />',
      '<path d="M3.8 13h10.4v4.2a1.3 1.3 0 0 1-1.3 1.3H5.1a1.3 1.3 0 0 1-1.3-1.3V13z" />',
      '<path d="M5.5 18.5v2.2" />',
      '<path d="M12.5 18.5v2.2" />',
      '<path d="M15.5 14h5" />',
      '<path d="M18 14v6.7" />',
      '<path d="M16.2 20.7h3.6" />',
      '<path d="M18 7.5l1.1 1.8L18 11l-1.1-1.7L18 7.5z" />',
    ],
    solid: [
      '<path d="M5.5 13V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v4" fill="currentColor" stroke="currentColor" />',
      '<path d="M3.8 13h10.4v4.2a1.3 1.3 0 0 1-1.3 1.3H5.1a1.3 1.3 0 0 1-1.3-1.3V13z" fill="currentColor" stroke="currentColor" />',
      '<path d="M5.5 18.5v2.2" stroke="currentColor" />',
      '<path d="M12.5 18.5v2.2" stroke="currentColor" />',
      '<path d="M15.5 14h5" stroke="currentColor" />',
      '<path d="M18 14v6.7" stroke="currentColor" />',
      '<path d="M16.2 20.7h3.6" stroke="currentColor" />',
      '<path d="M18 7.5l1.1 1.8L18 11l-1.1-1.7L18 7.5z" fill="currentColor" stroke="currentColor" />',
    ],
    duotone: [
      '<path d="M5.5 13V9a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v4" fill="#C9A96E" fill-opacity="0.3" stroke="#1A1A1A" />',
      '<path d="M3.8 13h10.4v4.2a1.3 1.3 0 0 1-1.3 1.3H5.1a1.3 1.3 0 0 1-1.3-1.3V13z" fill="#C9A96E" fill-opacity="0.45" stroke="#1A1A1A" />',
      '<path d="M5.5 18.5v2.2" stroke="#1A1A1A" />',
      '<path d="M12.5 18.5v2.2" stroke="#1A1A1A" />',
      '<path d="M15.5 14h5" stroke="#1A1A1A" />',
      '<path d="M18 14v6.7" stroke="#1A1A1A" />',
      '<path d="M16.2 20.7h3.6" stroke="#1A1A1A" />',
      '<path d="M18 7.5l1.1 1.8L18 11l-1.1-1.7L18 7.5z" fill="#C9A96E" fill-opacity="0.7" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-personal-shopper",
    outline: [
      '<circle cx="9" cy="6.5" r="2.5" />',
      '<path d="M4 19.5c0-2.8 2.2-4.8 5-4.8s5 2 5 4.8" />',
      '<path d="M15.2 11.5h4.8l-.6 8h-3.6l-.6-8z" />',
      '<path d="M16.3 11.5a1.3 1.3 0 0 1 2.6 0" />',
    ],
    solid: [
      '<circle cx="9" cy="6.5" r="2.5" fill="currentColor" stroke="currentColor" />',
      '<path d="M4 19.5c0-2.8 2.2-4.8 5-4.8s5 2 5 4.8H4z" fill="currentColor" stroke="currentColor" />',
      '<path d="M15.2 11.5h4.8l-.6 8h-3.6l-.6-8z" fill="currentColor" stroke="currentColor" />',
      '<path d="M16.3 11.5a1.3 1.3 0 0 1 2.6 0" stroke="currentColor" />',
    ],
    duotone: [
      '<circle cx="9" cy="6.5" r="2.5" fill="#C9A96E" fill-opacity="0.4" stroke="#1A1A1A" />',
      '<path d="M4 19.5c0-2.8 2.2-4.8 5-4.8s5 2 5 4.8" fill="#C9A96E" fill-opacity="0.28" stroke="#1A1A1A" />',
      '<path d="M15.2 11.5h4.8l-.6 8h-3.6l-.6-8z" fill="#C9A96E" fill-opacity="0.55" stroke="#1A1A1A" />',
      '<path d="M16.3 11.5a1.3 1.3 0 0 1 2.6 0" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-lookbook",
    outline: [
      '<path d="M3.5 5.5h6.5a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 0-1.5-1.5h-7V5.5z" />',
      '<path d="M20.5 5.5H14a2 2 0 0 0-2 2v12.5a1.5 1.5 0 0 1 1.5-1.5h7V5.5z" />',
      '<rect x="5.5" y="8.5" width="4" height="5" rx="0.5" />',
      '<path d="M14.5 9h3.5" />',
      '<path d="M14.5 12h3.5" />',
      '<path d="M14.5 15h2.2" />',
    ],
    solid: [
      '<path d="M3.5 5.5h6.5a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 0-1.5-1.5h-7V5.5z" fill="currentColor" stroke="currentColor" />',
      '<path d="M20.5 5.5H14a2 2 0 0 0-2 2v12.5a1.5 1.5 0 0 1 1.5-1.5h7V5.5z" fill="currentColor" stroke="currentColor" />',
      '<rect x="5.5" y="8.5" width="4" height="5" rx="0.5" fill="#FFFFFF" stroke="#FFFFFF" />',
      '<path d="M14.5 9h3.5" stroke="#FFFFFF" />',
      '<path d="M14.5 12h3.5" stroke="#FFFFFF" />',
      '<path d="M14.5 15h2.2" stroke="#FFFFFF" />',
    ],
    duotone: [
      '<path d="M3.5 5.5h6.5a2 2 0 0 1 2 2v12.5a1.5 1.5 0 0 0-1.5-1.5h-7V5.5z" fill="#C9A96E" fill-opacity="0.25" stroke="#1A1A1A" />',
      '<path d="M20.5 5.5H14a2 2 0 0 0-2 2v12.5a1.5 1.5 0 0 1 1.5-1.5h7V5.5z" fill="#C9A96E" fill-opacity="0.25" stroke="#1A1A1A" />',
      '<rect x="5.5" y="8.5" width="4" height="5" rx="0.5" fill="#C9A96E" fill-opacity="0.55" stroke="#1A1A1A" />',
      '<path d="M14.5 9h3.5" stroke="#1A1A1A" />',
      '<path d="M14.5 12h3.5" stroke="#1A1A1A" />',
      '<path d="M14.5 15h2.2" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-mannequin",
    outline: [
      '<path d="M10.5 3.5h3" />',
      '<path d="M12 3.5v2" />',
      '<path d="M7.5 8c0-1.4 2-2.5 4.5-2.5s4.5 1.1 4.5 2.5l-1.7 4.2 1.2 3.3H8l1.2-3.3L7.5 8z" />',
      '<path d="M12 15.5V21" />',
      '<path d="M8.5 21h7" />',
    ],
    solid: [
      '<path d="M10.5 3.5h3" stroke="currentColor" />',
      '<path d="M12 3.5v2" stroke="currentColor" />',
      '<path d="M7.5 8c0-1.4 2-2.5 4.5-2.5s4.5 1.1 4.5 2.5l-1.7 4.2 1.2 3.3H8l1.2-3.3L7.5 8z" fill="currentColor" stroke="currentColor" />',
      '<path d="M12 15.5V21" stroke="currentColor" />',
      '<path d="M8.5 21h7" stroke="currentColor" />',
    ],
    duotone: [
      '<path d="M10.5 3.5h3" stroke="#1A1A1A" />',
      '<path d="M12 3.5v2" stroke="#1A1A1A" />',
      '<path d="M7.5 8c0-1.4 2-2.5 4.5-2.5s4.5 1.1 4.5 2.5l-1.7 4.2 1.2 3.3H8l1.2-3.3L7.5 8z" fill="#C9A96E" fill-opacity="0.4" stroke="#1A1A1A" />',
      '<path d="M12 15.5V21" stroke="#1A1A1A" />',
      '<path d="M8.5 21h7" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-velvet-hanger",
    outline: [
      '<path d="M12 7V5.5a1.8 1.8 0 1 1 3 1.3" />',
      '<path d="M12 7L3.8 13.2a1.1 1.1 0 0 0 .7 2h15a1.1 1.1 0 0 0 .7-2L12 7z" />',
      '<path d="M7 15.2v3.3h10v-3.3" />',
    ],
    solid: [
      '<path d="M12 7V5.5a1.8 1.8 0 1 1 3 1.3" stroke="currentColor" />',
      '<path d="M12 7L3.8 13.2a1.1 1.1 0 0 0 .7 2h15a1.1 1.1 0 0 0 .7-2L12 7z" fill="currentColor" stroke="currentColor" />',
      '<path d="M7 15.2v3.3h10v-3.3" stroke="currentColor" />',
    ],
    duotone: [
      '<path d="M12 7V5.5a1.8 1.8 0 1 1 3 1.3" stroke="#1A1A1A" />',
      '<path d="M12 7L3.8 13.2a1.1 1.1 0 0 0 .7 2h15a1.1 1.1 0 0 0 .7-2L12 7z" fill="#C9A96E" fill-opacity="0.38" stroke="#1A1A1A" />',
      '<path d="M7 15.2v3.3h10v-3.3" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-receipt-folio",
    outline: [
      '<rect x="4" y="4" width="13.5" height="16" rx="1.5" />',
      '<path d="M7.5 8h6.5" />',
      '<path d="M7.5 11.5h6.5" />',
      '<path d="M7.5 15h4" />',
      '<path d="M17.5 10.5H19a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1.5" />',
    ],
    solid: [
      '<rect x="4" y="4" width="13.5" height="16" rx="1.5" fill="currentColor" stroke="currentColor" />',
      '<path d="M7.5 8h6.5" stroke="#FFFFFF" />',
      '<path d="M7.5 11.5h6.5" stroke="#FFFFFF" />',
      '<path d="M7.5 15h4" stroke="#FFFFFF" />',
      '<path d="M17.5 10.5H19a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1.5v-4z" fill="currentColor" stroke="currentColor" />',
    ],
    duotone: [
      '<rect x="4" y="4" width="13.5" height="16" rx="1.5" fill="#C9A96E" fill-opacity="0.28" stroke="#1A1A1A" />',
      '<path d="M7.5 8h6.5" stroke="#1A1A1A" />',
      '<path d="M7.5 11.5h6.5" stroke="#1A1A1A" />',
      '<path d="M7.5 15h4" stroke="#1A1A1A" />',
      '<path d="M17.5 10.5H19a1.5 1.5 0 0 1 1.5 1.5v1a1.5 1.5 0 0 1-1.5 1.5h-1.5" fill="#C9A96E" fill-opacity="0.65" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-gift-seal",
    outline: [
      '<circle cx="12" cy="9.5" r="5.5" />',
      '<circle cx="12" cy="9.5" r="2.5" />',
      '<path d="M9.5 14.5L8 20.5l4-2 4 2-1.5-6" />',
    ],
    solid: [
      '<circle cx="12" cy="9.5" r="5.5" fill="currentColor" stroke="currentColor" />',
      '<circle cx="12" cy="9.5" r="2.5" fill="#FFFFFF" stroke="#FFFFFF" />',
      '<path d="M9.5 14.5L8 20.5l4-2 4 2-1.5-6" fill="currentColor" stroke="currentColor" />',
    ],
    duotone: [
      '<circle cx="12" cy="9.5" r="5.5" fill="#C9A96E" fill-opacity="0.45" stroke="#1A1A1A" />',
      '<circle cx="12" cy="9.5" r="2.5" fill="#C9A96E" fill-opacity="0.85" stroke="#1A1A1A" />',
      '<path d="M9.5 14.5L8 20.5l4-2 4 2-1.5-6" fill="#C9A96E" fill-opacity="0.3" stroke="#1A1A1A" />',
    ],
  },
  {
    name: "luxury-retail-private-appointment",
    outline: [
      '<rect x="3.5" y="5" width="17" height="15" rx="2" />',
      '<path d="M8 3.5v3" />',
      '<path d="M16 3.5v3" />',
      '<path d="M3.5 9.5h17" />',
      '<path d="M12 12l2.5 2.75L12 17.5l-2.5-2.75L12 12z" />',
    ],
    solid: [
      '<rect x="3.5" y="5" width="17" height="15" rx="2" fill="currentColor" stroke="currentColor" />',
      '<path d="M8 3.5v3" stroke="currentColor" />',
      '<path d="M16 3.5v3" stroke="currentColor" />',
      '<path d="M3.5 9.5h17" stroke="#FFFFFF" />',
      '<path d="M12 12l2.5 2.75L12 17.5l-2.5-2.75L12 12z" fill="#FFFFFF" stroke="#FFFFFF" />',
    ],
    duotone: [
      '<rect x="3.5" y="5" width="17" height="15" rx="2" fill="#C9A96E" fill-opacity="0.22" stroke="#1A1A1A" />',
      '<path d="M8 3.5v3" stroke="#1A1A1A" />',
      '<path d="M16 3.5v3" stroke="#1A1A1A" />',
      '<path d="M3.5 9.5h17" stroke="#1A1A1A" />',
      '<path d="M12 12l2.5 2.75L12 17.5l-2.5-2.75L12 12z" fill="#C9A96E" fill-opacity="0.7" stroke="#1A1A1A" />',
    ],
  },
];

function wrapOutline(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body.join("\n  ")}\n</svg>\n`;
}

function wrapSolid(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">\n  ${body.join("\n  ")}\n</svg>\n`;
}

function wrapDuotone(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body.join("\n  ")}\n</svg>\n`;
}

for (const icon of icons) {
  fs.writeFileSync(path.join(baseDir, `${icon.name}.svg`), wrapOutline(icon.outline));
  fs.writeFileSync(path.join(solidDir, `${icon.name}.svg`), wrapSolid(icon.solid));
  fs.writeFileSync(path.join(duotoneDir, `${icon.name}.svg`), wrapDuotone(icon.duotone));
}

console.log(`Generated ${icons.length} icons (outline + solid + duotone = ${icons.length * 3} SVGs) in icons/luxury-retail/`);
