# FunaUI Original Iconography Specification

## Grid & Optical Proportions
- **Canvas**: `24 × 24` viewBox (`0 0 24 24`)
- **Live Area**: `20 × 20` (2px optical padding on all sides, coordinates `2..22`)
- **16px Rendering**: Strokes and negative space are tuned so 16px downscaling remains crisp without subpixel collapse.

## Stroke Weights
- `thin`: `1.25` — Editorial display & luxury headers
- `regular`: `1.65` (default) — Balanced Swiss/architectural UI
- `bold`: `2.1` — High-emphasis controls and mobile touch targets

## Geometry Rules
1. Original FunaUI vector geometry only; never copy third-party icon artwork.
2. `strokeLinecap="round"` and `strokeLinejoin="round"` for tactile precision.
3. Semantic lowercase kebab-case naming (`arrow-right`, `external-link`).
4. Automated validation via `validateIconRegistry()` verifies uniqueness, path syntax, and keyword metadata.
