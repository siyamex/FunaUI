# Changelog

## 0.1.0 (Initial Foundation Release)

- Monorepo architecture with pnpm + Turborepo + TypeScript + tsup + Vitest.
- `@funaui/core`: Design tokens (`--fu-*`), base CSS reset/utilities, `cn()`, focus & reduced-motion utilities.
- `@funaui/themes`: Built-in theme presets (`default`, `ocean`, `sunset`, `monochrome`, `high-contrast`).
- `@funaui/icons`: Original 24×24 SVG icon system with 30+ icons across outline and filled styles.
- `@funaui/motion`: Motion primitives (`FadeIn`, `SlideIn`, `ScaleIn`, `Stagger`) and preset definitions.
- `@funaui/react`: Core accessible UI components (`Button`, `IconButton`, `Badge`, `Card`, `Input`, `Textarea`, `Checkbox`, `Switch`, `Select`, `Dialog`, `Tabs`, `Tooltip`, `Toast`, `Spinner`, `Skeleton`, `Divider`, `Stack`, `Container`).
- `@funaui/lab`: Experimental interactive components (`MagneticButton`, `TactileButton`, `HoldToConfirm`, `HolographicCard`, `DetentKnob`, `LogoTraceLoader`, `ReceiptPrinter`).
- `@funaui/cli`: CLI (`init`, `add`, `list`) with framework detection and `--dry-run`.
- `apps/docs`: Next.js documentation site with light/dark/system theme, command search, interactive playground, icon explorer, and theme customizer.
