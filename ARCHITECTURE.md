# FunaUI Technical Architecture

## 1. Design Philosophy & Brand Identity

FunaUI is engineered around **precision, approachability, and tactile craft**:
- **Primary Accent**: Electric Indigo (`#5B4CFF` in light mode, `#7C70FF` in dark mode) — distinctive, high-contrast, modern.
- **Surfaces**: Crisp layered neutrals (`#FFFFFF` / `#F8F9FB` in light; `#09090D` / `#111118` in dark) with `1px` hairline borders and calibrated elevation shadows.
- **Typography**: `Plus Jakarta Sans` / `Inter` for UI, `JetBrains Mono` for code and technical metadata.
- **Zero-lock-in styling**: All components consume CSS custom properties (`--fu-*`) defined in `@funaui/core` and `@funaui/themes`. Tailwind CSS works seamlessly alongside FunaUI via utility classes, but is never required.

## 2. Package Dependency Graph

```text
@funaui/core          (zero runtime deps: tokens CSS, base CSS, cn, a11y/motion helpers)
   ├── @funaui/themes (depends on @funaui/core: theme presets & runtime theme switcher)
   ├── @funaui/icons  (zero internal deps, peer React: original SVG icon system)
   ├── @funaui/motion (depends on @funaui/core, peer React: motion primitives & presets)
   ├── @funaui/react  (depends on @funaui/core, peer React: core accessible UI components)
   └── @funaui/lab    (depends on @funaui/core, @funaui/react: experimental UI lab)

@funaui/cli           (standalone Node CLI: init, add, list, --dry-run)
apps/docs             (Next.js App Router docs, playground, icon explorer, theme builder)
```

## 3. Component & Accessibility Standards

- **Target**: WCAG 2.2 AA.
- **Keyboard**: Full keyboard navigation (`Tab`, `Enter`, `Space`, `Escape`, `ArrowKeys` for Tabs/Select/DetentKnob).
- **Focus management**: `:focus-visible` ring using `--fu-ring`, focus restoration on Dialog close.
- **Reduced motion**: `@media (prefers-reduced-motion: reduce)` CSS rules plus `prefersReducedMotion()` runtime check in `@funaui/core` and `@funaui/motion`.
- **Controlled & Uncontrolled**: Stateful primitives (`Checkbox`, `Switch`, `Select`, `Tabs`, `Dialog`, `DetentKnob`) support both controlled (`value`/`onValueChange`, `open`/`onOpenChange`) and uncontrolled (`defaultValue`, `defaultOpen`) modes.
- **SSR / RSC Safety**: No `window` or `document` access during module evaluation or initial render; client-only interactive components mark `"use client"` cleanly.

## 4. Build, Test, and Release Pipeline

- **Monorepo**: `pnpm` workspaces + `turbo` task orchestration.
- **Bundling**: `tsup` producing ESM (`dist/index.mjs`), CJS (`dist/index.cjs`), TypeScript declarations (`dist/index.d.ts`), and CSS assets (`dist/*.css`).
- **Testing**: `vitest` + `@testing-library/react` + `axe-core` for unit, interaction, and automated accessibility audits.
