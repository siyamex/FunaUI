# FUNAUI — MASTER BUILD SPECIFICATION FOR GOOGLE ANTIGRAVITY

**Document type:** Product vision, design system, technical architecture, and phased implementation brief  
**Project:** FunaUI  
**Tagline:** Interfaces, elevated.  
**Project category:** Premium open-source UI/UX ecosystem  
**Primary implementation:** React + TypeScript  
**Repository approach:** Monorepo  
**Initial release target:** Web ecosystem  
**Licensing:** MIT for original code, with third-party assets and dependencies separately attributed and licensed.

---

# HOW TO USE THIS DOCUMENT IN ANTIGRAVITY

This document is the source of truth for the FunaUI project. Read it completely before making changes.

You are not being asked to create only a landing page, a visual mockup, or a static component gallery. You are being asked to build a real, reusable, tested, documented, open-source UI ecosystem.

## Operating instructions

1. Inspect the existing workspace before creating or changing files.
2. If the workspace is empty, initialize the project using the architecture below.
3. If code already exists, audit it and preserve working functionality. Do not overwrite existing work without understanding it.
4. First produce `IMPLEMENTATION_PLAN.md`, `ARCHITECTURE.md`, and `PROJECT_STATUS.md`.
5. Then implement the project in small, verifiable phases.
6. After each phase, run the relevant type checks, linting, tests, and production build. Fix failures before proceeding.
7. Keep `PROJECT_STATUS.md` current. Record what is complete, what is partial, known issues, and the next concrete tasks.
8. Do not claim a component, package, feature, or test is complete unless it is implemented and verified.
9. Do not create fake previews, nonfunctional controls, placeholder documentation presented as finished, fabricated metrics, or imaginary package commands.
10. When a decision is not specified, choose the simplest maintainable option consistent with this specification and document the decision. Ask only when a decision genuinely blocks implementation.
11. Prefer a smaller collection of exceptional, complete components over a large collection of low-quality generated components.
12. Do not stop after creating the homepage. The actual library, registry, examples, documentation, tests, and build process are the product.

## Antigravity workflow

Work in this order:

- **Understand:** inspect workspace, dependencies, environment, and existing code.
- **Plan:** define architecture, packages, design tokens, release scope, and milestones.
- **Establish:** create monorepo, tooling, CI, linting, type checking, and test foundations.
- **Design:** implement the FunaUI visual system and documentation shell.
- **Build:** implement components and supporting packages incrementally.
- **Verify:** run tests and inspect real browser output at desktop and mobile sizes.
- **Document:** write usage instructions and API documentation alongside each feature.
- **Report:** update status and summarize verified results after each milestone.

Use the browser preview to inspect actual rendered pages. Do not rely on code inspection alone for visual quality. When browser automation or visual inspection is available, use it to verify interactions, responsive layouts, keyboard behavior, and visual consistency.

---

# PART I — PRODUCT VISION

## 1. What FunaUI is

FunaUI is a premium, open-source design and interface ecosystem for building modern websites and web applications.

It combines:

1. A production-ready UI component library.
2. An original icon system.
3. An experimental interactive component laboratory.
4. A motion and animation toolkit.
5. Reusable website sections and blocks.
6. Complete starter templates.
7. Design tokens and theme systems.
8. Interactive documentation and playgrounds.
9. A component and block registry.
10. Developer tooling and CLI.

FunaUI should serve developers building:

- Marketing and landing pages.
- SaaS applications.
- Admin dashboards.
- Enterprise applications.
- E-commerce websites.
- Portfolios and creative websites.
- Blogs and editorial sites.
- Education platforms.
- Healthcare portals.
- Booking and travel websites.
- Community platforms.
- Internal tools and data-heavy applications.

The project must be broad enough to serve many website categories, while maintaining a consistent standard of design and engineering quality.

## 2. Product positioning

FunaUI is not a clone of an existing library.

Use other products as references for their strengths, not as designs to copy:

- Mantine and Ant Design for component breadth.
- shadcn/ui for source ownership and customization.
- Radix UI for accessible interaction primitives.
- Lucide and Phosphor for icon-system consistency.
- Motion for expressive animation capabilities.
- Experimental interface galleries such as Dqnamo Lab for creative interaction inspiration.
- High-end editorial, fashion, architecture, and product design for art direction.

Create original component designs, original icon artwork, original interactions, and a recognizable FunaUI identity.

## 3. Product principles

- **Craft:** every detail should look intentional.
- **Usability:** beauty must not reduce clarity or usability.
- **Accessibility:** components must work for keyboard and assistive-technology users.
- **Performance:** avoid unnecessary JavaScript and expensive visual effects.
- **Customization:** developers must be able to adapt the design.
- **Composability:** components should work independently and together.
- **Consistency:** APIs, interaction patterns, and visual language should be coherent.
- **Transparency:** document dependencies, licensing, browser support, and limitations.
- **Quality over quantity:** do not inflate component counts with near-duplicates.

---

# PART II — VISUAL IDENTITY AND ART DIRECTION

## 4. The essential visual direction

FunaUI must feel like a luxury digital design atelier: sophisticated, editorial, precise, tactile, and timeless.

It must not look like a generic AI-generated SaaS website.

The desired qualities are:

- Luxury editorial design.
- High-end fashion and product-brand art direction.
- Swiss graphic-design discipline.
- Architectural minimalism.
- Precision industrial design.
- Sophisticated typography.
- Carefully composed whitespace.
- Distinctive original iconography.
- Restrained materials and textures.
- Subtle, intentional motion.
- Beautifully proportioned controls.

The luxury impression must come from craftsmanship, proportion, typography, restraint, and detail—not from simply adding gold, gradients, shadows, or expensive-looking decoration.

## 5. Explicit anti-patterns

Avoid these unless a particular component genuinely requires them:

- Generic purple-blue gradient backgrounds.
- Excessive glassmorphism.
- Random floating circles and decorative blobs.
- Every section inside a rounded card.
- Repetitive three-column feature grids.
- Huge generic dashboard mockups.
- Gradient text used as decoration.
- Excessive drop shadows.
- Excessively rounded controls everywhere.
- Inconsistent icon styles.
- Random animations with no purpose.
- Generic AI-generated illustrations.
- Repeated identical page layouts.
- Overuse of gold or metallic effects.
- Low-contrast fine text.
- Tiny controls that are difficult to use.
- Visual effects that reduce performance or accessibility.

Do not make every component look like the same design. FunaUI must support multiple coherent visual languages.

## 6. Initial brand palette

Use this as the starting brand palette. Refine it with real browser previews and document the final tokens.

| Token | Initial value | Intended use |
|---|---|---|
| Obsidian | `#111110` | Primary dark surface |
| Warm Ivory | `#EDE9DF` | Primary light canvas |
| Champagne | `#B49A70` | Restrained accent |
| Graphite | `#777873` | Secondary neutral |
| Deep Ink | `#24231F` | Text and dark details |
| Soft Stone | `#D8D1C4` | Secondary surface |

Do not force every theme to use these colors. These are brand defaults, not a restriction on themes.

Create light, dark, and system modes. Ensure semantic color contrast and accessible focus indicators.

## 7. Typography

Typography is a core part of FunaUI's identity.

Create a deliberate typographic system using suitable combinations of:

- Contemporary grotesk sans-serif.
- Editorial serif.
- Refined monospace.
- Distinctive display type.

Use legally usable fonts and document their licenses. Prefer optimized local font assets where practical.

Define tokens for:

- Display sizes.
- Heading sizes.
- Body sizes.
- Labels.
- Captions.
- Code.
- Font weights.
- Line heights.
- Letter spacing.
- Responsive type scaling.

Pay attention to optical alignment, line length, text density, and readability. Do not make every heading oversized.

## 8. Multiple visual languages

FunaUI must offer several professionally art-directed themes or styles, rather than one forced aesthetic.

Initial style families:

1. **Atelier / Editorial:** warm paper, refined typography, quiet borders, generous whitespace.
2. **Obsidian / Monochrome:** deep charcoal, high contrast, restrained highlights.
3. **Precision / Geometric:** disciplined grid, crisp edges, exact spacing.
4. **Sculpted / Tactile:** physical depth, carefully controlled highlights and shadows.
5. **Organic / Soft:** softer forms and natural motion, without generic bubble styling.
6. **Experimental / Expressive:** unusual interactions, visual play, and motion.
7. **Enterprise / Clear:** dense information layouts with excellent readability and usability.

Each style must have coherent tokens and component examples. Do not simply recolor the same UI and call it a separate design language.

---

# PART III — TECHNICAL ARCHITECTURE

## 9. Technology choices

Use stable, compatible versions at implementation time.

| Area | Preferred technology |
|---|---|
| Language | TypeScript |
| UI framework | React |
| Documentation application | Next.js |
| Styling foundation | CSS variables and modern CSS |
| Utility styling integration | Tailwind CSS compatibility |
| Package manager | pnpm |
| Monorepo | Turborepo |
| Accessible primitives | Custom primitives where justified; Radix UI where useful |
| Motion | CSS first; Motion for advanced interactions |
| Content | MDX |
| Component workbench | Storybook |
| Unit tests | Vitest |
| Browser tests | Playwright |
| Accessibility checks | axe-core |
| Package build | tsup or an appropriate modern build tool |
| Versioning | Changesets |
| CI | GitHub Actions |
| Distribution | npm |

Do not add a dependency merely because it is popular. Document why each significant dependency exists.

## 10. Architectural rules

- Keep design tokens independent from React.
- Keep icon source artwork independent from React.
- Make components independently importable and tree-shakeable.
- Support ESM and TypeScript declarations.
- Support server-side rendering.
- Avoid hydration mismatches.
- Support React Server Components where the component architecture allows it.
- Clearly identify components that require client-side behavior.
- Keep heavy features optional.
- Do not require Tailwind CSS to use the core component library.
- Support plain CSS variables and class customization.
- Use semantic HTML.
- Avoid unnecessary global state.
- Provide controlled and uncontrolled APIs where appropriate.
- Keep package boundaries explicit.
- Document browser support and known limitations.

## 11. Monorepo structure

Start with a practical structure and only create packages when they contain real functionality.

```text
funaui/
├── apps/
│   ├── docs/
│   ├── playground/
│   ├── icon-explorer/
│   └── theme-studio/
│
├── packages/
│   ├── tokens/
│   ├── core/
│   ├── react/
│   ├── icons/
│   ├── animated-icons/
│   ├── motion/
│   ├── themes/
│   ├── hooks/
│   ├── forms/
│   ├── charts/
│   ├── data-table/
│   ├── blocks/
│   └── cli/
│
├── registry/
│   ├── components/
│   ├── experiments/
│   ├── blocks/
│   ├── templates/
│   └── icons/
│
├── tooling/
│   ├── generators/
│   ├── validators/
│   ├── build/
│   └── testing/
│
├── docs/
├── scripts/
├── .github/
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
├── README.md
├── CONTRIBUTING.md
├── SECURITY.md
├── LICENSE
└── PROJECT_STATUS.md
```

Potential npm package names:

- `@funaui/tokens`
- `@funaui/react`
- `@funaui/icons`
- `@funaui/animated-icons`
- `@funaui/motion`
- `@funaui/themes`
- `@funaui/hooks`
- `@funaui/forms`
- `@funaui/charts`
- `@funaui/data-table`
- `@funaui/blocks`
- `@funaui/cli`

Check package-name availability before publishing. Do not claim a package is published until it actually is.

---

# PART IV — COMPONENT ECOSYSTEM

## 12. Standard UI components

Implement components in coherent categories. The list below is a product roadmap, not permission to generate empty files or superficial variants.

### 12.1 Foundation

- Button
- IconButton
- ButtonGroup
- Link
- Badge
- Chip
- Avatar
- AvatarGroup
- Divider
- Separator
- Spinner
- Skeleton
- Progress
- CircularProgress
- Tooltip
- Kbd
- VisuallyHidden
- ScrollArea
- AspectRatio

### 12.2 Forms

- Input
- Textarea
- NumberInput
- PasswordInput
- SearchInput
- OTPInput
- PinInput
- Select
- MultiSelect
- Combobox
- Autocomplete
- AsyncSelect
- Checkbox
- CheckboxGroup
- Radio
- RadioGroup
- Switch
- Toggle
- Slider
- RangeSlider
- DatePicker
- DateRangePicker
- TimePicker
- DateTimePicker
- ColorPicker
- FileUpload
- Dropzone
- Rating
- PhoneInput
- TagsInput
- RichTextInput
- FormField
- FormLabel
- FormDescription
- FormError

Requirements:

- React Hook Form compatibility.
- Zod compatibility.
- Async validation patterns.
- Clear validation states.
- Accessible labels and descriptions.
- Keyboard support.
- Required and optional states.
- Multi-step form examples.
- Server validation error display patterns.

### 12.3 Navigation

- Navbar
- Sidebar
- CollapsibleSidebar
- BottomNavigation
- Breadcrumb
- Tabs
- VerticalTabs
- SegmentedControl
- Pagination
- Stepper
- Menu
- DropdownMenu
- ContextMenu
- NavigationMenu
- CommandMenu
- MegaMenu
- MobileNavigation
- Dock
- FloatingToolbar

### 12.4 Overlays and feedback

- Dialog
- Modal
- Drawer
- Sheet
- AlertDialog
- Popover
- HoverCard
- Tooltip
- Toast
- Notification
- Snackbar
- CommandDialog
- ConfirmationDialog
- Lightbox

Requirements:

- Correct stacking and layering.
- Focus management.
- Escape handling.
- Outside-click behavior where appropriate.
- Nested overlay handling.
- Mobile-friendly behavior.
- Reduced-motion support.

### 12.5 Data display

- Card
- Accordion
- Table
- DataTable
- TreeView
- List
- Timeline
- Calendar
- KanbanBoard
- StatCard
- MetricCard
- DescriptionList
- DataGrid
- ActivityFeed
- UserProfile
- EmptyState
- ErrorState
- LoadingState
- ComparisonTable

DataTable features:

- Sorting.
- Filtering.
- Global search.
- Column visibility.
- Column resizing.
- Row selection.
- Pagination.
- Virtualization for large datasets.
- Custom cells.
- Export integration points.
- Responsive presentation.

### 12.6 Media

- Image
- ImageGallery
- ImageViewer
- VideoPlayer
- AudioPlayer
- MediaPlayer
- Carousel
- SliderGallery
- BeforeAfterSlider
- VideoThumbnail
- AvatarEditor
- ImageCropper
- FilePreview
- PDFViewer

### 12.7 Layout

- Container
- Box
- Stack
- Inline
- Grid
- Flex
- Center
- Group
- Spacer
- Masonry
- SplitPanel
- ResizablePanel
- StickyContainer
- ResponsiveContainer

### 12.8 Charts and visualization

- LineChart
- AreaChart
- BarChart
- HorizontalBarChart
- StackedBarChart
- PieChart
- DonutChart
- RadarChart
- RadialChart
- ScatterChart
- BubbleChart
- FunnelChart
- WaterfallChart
- Heatmap
- Treemap
- Gauge
- Sparkline
- FinancialChart
- CandlestickChart

Provide responsive rendering, tooltips, legends, accessible summaries, custom themes, empty states, and clear data contracts. Keep charting dependencies optional.

---

# PART V — FUNAUI LAB: EXPERIMENTAL INTERFACES

## 13. Purpose

FunaUI Lab is a signature part of the ecosystem.

It is an experimental interface playground containing original, functional interactions that demonstrate exceptional frontend craft.

Do not simply recreate existing experiments from other websites. Use references to understand interaction concepts, then create original implementations and visual treatments.

## 14. Experimental categories

### 14.1 Buttons

- MagneticButton
- TactileButton
- LiquidButton
- MorphingButton
- GooeyButton
- ParticleButton
- GlitchButton
- ShimmerButton
- SpotlightButton
- RippleButton
- ElasticButton
- GradientBorderButton
- HoldToConfirm
- SlideToConfirm
- SplitButton
- PressureButton
- ThreeDButton
- CursorFollowButton
- MagneticIconButton
- AnimatedArrowButton

### 14.2 Loaders

- LogoTraceLoader
- MorphingLoader
- LiquidLoader
- OrbitalLoader
- ParticleLoader
- GradientLoader
- WaveLoader
- TypingLoader
- CircularTextLoader
- CubeLoader
- GridLoader
- DotMatrixLoader
- InfiniteMarqueeLoader
- ShutterLoader
- ElasticLoader

### 14.3 Controls

- DetentKnob
- RotaryDial
- CustomVolumeSlider
- MagneticSlider
- ColorWheel
- CustomToggle
- ThreeDJoystick
- RadialMenu
- CircularMenu
- GestureController
- SwipeControl
- DragHandle
- MagneticDropZone
- InteractiveSwitch
- AnimatedCheckbox
- CustomRadio
- InteractiveRating

### 14.4 Cards

- ThreeDCard
- TiltCard
- SpotlightCard
- GlassCard
- HolographicCard
- FlipCard
- ExpandableCard
- StackCard
- MagneticCard
- ParallaxCard
- RevealCard
- InteractivePlayingCard
- ProductCard
- ProfileCard
- CreditCard
- FloatingCard

### 14.5 Interface experiments

- ReceiptPrinter
- CassettePlayer
- VinylPlayer
- RetroTerminal
- DigitalClock
- AnalogClock
- InteractiveMap
- ContactlessPayment
- AnimatedSignature
- Typewriter
- LiquidCursor
- CustomCursor
- SpotlightReveal
- IridescentFoil
- ScratchCard
- ConfettiInteraction
- ParticleText
- TextScramble
- TextReveal
- InteractiveThermometer
- DigitalCounter
- MorphingLogo

### 14.6 Navigation

- FloatingDock
- AnimatedDock
- MagneticNavigation
- GooeyNavigation
- CircularNavigation
- ExpandableNavigation
- MorphingMenu
- FullscreenMenu
- InteractiveBreadcrumb
- FloatingTabBar
- PillNavigation
- GestureNavigation

### 14.7 Form interactions

- AnimatedForm
- FloatingLabelInput
- ExpandableSearch
- CommandSearch
- OTPAnimation
- PasswordStrength
- InteractiveCheckbox
- MultiStepForm
- DragAndDropForm
- AnimatedFileUpload
- SignaturePad

### 14.8 Tactile and audio interactions

- HapticButton
- SoundButton
- InteractiveKeyboard
- TactileToggle
- MechanicalSwitch
- PianoKey
- SoundVisualizer
- AudioWaveform
- AudioEqualizer

Sound and haptic effects must be optional, respect device capabilities and user preferences, and never be required to complete an action.

## 15. Experiment quality requirements

Each experiment must have:

- A working live preview.
- A clear description.
- A real implementation.
- Source code.
- Installation instructions.
- Customizable properties.
- Responsive behavior.
- Keyboard and accessibility consideration.
- Reduced-motion fallback.
- Performance-conscious implementation.
- A clear statement of browser or device limitations.

Do not publish an experiment as complete if it is only an animation mockup.

---

# PART VI — MOTION SYSTEM

## 16. Motion package

Create a reusable motion package with:

- FadeIn and FadeOut.
- SlideIn and SlideOut.
- ScaleIn and ScaleOut.
- BlurIn and BlurOut.
- SpringAnimation.
- StaggerAnimation.
- RevealAnimation.
- ParallaxAnimation.
- MagneticAnimation.
- MorphAnimation.
- TextAnimation.
- ScrollAnimation.
- ViewportAnimation.
- SharedElementTransition.

Presets:

- Smooth.
- Snappy.
- Bouncy.
- Elastic.
- Gentle.
- Dramatic.
- Mechanical.
- Liquid.
- Spring.
- Cinematic.

Allow configuration of duration, delay, easing, spring parameters, direction, trigger, repeat, and stagger.

Prefer transform and opacity. Avoid unnecessary layout-triggering animation. Honor `prefers-reduced-motion`.

---

# PART VII — ORIGINAL ICON ECOSYSTEM

## 17. Icon vision

Create a recognizable original FunaUI icon language.

Long-term target: 2,000–5,000+ original icons. Do not attempt to generate this entire collection in the first release.

Initial icon categories:

1. General interface.
2. Navigation.
3. Communication.
4. Social media.
5. Technology.
6. Programming.
7. Developer tools.
8. Devices.
9. Cloud and hosting.
10. Security.
11. Finance.
12. Business.
13. E-commerce.
14. Healthcare.
15. Education.
16. Travel.
17. Transportation.
18. Maps and geography.
19. Weather.
20. Nature.
21. Food.
22. Sports.
23. Entertainment.
24. Gaming.
25. Files and documents.
26. Media.
27. Accessibility.
28. Science.
29. Construction.
30. Logistics.

## 18. Icon styles

Develop original, carefully art-directed families:

- Essential.
- Elegant.
- Rounded.
- Sharp.
- Solid.
- Geometric.
- Duotone.
- Minimal.
- Bold.
- Animated.
- Sculpted, as an optional illustrative family.

Do not force every style into one stroke system. Each family needs its own documented visual rules while remaining recognizable as FunaUI artwork.

## 19. Icon production standards

Every icon must have:

- Consistent viewBox conventions.
- Optical alignment.
- Deliberate negative space.
- Carefully designed geometry.
- Appropriate stroke proportions.
- Consistent visual weight within its family.
- Legibility at small sizes.
- Semantic naming.
- Search keywords and category metadata.
- SVG validation.
- Accessible labeling guidance.

Provide:

- SVG source.
- React component export.
- Configurable size.
- Configurable color.
- Stroke customization where appropriate.
- PNG export where useful.
- Animated variants where justified.

Do not simply recolor, rename, or repackage another library's icon artwork. Verify licenses for all third-party assets.

## 20. Icon explorer

Build a dedicated icon explorer with:

- Search by name.
- Search by keyword.
- Category filters.
- Style filters.
- Size preview.
- Color preview.
- Background preview.
- Copy SVG.
- Copy JSX.
- Download SVG.
- Related icons.
- Installation instructions.
- Community suggestion workflow.

Include a professional icon grid and a useful detail panel. The explorer must remain fast with a large collection.

---

# PART VIII — BLOCKS AND TEMPLATES

## 21. Website blocks

Create reusable, responsive website sections.

### Marketing and landing pages

- Hero sections.
- Split hero.
- Video hero.
- Animated hero.
- Product showcase.
- Feature grid.
- Feature comparison.
- Statistics.
- Testimonials.
- Logo cloud.
- Pricing tables.
- FAQ.
- Newsletter.
- CTA sections.
- Integration showcase.
- Process steps.
- Team showcase.
- Customer stories.
- Footer variations.

### SaaS

- SaaS dashboard.
- Analytics dashboard.
- Subscription management.
- Billing history.
- User management.
- API key management.
- Usage statistics.
- Project management.
- Activity log.
- Team collaboration.

### E-commerce

- Product gallery.
- Product details.
- Shopping cart.
- Checkout.
- Product filters.
- Product comparison.
- Reviews.
- Related products.
- Order tracking.
- Wishlist.

### Authentication

- Login.
- Registration.
- Forgot password.
- Reset password.
- Two-factor authentication.
- OTP verification.
- Social login.
- Passkey login.
- Email verification.

### Admin dashboards

- Sidebar layouts.
- Top navigation.
- Dashboard statistics.
- Charts.
- Data tables.
- Filters.
- User management.
- Settings pages.
- Notifications.
- Activity feeds.

### Other sectors

- Blog and editorial.
- News portals.
- Portfolio websites.
- Agency websites.
- Education portals.
- Healthcare portals.
- Documentation websites.
- Community platforms.
- Restaurant websites.
- Travel websites.
- Booking platforms.
- Event websites.
- Real estate websites.

Each block must include preview, code, dependencies, responsive behavior, variants, and customization documentation.

## 22. Complete templates

Develop complete starter projects for:

1. SaaS landing page.
2. SaaS dashboard.
3. Admin dashboard.
4. E-commerce storefront.
5. E-commerce admin.
6. Agency website.
7. Personal portfolio.
8. Developer portfolio.
9. Blog.
10. News portal.
11. Documentation website.
12. School website.
13. Healthcare website.
14. Restaurant website.
15. Travel website.
16. Booking website.
17. Community platform.
18. Project management application.
19. CRM application.
20. Financial dashboard.

Templates must be functional starter projects, not static screenshots. Clearly separate frontend examples from backend functionality that is not included.

---

# PART IX — DESIGN TOKENS AND THEME STUDIO

## 23. Token system

Create semantic tokens for:

- Brand colors.
- Primary and secondary colors.
- Neutral palettes.
- Success, warning, danger, and information.
- Backgrounds and foregrounds.
- Borders and focus rings.
- Typography.
- Font sizes and weights.
- Line heights and letter spacing.
- Spacing.
- Border radius.
- Shadows and elevation.
- Z-index.
- Transitions.
- Breakpoints.

Use semantic tokens instead of hardcoded colors inside components.

Example starting CSS:

```css
:root {
  --fu-background: #ede9df;
  --fu-foreground: #24231f;
  --fu-primary: #b49a70;
  --fu-primary-foreground: #111110;
  --fu-secondary: #d8d1c4;
  --fu-muted: #777873;
  --fu-border: #cfc8bb;
  --fu-radius: 0.5rem;
}

[data-theme="dark"] {
  --fu-background: #111110;
  --fu-foreground: #ede9df;
  --fu-primary: #b49a70;
  --fu-primary-foreground: #111110;
  --fu-secondary: #24231f;
  --fu-muted: #aaa69d;
  --fu-border: #34332f;
}
```

These are initial examples. Validate contrast and finalize the system.

## 24. Theme Studio

Build a visual theme editor that allows users to:

- Choose a design language.
- Customize primary and neutral colors.
- Change typography.
- Adjust spacing.
- Adjust radius.
- Adjust shadows.
- Preview components live.
- Switch light and dark modes.
- Export CSS variables.
- Export JSON tokens.
- Download a theme configuration.

The exported configuration must be usable by the actual FunaUI packages.

---

# PART X — DOCUMENTATION, PLAYGROUND, AND REGISTRY

## 25. Documentation website

Build a polished documentation platform with:

```text
/
├── Overview
├── Getting Started
├── Installation
├── Design Principles
├── Components
│   ├── Foundation
│   ├── Forms
│   ├── Navigation
│   ├── Overlays
│   ├── Data Display
│   ├── Media
│   └── Layout
├── Lab
├── Motion
├── Icons
├── Blocks
├── Templates
├── Themes
├── Hooks
├── Utilities
├── CLI
├── Accessibility
├── Migration Guides
├── Contributing
└── API Reference
```

Every component page must include:

1. Name and concise description.
2. Interactive preview.
3. Installation command.
4. Import statement.
5. Basic example.
6. Advanced example.
7. Variants and sizes.
8. Properties/API reference.
9. Accessibility guidance.
10. Responsive behavior.
11. Source code.
12. Related components.

Provide Preview, Code, API, and Accessibility tabs where useful.

## 26. Interactive playground

Allow visitors to customize components without installing FunaUI.

Features:

- Live rendering.
- Editable properties.
- Color controls.
- Size controls.
- Animation controls.
- Theme switching.
- Background customization.
- Responsive viewport preview.
- Code generation.
- Copy code.
- Reset.
- Shareable configuration URLs.

The preview must update immediately as supported properties change.

Do not execute arbitrary untrusted code unsafely. Use controlled examples and an appropriate sandbox if user-authored code execution is introduced.

## 27. Component registry

The registry is a core product feature.

Developers should be able to install individual components, experiments, blocks, and templates.

Example target commands:

```bash
npx funaui init
npx funaui add button
npx funaui add dialog
npx funaui add magnetic-button
npx funaui add holographic-card
npx funaui add-block pricing-section
npx funaui add-block saas-hero
npx funaui create saas-dashboard
```

These commands are target behavior, not claims that they already work.

Registry requirements:

- Versioned component metadata.
- Dependency declarations.
- File manifests.
- Framework and styling compatibility checks.
- Source-code copying where appropriate.
- Package installation where appropriate.
- Interactive component selection.
- Theme setup.
- Import alias configuration.
- Dry-run mode.
- Clear error messages.
- Safe file handling.

Do not overwrite user files without explicit confirmation.

## 28. CLI

The CLI must detect:

- Project framework.
- TypeScript configuration.
- Package manager.
- Styling setup.
- Existing FunaUI configuration.
- Import aliases.

Provide clear prompts, dry-run behavior, dependency installation, component selection, theme initialization, and actionable errors.

---

# PART XI — QUALITY, TESTING, AND GOVERNANCE

## 29. Accessibility

Target WCAG 2.2 AA.

Verify:

- Keyboard navigation.
- Semantic HTML.
- Screen reader names and descriptions.
- Focus visibility.
- Contrast.
- Form labels.
- Dialog focus management.
- Reduced-motion behavior.
- Touch target usability.
- Error identification and announcements.

Do not use color alone to communicate state.

## 30. Performance

- Tree-shake packages.
- Keep base components lightweight.
- Lazy-load heavy features.
- Avoid unnecessary dependencies.
- Avoid layout shifts.
- Optimize SVGs.
- Use transform and opacity for animation where appropriate.
- Avoid unnecessary re-renders.
- Keep charting and editor integrations optional.
- Measure bundle size and publish meaningful budgets.

## 31. Browser and device testing

Test current stable versions of:

- Chrome.
- Firefox.
- Safari.
- Edge.

Test:

- Desktop.
- Tablet.
- Mobile.
- Keyboard-only use.
- Reduced motion.
- Light and dark themes.

## 32. Testing standards

Use:

- Unit tests.
- Integration tests.
- Browser tests.
- Accessibility tests.
- Visual regression tests.
- Type checking.
- Linting.
- Production build verification.

A component is not production-ready merely because it renders.

## 33. Open-source governance

Include:

- MIT license for original code.
- Separate asset and dependency license records.
- README.
- CONTRIBUTING.md.
- CODE_OF_CONDUCT.md.
- SECURITY.md.
- CHANGELOG.md.
- GitHub issue templates.
- Pull request templates.
- Release workflow.
- Versioning strategy.
- Dependency license inventory.

Do not claim that third-party assets are MIT licensed unless their actual licenses permit it.

---

# PART XII — DOCUMENTATION WEBSITE ART DIRECTION

## 34. Website experience

The documentation website must feel like a premium design publication and interactive design studio.

It should not look like a generic SaaS landing-page template.

Create a distinctive editorial homepage.

### Navigation

- Components.
- Icons.
- Motion.
- Lab.
- Blocks.
- Templates.
- Studio.
- Documentation search.
- Theme control.
- GitHub link.

### Hero direction

Eyebrow:

`FUNAUI / DIGITAL CRAFT & DESIGN SYSTEMS`

Headline:

**Interfaces, elevated.**

Supporting copy:

"A meticulously crafted open-source collection of components, icons and interactions for those who believe every detail matters."

Primary actions:

- Explore Components.
- Explore FunaUI Lab.
- Browse Icons.
- GitHub.

Use excellent typography, thoughtful spacing, and a real interactive component showcase.

### Homepage sections

1. Hero and signature interaction.
2. Selected components.
3. Experimental Lab.
4. Original icon collection.
5. Motion and interactions.
6. Website blocks.
7. Themes and customization.
8. Developer experience.
9. Contribution and community.
10. Footer.

Use varied editorial compositions. Avoid repeating identical card grids in every section.

Do not fabricate stars, downloads, users, contributors, testimonials, or adoption metrics. Show genuine data only when available.

---

# PART XIII — IMPLEMENTATION ROADMAP

## 35. Phase 0: Audit and plan

Deliver:

- Workspace audit.
- `IMPLEMENTATION_PLAN.md`.
- `ARCHITECTURE.md`.
- `PROJECT_STATUS.md`.
- Package dependency map.
- Initial visual direction.
- Release scope.
- Technical risks.

Do not begin a large implementation until the architecture is coherent.

## 36. Phase 1: Foundation

- Establish brand identity.
- Define initial design tokens.
- Create monorepo.
- Configure pnpm and Turborepo.
- Configure build tooling.
- Establish package conventions.
- Set up linting and type checking.
- Establish test infrastructure.
- Create documentation foundation.
- Add CI.

**Acceptance:** clean installation, development startup, test command, type check, and production build all work.

## 37. Phase 2: Core components

Start with approximately 40–60 carefully selected, production-quality components.

Prioritize:

- Button.
- IconButton.
- Input.
- Textarea.
- Select.
- Checkbox.
- RadioGroup.
- Switch.
- Slider.
- Card.
- Badge.
- Avatar.
- Tooltip.
- Popover.
- Dialog.
- Drawer.
- DropdownMenu.
- Tabs.
- Accordion.
- Breadcrumb.
- Pagination.
- Toast.
- Skeleton.
- Progress.
- Table.
- FormField.
- Container.
- Stack.
- Grid.
- Separator.

Expand only after these components have coherent APIs, tests, and documentation.

## 38. Phase 3: Experimental Lab

Start with 15–20 exceptional experiments:

- Magnetic Button.
- Tactile Button.
- Liquid Button.
- Morphing Button.
- Hold to Confirm.
- Receipt Printer.
- Cassette Player.
- Magnetic Drop Zone.
- Holographic Card.
- Animated Signature.
- Logo Trace Loader.
- Detent Knob.
- Iridescent Foil.
- Interactive Playing Cards.
- Contactless Payment.

Each must be original, functional, documented, and tested.

## 39. Phase 4: Icon ecosystem

- Define icon specifications.
- Establish original artwork guidelines.
- Create initial 200–300 original icons.
- Develop SVG build pipeline.
- Build icon explorer.
- Add search and export.
- Publish the icon package when ready.

## 40. Phase 5: Motion

- Motion primitives.
- Animation presets.
- Scroll animations.
- Text animations.
- Interactive transitions.
- Reduced-motion support.

## 41. Phase 6: Blocks and templates

Start with a small but excellent selection across:

- SaaS.
- E-commerce.
- Portfolio.
- Agency.
- Admin dashboard.
- Blog.
- Authentication.

Add more categories after the registry and documentation workflows are reliable.

## 42. Phase 7: Documentation and playground

- Complete component documentation.
- Interactive previews.
- Property controls.
- Code copying.
- Theme Studio.
- Search.
- Icon explorer.
- Playground.
- Responsive preview.

## 43. Phase 8: CLI and release

- CLI.
- Registry.
- Package publishing.
- Changesets.
- CI/CD.
- Release documentation.
- Installation verification.

## 44. Phase 9: Ecosystem expansion

Explore Vue, Svelte, Angular, React Native, Flutter, Figma resources, and community submissions.

Do not claim framework support until it has a maintained implementation and test suite.

---

# PART XIV — DEFINITION OF DONE

## 45. Feature completion criteria

A component or feature can be marked complete only when:

- Implementation exists.
- API is documented.
- Preview works.
- Responsive behavior is checked.
- Keyboard behavior is checked.
- Accessibility has been tested.
- Reduced-motion behavior is considered.
- Unit or integration tests exist.
- Type checking passes.
- Build passes.
- Dependencies are documented.
- Known limitations are recorded.

## 46. Release readiness

Before the first public release:

- Fresh clone installation works.
- All published package builds pass.
- Documentation examples work.
- CLI commands work in a sample project.
- Registry files install correctly.
- License information is present.
- CI passes.
- No critical accessibility or security issues are known.
- Package metadata and versioning are correct.

---

# PART XV — IMMEDIATE EXECUTION INSTRUCTIONS

## 47. Start now

Your first actions must be:

1. Inspect the current workspace.
2. Report whether it is empty or contains an existing project.
3. Create `IMPLEMENTATION_PLAN.md`.
4. Create `ARCHITECTURE.md`.
5. Create `PROJECT_STATUS.md`.
6. Define the first-release package boundaries.
7. Establish the monorepo.
8. Implement the FunaUI design tokens.
9. Build the documentation shell with the premium visual direction.
10. Implement the first production-quality components.
11. Add a real interactive preview.
12. Add tests and verify the build.

After that, continue through the roadmap.

Do not spend the entire implementation session polishing a landing page. The library is the product.

## 48. Final creative and engineering direction

FunaUI should feel like a premium creative instrument for developers.

Its quality should be visible in:

- The silhouette of an icon.
- The spacing of a button.
- The rhythm of a page.
- The movement of a transition.
- The precision of a form.
- The composition of a block.
- The clarity of its documentation.
- The simplicity of its installation.

Do not imitate luxury through decoration. Achieve it through restraint, originality, precision, usability, and craft.

**FunaUI — Interfaces, elevated.**

Build a genuine open-source ecosystem with the visual ambition of a world-class design studio and the engineering discipline of a mature software project.
