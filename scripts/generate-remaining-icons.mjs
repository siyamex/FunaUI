#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();

function wrapOutline(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body}\n</svg>\n`;
}

function wrapSolid(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">\n  ${body}\n</svg>\n`;
}

function wrapDuotone(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#1A1A1A" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">\n  ${body}\n</svg>\n`;
}

const iconDefs = {
  jewelry: {
    "jewelry-solitaire": `<circle cx="12" cy="14" r="5.5" /><path d="M9.5 6.5L12 3.5l2.5 3L12 9 9.5 6.5z" />`,
    "jewelry-emerald-cut": `<polygon points="7,4 17,4 20,7 20,17 17,20 7,20 4,17 4,7" /><rect x="8" y="8" width="8" height="8" rx="0.5" /><path d="M7 4l1 4M17 4l-1 4M20 17l-4-1M4 17l4-1" />`,
    "jewelry-bangle": `<ellipse cx="12" cy="12" rx="8.5" ry="6" /><ellipse cx="12" cy="12" rx="5.5" ry="3.2" /><circle cx="18" cy="9" r="1" />`,
    "jewelry-tennis-bracelet": `<rect x="3" y="9" width="18" height="6" rx="3" /><circle cx="7" cy="12" r="1.2" /><circle cx="12" cy="12" r="1.2" /><circle cx="17" cy="12" r="1.2" />`,
    "jewelry-pendant": `<path d="M6 4c2 4 4 6 6 6s4-2 6-6" /><path d="M12 10l3.5 5L12 20l-3.5-5L12 10z" />`,
    "jewelry-choker": `<path d="M4.5 9c2.2 3.5 4.8 5 7.5 5s5.3-1.5 7.5-5" /><path d="M4.5 12c2.2 3.2 4.8 4.5 7.5 4.5s5.3-1.3 7.5-4.5" /><circle cx="12" cy="15.5" r="1.4" />`,
    "jewelry-earring-drop": `<circle cx="12" cy="5.5" r="1.8" /><path d="M12 7.3v2.7" /><path d="M12 10l3.5 5.5L12 20.5 8.5 15.5 12 10z" />`,
    "jewelry-stud-earring": `<polygon points="12,5 17,9 15,15 9,15 7,9" /><path d="M12 15v5" /><path d="M10 18.5h4" />`,
    "jewelry-tiara-crest": `<path d="M3.5 17.5h17" /><path d="M4.5 17.5L6 10l3.5 3.5L12 6.5l2.5 7L18 10l1.5 7.5" /><circle cx="12" cy="5" r="1" />`,
    "jewelry-gem-loupe": `<circle cx="10.5" cy="10.5" r="5.5" /><path d="M14.5 14.5L19.5 19.5" /><path d="M8.5 10.5l2-2 2 2-2 2-2-2z" />`,
    "jewelry-velvet-tray": `<rect x="3" y="5.5" width="18" height="13" rx="1.5" /><path d="M9 5.5v13M15 5.5v13M3 12h18" />`,
    "jewelry-hallmark-stamp": `<rect x="5" y="4" width="14" height="16" rx="1.5" /><path d="M9 10.5l3-3 3 3-3 3-3-3z" /><path d="M8.5 16h7" />`,
  },
  "travel-premium": {
    "travel-premium-first-class": `<path d="M4 17h16" /><path d="M6.5 17V9.5a2 2 0 0 1 2-2h3.5l2.5 6h3.5a2 2 0 0 1 2 2v1.5" /><path d="M9 11.5h3.5" />`,
    "travel-premium-private-terminal": `<path d="M3 18h18" /><path d="M4.5 18v-6.5l7.5-4 7.5 4V18" /><path d="M9 18v-4h6v4" />`,
    "travel-premium-helipad": `<circle cx="12" cy="12" r="8.5" /><path d="M9 8.5v7M15 8.5v7M9 12h6" />`,
    "travel-premium-superyacht": `<path d="M3 15.5l2.5 3.5h13l2.5-3.5H3z" /><path d="M6 15.5l2-4.5h7l2 4.5" /><path d="M10 11V8h3.5l1 3" />`,
    "travel-premium-concierge-desk": `<path d="M4 16h16v3H4z" /><path d="M7 16a5 5 0 0 1 10 0" /><path d="M12 9v2M10.5 9h3" />`,
    "travel-premium-chauffeur-sedan": `<path d="M4 14l2-4.5h11l3 4.5v3H4v-3z" /><circle cx="7.5" cy="17" r="1.8" /><circle cx="16.5" cy="17" r="1.8" /><path d="M4 14h16" />`,
    "travel-premium-alpine-chalet": `<path d="M3 11l9-7 9 7" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" />`,
    "travel-premium-overwater-villa": `<path d="M5 12l7-5 7 5" /><path d="M7 12v5h10v-5" /><path d="M3 19.5c2-1 4 1 6 0s4 1 6 0 4 1 6 0" />`,
    "travel-premium-leather-weekender": `<rect x="4" y="8" width="16" height="11" rx="2" /><path d="M8.5 8V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v2" /><path d="M4 12.5h16" />`,
    "travel-premium-priority-pass": `<rect x="3.5" y="6" width="17" height="12" rx="1.8" /><path d="M7.5 10.5l2 2 4.5-4.5" /><path d="M7.5 15h9" />`,
    "travel-premium-champagne-cabin": `<path d="M8.5 4h7l-1 5.5a2.5 2.5 0 0 1-5 0L8.5 4z" /><path d="M12 12v7M9 19h6" />`,
    "travel-premium-bespoke-itinerary": `<rect x="5" y="4" width="14" height="16" rx="1.5" /><circle cx="9" cy="9" r="1" /><path d="M12 9h4M9 13h7M9 16.5h5" />`,
  },
  hospitality: {
    "hospitality-do-not-disturb": `<path d="M12 3.5a2.5 2.5 0 0 1 2.5 2.5c0 1.2-.8 2.2-1.8 2.5L15 11v8a1.5 1.5 0 0 1-1.5 1.5h-3A1.5 1.5 0 0 1 9 19v-8l2.3-2.5" /><path d="M10.5 14.5h3" />`,
    "hospitality-turn-down": `<path d="M3.5 18.5h17" /><path d="M5 18.5v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" /><path d="M7 11.5V8a1.5 1.5 0 0 1 1.5-1.5h7A1.5 1.5 0 0 1 17 8v3.5" />`,
    "hospitality-butler-tray": `<path d="M3.5 16h17" /><path d="M6 16a6 6 0 0 1 12 0" /><circle cx="12" cy="8.5" r="1.2" /><path d="M5 19h14" />`,
    "hospitality-valet-stand": `<path d="M7 7h10l-1.5 3h-7L7 7z" /><path d="M12 10v10M8.5 20h7" />`,
    "hospitality-suite-key": `<circle cx="8" cy="12" r="3.5" /><path d="M11.5 12H20M17 12v3M20 12v2" />`,
    "hospitality-sommelier-glass": `<path d="M8 4h8l-.8 5.5a3.2 3.2 0 0 1-6.4 0L8 4z" /><path d="M12 12.7V20M9 20h6" />`,
    "hospitality-tasting-menu": `<rect x="5" y="4" width="14" height="16" rx="1.5" /><path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4.5" />`,
    "hospitality-espresso-bar": `<path d="M5 9h10v6a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V9z" /><path d="M15 10.5h2a2 2 0 0 1 0 4h-2" /><path d="M4 20h14" />`,
    "hospitality-lobby-chandelier": `<path d="M12 3.5v4" /><path d="M6 11.5h12" /><path d="M8 11.5c0 2.5 1.8 4 4 4s4-1.5 4-4" /><circle cx="6" cy="14" r="1" /><circle cx="12" cy="17.5" r="1" /><circle cx="18" cy="14" r="1" />`,
    "hospitality-rooftop-terrace": `<path d="M3 19h18" /><path d="M6 19v-5h12v5" /><path d="M12 5v6M8 11l4-4 4 4" />`,
    "hospitality-private-dining": `<circle cx="12" cy="12" r="5" /><path d="M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2" />`,
    "hospitality-guest-folio": `<path d="M6 4h11a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5H6V4z" /><path d="M4.5 7h1.5M4.5 12h1.5M4.5 17h1.5M9.5 9h5M9.5 12.5h5" />`,
  },
  fintech: {
    "fintech-private-vault": `<rect x="4" y="4" width="16" height="16" rx="2" /><circle cx="12" cy="12" r="3.5" /><path d="M12 8.5v-2M12 17.5v-2M8.5 12h-2M17.5 12h-2" />`,
    "fintech-wealth-index": `<path d="M4 18h16" /><path d="M5.5 15l4-4.5 3.5 2.5 5-6" /><path d="M15.5 7h2.5v2.5" />`,
    "fintech-multi-currency": `<circle cx="9.5" cy="12" r="5" /><circle cx="14.5" cy="12" r="5" /><path d="M9.5 9.5v5M14.5 9.5v5" />`,
    "fintech-instant-wire": `<path d="M4 9h14l-3.5-3.5" /><path d="M20 15H6l3.5 3.5" />`,
    "fintech-treasury-yield": `<path d="M4 19h16" /><path d="M7 19V11M12 19V7M17 19v-5" />`,
    "fintech-family-office": `<path d="M3.5 10L12 4.5 20.5 10" /><path d="M5.5 10v9M18.5 10v9M9.5 19v-5h5v5M3.5 19h17" />`,
    "fintech-custody-key": `<rect x="4" y="6" width="16" height="12" rx="2" /><circle cx="9.5" cy="12" r="2" /><path d="M11.5 12H17M15 12v2" />`,
    "fintech-metal-card": `<rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="M3.5 10.5h17" /><rect x="6.5" y="13.5" width="3" height="2" rx="0.4" />`,
    "fintech-fx-spread": `<path d="M4 8h7M4 16h7M13 8h7M13 16h7M7.5 8v8M16.5 8v8" />`,
    "fintech-escrow-seal": `<path d="M12 3.5l7 3v5.5c0 4.5-3 7.2-7 8.5-4-1.3-7-4-7-8.5V6.5l7-3z" /><path d="M9.5 12l2 2 3.5-4" />`,
    "fintech-audit-trail": `<rect x="5" y="4" width="14" height="16" rx="1.5" /><path d="M8.5 9l1.5 1.5 2.5-2.5M8.5 14l1.5 1.5 2.5-2.5M14.5 9.5h1.5M14.5 14.5h1.5" />`,
    "fintech-dividend-flow": `<circle cx="12" cy="12" r="7.5" /><path d="M12 8v8M9.5 10.5L12 8l2.5 2.5M9.5 13.5L12 16l2.5-2.5" />`,
  },
  "real-estate": {
    "real-estate-penthouse": `<path d="M4 20V8l8-4 8 4v12" /><path d="M8 11h8M8 15h8M10.5 20v-3h3v3" />`,
    "real-estate-estate-gate": `<path d="M4 20V8a8 8 0 0 1 16 0v12" /><path d="M8 9v11M12 6v14M16 9v11M4 14h16" />`,
    "real-estate-infinity-pool": `<rect x="4" y="6" width="16" height="8" rx="1.5" /><path d="M3.5 17.5c2-1 4 1 6 0s4 1 6 0 4 1 5 0" />`,
    "real-estate-floorplan-cad": `<rect x="4" y="4" width="16" height="16" rx="1" /><path d="M4 12h9M13 4v16M13 12h3" />`,
    "real-estate-marble-foyer": `<path d="M4 20h16" /><path d="M6 20V6h12v14" /><path d="M9 20v-6a3 3 0 0 1 6 0v6" />`,
    "real-estate-private-garden": `<path d="M12 19v-7" /><circle cx="12" cy="9" r="4" /><path d="M5 19h14" />`,
    "real-estate-wine-cellar": `<path d="M5 20V9a7 7 0 0 1 14 0v11" /><path d="M8 12h8M8 16h8" />`,
    "real-estate-smart-blinds": `<rect x="4" y="4" width="16" height="16" rx="1.5" /><path d="M4 8.5h16M4 12.5h16M4 16.5h16" />`,
    "real-estate-deed-seal": `<rect x="5" y="4" width="14" height="16" rx="1.5" /><path d="M8.5 8.5h7M8.5 12h7" /><circle cx="14" cy="16" r="2" />`,
    "real-estate-appraisal": `<path d="M4 11l8-6 8 6v9H4v-9z" /><path d="M9.5 14.5l2 2 3.5-4" />`,
    "real-estate-key-handover": `<circle cx="8" cy="10" r="3" /><path d="M11 10h8M16.5 10v2.5M4 18h16" />`,
    "real-estate-brokerage": `<rect x="4" y="6" width="7" height="14" /><rect x="13" y="4" width="7" height="16" /><path d="M6.5 10h2M6.5 14h2M15.5 8h2M15.5 12h2M15.5 16h2" />`,
  },
  fashion: {
    "fashion-haute-couture": `<path d="M8 5l4 3 4-3 2 5-2.5 2 2 8h-11l2-8L6 10l2-5z" />`,
    "fashion-tailor-shears": `<circle cx="7" cy="17" r="2.5" /><circle cx="17" cy="17" r="2.5" /><path d="M8.5 15L16 4.5M15.5 15L8 4.5" />`,
    "fashion-measuring-tape": `<circle cx="10" cy="10" r="5.5" /><circle cx="10" cy="10" r="2" /><path d="M10 15.5h9.5v3H10" />`,
    "fashion-silk-drape": `<path d="M6 5c3 0 3 4 6 4s3-4 6-4v14c-3 0-3-4-6-4s-3 4-6 4V5z" />`,
    "fashion-cashmere-fold": `<rect x="4" y="7" width="16" height="4" rx="1" /><rect x="4" y="13" width="16" height="4" rx="1" />`,
    "fashion-stiletto": `<path d="M4 17h4l3-7 8 4v3H4z" /><path d="M17 17v2.5" />`,
    "fashion-loafer": `<path d="M4 15.5h15a2 2 0 0 1 1 3H4v-3z" /><path d="M4 15.5l2.5-5.5h5l3 5.5" />`,
    "fashion-trench-coat": `<path d="M8 5l4 2 4-2 3 4-2 10H7L5 9l3-4z" /><path d="M8.5 12h7" />`,
    "fashion-evening-gown": `<path d="M9 5l3 2 3-2 1.5 4.5L19 20H5l2.5-10.5L9 5z" />`,
    "fashion-tuxedo-lapel": `<path d="M7 4l5 10L17 4" /><path d="M5 6v14h14V6" /><circle cx="12" cy="17" r="1" />`,
    "fashion-clutch-bag": `<rect x="3.5" y="8" width="17" height="10" rx="2" /><path d="M3.5 11.5l8.5 3 8.5-3" />`,
    "fashion-runway-spot": `<path d="M6 20l4-14h4l4 14H6z" /><path d="M4 20h16" />`,
  },
  "wellness-spa": {
    "wellness-spa-hot-stone": `<ellipse cx="12" cy="17" rx="7" ry="2.5" /><ellipse cx="12" cy="12.5" rx="5" ry="2" /><ellipse cx="12" cy="8.5" rx="3.2" ry="1.5" />`,
    "wellness-spa-aromatherapy": `<rect x="8" y="8" width="8" height="11" rx="2" /><path d="M10 8V5h4v3" /><path d="M10 3.5c0 1 2 1 2 0s2-1 2 0" />`,
    "wellness-spa-thermal-bath": `<path d="M4 13h16v3.5a3.5 3.5 0 0 1-3.5 3.5h-9A3.5 3.5 0 0 1 4 16.5V13z" /><path d="M8 9c0-1.5 1.5-2 1.5-3.5M12 9c0-1.5 1.5-2 1.5-3.5M16 9c0-1.5 1.5-2 1.5-3.5" />`,
    "wellness-spa-steam-room": `<rect x="4" y="4" width="16" height="16" rx="2" /><path d="M8 16c0-2 2-2.5 2-4.5M12 16c0-2 2-2.5 2-4.5M16 16c0-2 2-2.5 2-4.5" />`,
    "wellness-spa-cryotherapy": `<path d="M12 4v16M5 8l14 8M19 8L5 16" /><circle cx="12" cy="12" r="2.5" />`,
    "wellness-spa-sound-bath": `<path d="M5 12a7 7 0 0 0 14 0H5z" /><path d="M9 19h6M7.5 8.5c1.5-1.5 7.5-1.5 9 0" />`,
    "wellness-spa-herbal-infusion": `<path d="M5 10h11v5a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4v-5z" /><path d="M16 11h2a1.5 1.5 0 0 1 0 3h-2" /><path d="M10 7c0-1.5 2-2.5 2-2.5s2 1 2 2.5" />`,
    "wellness-spa-facial-serum": `<path d="M10 4h4l-.5 4h-3L10 4z" /><rect x="8.5" y="10" width="7" height="10" rx="1.5" /><path d="M12 8v2" />`,
    "wellness-spa-towel-roll": `<ellipse cx="8" cy="12" rx="3.5" ry="5" /><path d="M8 7h8a3.5 5 0 0 1 0 10H8" /><circle cx="8" cy="12" r="1.2" />`,
    "wellness-spa-lotus-sanctuary": `<path d="M12 5c2.5 3 2.5 7 0 10-2.5-3-2.5-7 0-10z" /><path d="M12 15c-3.5 0-6.5-2.5-7.5-6 3 0 5.5 1.5 7.5 6z" /><path d="M12 15c3.5 0 6.5-2.5 7.5-6-3 0-5.5 1.5-7.5 6z" /><path d="M5 19h14" />`,
    "wellness-spa-massage-oil": `<path d="M9 6h6v2.5L17 11v8a1.5 1.5 0 0 1-1.5 1.5h-7A1.5 1.5 0 0 1 7 19v-8l2-2.5V6z" /><path d="M10 4h4" />`,
    "wellness-spa-longevity-lab": `<circle cx="12" cy="12" r="8" /><path d="M8 12h2.5l1.5-3 2 6 1.5-3H16" />`,
  },
  "automotive-luxury": {
    "automotive-luxury-grand-tourer": `<path d="M3.5 14l2.5-4h10l4 4v3H3.5v-3z" /><circle cx="7.5" cy="17" r="1.8" /><circle cx="16.5" cy="17" r="1.8" />`,
    "automotive-luxury-wheel-forged": `<circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.2" /><path d="M12 4v5.8M12 14.2V20M4 12h5.8M14.2 12H20" />`,
    "automotive-luxury-steering-trim": `<circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2.5" /><path d="M5 10.5l4.6 1M19 10.5l-4.6 1M12 14.5V20" />`,
    "automotive-luxury-paddle-shift": `<path d="M6 6h4l-1 12H5L6 6z" /><path d="M18 6h-4l1 12h4L18 6z" />`,
    "automotive-luxury-ev-fastcharge": `<path d="M13 4L7 13h5l-1 7 6-9h-5l1-7z" />`,
    "automotive-luxury-ceramic-brake": `<circle cx="12" cy="12" r="7.5" /><path d="M15.5 6.5A6.5 6.5 0 0 1 18.5 12" /><circle cx="12" cy="12" r="3" />`,
    "automotive-luxury-wing-door": `<path d="M5 17h14v-3l-5-2-4-7-5 7v5z" /><circle cx="8" cy="17" r="1.5" /><circle cx="16" cy="17" r="1.5" />`,
    "automotive-luxury-key-fob": `<rect x="7" y="4" width="10" height="16" rx="3" /><circle cx="12" cy="10" r="2" /><path d="M10 15h4" />`,
    "automotive-luxury-track-telemetry": `<path d="M4 16a8 8 0 0 1 16 0" /><path d="M12 16l4-5" /><circle cx="12" cy="16" r="1.5" />`,
    "automotive-luxury-air-suspension": `<path d="M6 6h12M6 18h12M9 9.5h6M9 14.5h6M12 6v12" />`,
    "automotive-luxury-concierge-service": `<circle cx="12" cy="8" r="3" /><path d="M5.5 19c0-3 3-5 6.5-5s6.5 2 6.5 5" /><path d="M16 7l3-2" />`,
    "automotive-luxury-showroom-turntable": `<ellipse cx="12" cy="17" rx="8.5" ry="2.5" /><path d="M6 13l2-4h8l2 4H6z" />`,
  },
  concierge: {
    "concierge-white-glove": `<path d="M6 19v-7a2 2 0 0 1 2-2h1V6.5a1.5 1.5 0 0 1 3 0V10h1V5.5a1.5 1.5 0 0 1 3 0V10h1V7.5a1.5 1.5 0 0 1 3 0V15a4 4 0 0 1-4 4H6z" />`,
    "concierge-private-box": `<rect x="4" y="5" width="16" height="14" rx="2" /><path d="M4 10h16M9 15h6" />`,
    "concierge-gala-invite": `<rect x="3.5" y="6" width="17" height="12" rx="1.5" /><path d="M3.5 7l8.5 6 8.5-6" />`,
    "concierge-art-advisory": `<rect x="4.5" y="4.5" width="15" height="15" rx="1" /><rect x="8" y="8" width="8" height="8" rx="0.5" />`,
    "concierge-security-escort": `<path d="M12 3.5l7 3v5.5c0 4.5-3 7.2-7 8.5-4-1.3-7-4-7-8.5V6.5l7-3z" /><circle cx="12" cy="11" r="2" />`,
    "concierge-courier-sealed": `<rect x="4" y="7" width="16" height="11" rx="1.5" /><circle cx="12" cy="12.5" r="2" /><path d="M4 9.5h16" />`,
    "concierge-table-reservation": `<path d="M4 13h16M6 13v6M18 13v6" /><path d="M9 9.5h6l-1 3.5h-4l-1-3.5z" />`,
    "concierge-jet-charter": `<path d="M3 13l18-5-7 9-3-3-8-1z" /><path d="M11 14v5" />`,
    "concierge-wardrobe-styling": `<path d="M12 6a2 2 0 1 1 2 2c0 1-2 1.5-2 2.5" /><path d="M4 16l8-5.5L20 16H4z" />`,
    "concierge-floral-bespoke": `<circle cx="12" cy="8.5" r="2.5" /><path d="M12 11v9M8.5 14.5c2 0 3.5 1.5 3.5 3.5M15.5 14.5c-2 0-3.5 1.5-3.5 3.5" />`,
    "concierge-24h-desk": `<circle cx="12" cy="12" r="8" /><path d="M12 7.5V12l3 2" />`,
    "concierge-priority-bell": `<path d="M5 17h14M7 17a5 5 0 0 1 10 0M12 9v3M10 9h4" />`,
  },
};

let totalFiles = 0;
for (const [category, entries] of Object.entries(iconDefs)) {
  const baseDir = path.join(rootDir, "icons", category);
  const solidDir = path.join(baseDir, "solid");
  const duotoneDir = path.join(baseDir, "duotone");
  for (const dir of [baseDir, solidDir, duotoneDir]) {
    fs.mkdirSync(dir, { recursive: true });
  }
  for (const [name, body] of Object.entries(entries)) {
    fs.writeFileSync(path.join(baseDir, `${name}.svg`), wrapOutline(body));
    const solidBody = body
      .replace(/<(path|rect|circle|ellipse|polygon)([^>]*?)\/>/g, (m, tag, attrs) => {
        if (tag === "path" && !attrs.includes("z")) return m;
        return `<${tag}${attrs} fill="currentColor" stroke="currentColor" />`;
      });
    fs.writeFileSync(path.join(solidDir, `${name}.svg`), wrapSolid(solidBody));
    const duotoneBody = body.replace(
      /<(path|rect|circle|ellipse|polygon)([^>]*?)\/>/g,
      (m, tag, attrs, offset) => {
        if (offset < 80) {
          return `<${tag}${attrs} fill="#C9A96E" fill-opacity="0.35" stroke="#1A1A1A" />`;
        }
        return `<${tag}${attrs} stroke="#1A1A1A" />`;
      },
    );
    fs.writeFileSync(path.join(duotoneDir, `${name}.svg`), wrapDuotone(duotoneBody));
    totalFiles += 3;
  }
}

console.log(`Generated ${totalFiles / 3} icons (${totalFiles} SVGs across outline, solid, duotone).`);
