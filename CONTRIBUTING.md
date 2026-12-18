# Contributing to FunaUI

Thank you for your interest in contributing to FunaUI!

## Development Setup

```bash
pnpm install
pnpm build
pnpm test
pnpm typecheck
```

## Contribution Standards

### Components
- Full TypeScript types with exported prop interfaces.
- Accessible by default (WCAG 2.2 AA): keyboard navigation, focus-visible indicators, ARIA attributes, and `prefers-reduced-motion` support.
- Framework-agnostic styling via `@funaui/core` CSS variables (`--fu-*`) with zero mandatory Tailwind dependency.
- Unit tests + `axe-core` accessibility tests in Vitest.
- Documentation page with interactive preview, API table, and accessibility notes.

### Icons
- Consistent `24x24` viewBox, `2px` default stroke, rounded caps/joins.
- Original artwork only — no copied proprietary icons.
- Accessible `aria-hidden` by default when decorative, or `role="img"` + `<title>` when `label` is provided.
