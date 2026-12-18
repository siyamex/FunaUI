# FunaUI — Luxury Icon & Component Specification

**Project:** FunaUI  
**Scope:** Original 1,000-icon luxury vector system (`outline`, `solid`, `duotone`) + luxury design tokens, manifest verification, and standalone HTML gallery.

---

## 1. Icon Grid & Geometry

- **Canvas / ViewBox:** `viewBox="0 0 24 24"` (`width="24"`, `height="24"` default)
- **Live Area & Padding:** `2px` optical padding on all four sides (`20 × 20` active drawing region, coordinates `2..22`)
- **Stroke Weight:** `1.5px` default (`stroke-width="1.5"`)
- **Line Caps & Joins:** `stroke-linecap="round"`, `stroke-linejoin="round"`
- **Optical Alignment:**
  - Circular glyphs may extend up to `0.5px` into the padding zone for optical balance.
  - Minimum gap between parallel strokes: `2px` so `16px` downscaling remains crisp.

---

## 2. Icon Styles

Every icon in the manifest supports three art-directed styles:

1. **`outline`**
   - `fill="none"`, `stroke="currentColor"`, `stroke-width="1.5"`, round caps/joins.
2. **`solid`**
   - `fill="currentColor"`, `stroke="none"` (or unified silhouette with clean negative-space cutouts).
3. **`duotone`**
   - Primary structure in **Charcoal** (`#1A1A1A` / `currentColor`)
   - Accent layer / secondary fill in **Champagne Gold** (`#C9A96E`) at calibrated opacity (`0.28`–`1.0` depending on layer hierarchy).

---

## 3. Naming Convention

- **Format:** Lowercase `kebab-case` with mandatory `<category>-<name>` prefix.
- **Regex:** `^[a-z0-9]+(-[a-z0-9]+)+$`
- **Examples:**
  - `finance-wallet`
  - `navigation-compass`
  - `security-vault`
  - `media-waveform`
  - `commerce-bag`
- **File Layout:**
  ```text
  icons/
  ├── outline/<category>-<name>.svg
  ├── solid/<category>-<name>.svg
  └── duotone/<category>-<name>.svg
  ```

---

## 4. Design Tokens

```css
:root {
  /* Colors — Obsidian, Ivory & Champagne Gold */
  --fu-bg-canvas: #ede9df;
  --fu-bg-surface: #f8f6f1;
  --fu-bg-obsidian: #111110;
  --fu-bg-charcoal: #1a1a1a;
  --fu-text-primary: #1a1a1a;
  --fu-text-muted: #777873;
  --fu-accent-gold: #c9a96e;
  --fu-accent-gold-hover: #b49356;
  --fu-border-hairline: #cfc8bb;

  /* Radii */
  --fu-radius-xs: 2px;
  --fu-radius-sm: 6px;
  --fu-radius-md: 10px;
  --fu-radius-lg: 14px;
  --fu-radius-pill: 9999px;

  /* Shadows */
  --fu-shadow-subtle: 0 2px 8px rgba(17, 17, 16, 0.06);
  --fu-shadow-elevated: 0 16px 40px rgba(17, 17, 16, 0.12);
  --fu-shadow-glass: 0 18px 42px rgba(17, 17, 16, 0.14), inset 0 1px 0 rgba(255, 255, 255, 0.65);

  /* Typography */
  --fu-font-display: "Newsreader", Georgia, serif;
  --fu-font-sans: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif;
  --fu-font-mono: "JetBrains Mono", ui-monospace, monospace;
}
```

---

## 5. `icons.manifest.json` Specification (25 × 40 = 1,000 Icons)

A single source-of-truth JSON manifest containing **25 categories × 40 icon names = 1,000 unique icon identifiers**:

1. `interface` (40)
2. `navigation` (40)
3. `finance` (40)
4. `commerce` (40)
5. `security` (40)
6. `communication` (40)
7. `media` (40)
8. `developer` (40)
9. `files` (40)
10. `analytics` (40)
11. `cloud` (40)
12. `devices` (40)
13. `design` (40)
14. `business` (40)
15. `healthcare` (40)
16. `education` (40)
17. `travel` (40)
18. `weather` (40)
19. `nature` (40)
20. `food` (40)
21. `sports` (40)
22. `gaming` (40)
23. `architecture` (40)
24. `luxury` (40)
25. `accessibility` (40)

Schema shape:
```json
{
  "version": "1.0.0",
  "grid": { "viewBox": "0 0 24 24", "padding": 2, "strokeWidth": 1.5 },
  "styles": ["outline", "solid", "duotone"],
  "total": 1000,
  "categories": {
    "finance": ["finance-wallet", "finance-vault", "...40 items"]
  }
}
```

---

## 6. `scripts/verify.js` Specification

Automated Node verification script that:
1. Reads `icons.manifest.json` and validates there are exactly **25 categories × 40 names = 1,000 unique kebab-case entries**.
2. Scans `/icons/outline`, `/icons/solid`, and `/icons/duotone` for `.svg` files.
3. Compares actual SVG files on disk against the manifest for each style.
4. Validates every SVG contains `viewBox="0 0 24 24"`.
5. Prints a summary (`found / expected` per style) and lists all missing or malformed SVGs, exiting with code `1` if any are missing.

---

## 7. `gallery.html` Specification

A standalone, zero-build HTML previewer (`gallery.html`) featuring:
- **Search bar:** Live instant filtering by icon name or category prefix.
- **Category & Style filters:** Switch between `outline`, `solid`, and `duotone` (`#C9A96E` gold + `#1A1A1A` charcoal) and filter by any of the 25 categories.
- **Responsive CSS Grid:** Displays icon previews at `24px` (with optional `16px` / `32px` toggle), icon name, and click-to-copy SVG markup.
- **Luxury Theme:** Warm Ivory (`#EDE9DF`) / Obsidian (`#111110`) toggle with serif display header and clean sans UI.
