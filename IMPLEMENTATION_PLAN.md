# FunaUI Implementation Plan

## Release Scope & Milestones

- **Phase 0 — Audit & Plan**: `IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`, `PROJECT_STATUS.md`, package boundaries.
- **Phase 1 — Foundation**: pnpm + Turborepo monorepo, TypeScript, tsup, Vitest + axe-core, GitHub Actions CI, `@funaui/core` semantic tokens & Apple Liquid Glass material layer, `@funaui/themes`.
- **Phase 2 — Core UI (`@funaui/react`)**: Accessible primitives (`Button`, `IconButton`, `Badge`, `Card`, `Avatar`, `AvatarGroup`, `Progress`, `Kbd`, `Accordion`, `Breadcrumb`, `Input`, `Textarea`, `Checkbox`, `Switch`, `Select`, `Dialog`, `Tabs`, `Tooltip`, `Toast`, `Spinner`, `Skeleton`, `Divider`, `Stack`, `Container`) with `editorial`, `monochrome`, `precision`, `luxury`, and `glass` treatments.
- **Phase 3 — Experimental Lab (`@funaui/lab`)**: `MagneticButton`, `TactileButton`, `HoldToConfirm`, `HolographicCard`, `GlassCard`, `FloatingDock`, `DetentKnob`, `LogoTraceLoader`, `ReceiptPrinter`.
- **Phase 4 — Original Iconography (`@funaui/icons`)**: `ICON_SPEC.md`, `validateIconRegistry()`, 24×24 vectors with thin/regular/bold weights and outline/filled variants.
- **Phase 5 — Motion (`@funaui/motion`)**: `FadeIn`, `SlideIn`, `ScaleIn`, `Stagger` with `prefers-reduced-motion` support.
- **Phase 6 — Templates (`@funaui/templates`)**: 6 interactive dashboard & navigation templates (`SavedLibraryDashboard`, `CareTeamDashboard`, `ServicesMegaMenuTemplate`, `SalesCrmTasksDashboard`, `StoreAnalyticsDashboard`, `TeamWorkspaceBentoDashboard`).
- **Phase 7 & 8 — Docs, Theme Studio, Playground & CLI**: Next.js docs platform, `/playground`, `/studio` (`/themes`), `/icons`, `/templates`, and `@funaui/cli`.
