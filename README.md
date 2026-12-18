# FunaUI

> **Build beautifully. Interact naturally. Create without limits.**

FunaUI is an open-source UI/UX framework and creative interface ecosystem built with TypeScript, React, CSS custom properties, and optional Tailwind CSS compatibility.

## Packages

| Package | Description |
| --- | --- |
| `@funaui/core` | Framework-agnostic design tokens, CSS foundations, and DOM/accessibility utilities |
| `@funaui/themes` | Theme presets (`default`, `ocean`, `sunset`, `monochrome`, `high-contrast`) and runtime theme helpers |
| `@funaui/icons` | Original, accessible 24×24 SVG icon system with React components and raw SVG exports |
| `@funaui/motion` | Reduced-motion-aware animation primitives and presets |
| `@funaui/react` | Production-grade, accessible React UI components |
| `@funaui/lab` | Experimental interactive UI components (`MagneticButton`, `HoldToConfirm`, `HolographicCard`, `DetentKnob`, `ReceiptPrinter`, etc.) |
| `@funaui/cli` | Developer CLI for project initialization and component installation |

## Applications

- `apps/docs` — Next.js documentation platform, interactive playground, icon explorer, and theme customizer.

## Getting Started

```bash
pnpm install
pnpm build
pnpm test
```

To run the documentation website locally:

```bash
pnpm --filter @funaui/docs dev
```

## License

MIT — see [LICENSE](./LICENSE).
