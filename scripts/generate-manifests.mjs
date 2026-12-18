import fs from "node:fs";

const componentGroups = {
  navigation: [
    "atelier-navbar", "glass-floating-dock", "obsidian-sidebar", "collapsible-rail",
    "editorial-breadcrumb", "champagne-tabs", "vertical-index-tabs", "segmented-pill-bar",
    "pagination-minimal", "gold-ring-stepper", "mega-menu-glass", "mobile-drawer-nav",
  ],
  forms: [
    "atelier-input", "floating-label-field", "luxury-textarea", "currency-amount-input",
    "password-reveal-input", "otp-pin-grid", "searchable-combobox", "multi-select-chips",
    "tactile-checkbox", "glowing-pill-switch", "champagne-range-slider", "dropzone-folio",
  ],
  "data-display": [
    "gallery-bento-card", "metallic-vip-card", "holographic-tilt-card", "editorial-accordion",
    "luxury-data-table", "kpi-metric-tile", "activity-timeline", "collection-progress-list",
    "luxury-leaderboard", "description-ledger", "avatar-monogram-group", "empty-atelier-state",
  ],
  feedback: [
    "glass-toast-banner", "obsidian-alert-bar", "radial-gauge-ring", "champagne-progress-bar",
    "logo-trace-spinner", "shimmer-skeleton-card", "inline-validation-note", "hold-to-confirm-guard",
    "live-status-pulse", "upload-progress-pill", "quota-meter-ring", "system-health-badge",
  ],
  overlays: [
    "obsidian-dialog-modal", "liquid-glass-sheet", "slide-over-drawer", "destructive-confirm-dialog",
    "command-palette-k", "frosted-popover", "user-hover-card", "optical-tooltip",
    "media-lightbox-viewer", "context-action-menu", "dropdown-gold-trim", "announcement-modal",
  ],
  commerce: [
    "product-atelier-card", "product-gallery-zoom", "variant-swatch-picker", "luxury-cart-drawer",
    "checkout-summary-card", "order-tracking-stepper", "wishlist-bookmark-pill", "price-comparison-row",
    "review-rating-card", "promo-voucher-input", "size-guide-matrix", "stock-scarcity-badge",
  ],
  media: [
    "responsive-art-image", "masonry-media-grid", "video-atelier-player", "vinyl-audio-player",
    "cassette-deck-widget", "before-after-reveal", "avatar-crop-studio", "pdf-dossier-viewer",
    "carousel-editorial", "waveform-visualizer", "video-thumbnail-play", "lightbox-filmstrip",
  ],
  marketing: [
    "serif-hero-badge", "feature-bento-tile", "pricing-tier-glass", "testimonial-quote-card",
    "logo-cloud-monochrome", "stat-highlight-row", "newsletter-champagne-bar", "faq-accordion-list",
    "cta-obsidian-banner", "integration-orbit-card", "team-portrait-card", "press-mention-strip",
  ],
  dashboard: [
    "analytics-sparkline-card", "revenue-area-chart", "shift-coverage-donut", "fintech-wallet-card",
    "crm-task-row", "calendar-week-strip", "notification-feed-item", "api-key-token-row",
    "billing-invoice-row", "usage-quota-bar", "quick-action-grid", "audit-log-entry",
  ],
  auth: [
    "split-glass-login", "registration-atelier-form", "forgot-password-card", "reset-password-card",
    "two-factor-totp-card", "passkey-biometric-prompt", "social-oauth-buttons", "email-verification-state",
    "magic-link-sent-card", "session-lock-screen", "device-trust-banner", "role-invite-card",
  ],
};

const components = [];
for (const [category, names] of Object.entries(componentGroups)) {
  for (const name of names) {
    components.push({
      name,
      category,
      variants: ["outline", "obsidian", "champagne", "glass"],
      states: ["default", "hover", "focus", "active", "disabled", "loading"],
    });
  }
}

fs.writeFileSync(
  "components.manifest.json",
  JSON.stringify(
    {
      version: "1.0.0",
      spec: "funaui.spec.md",
      styleRules: {
        goldAccent: "#C9A96E",
        charcoal: "#1A1A1A",
        typography: ["Newsreader", "Plus Jakarta Sans", "JetBrains Mono"],
      },
      total: components.length,
      groups: Object.keys(componentGroups),
      components,
    },
    null,
    2,
  ) + "\n",
);

const layoutGroups = {
  hero: [
    "hero-editorial-serif", "hero-split-atelier", "hero-liquid-glass", "hero-obsidian-showcase",
    "hero-video-backdrop", "hero-minimal-monogram", "hero-luxury-lookbook", "hero-product-launch",
  ],
  features: [
    "features-bento-asymmetric", "features-three-column-hairline", "features-editorial-numbered", "features-glass-cards",
    "features-interactive-tabs", "features-comparison-matrix", "features-timeline-craft", "features-icon-grid",
  ],
  pricing: [
    "pricing-glass-three-tier", "pricing-obsidian-gold", "pricing-annual-toggle", "pricing-enterprise-split",
    "pricing-minimal-cards", "pricing-usage-calculator", "pricing-feature-table", "pricing-concierge-retainer",
  ],
  testimonials: [
    "testimonials-editorial-quote", "testimonials-three-up-cards", "testimonials-portrait-split", "testimonials-marquee-strip",
    "testimonials-case-study-card", "testimonials-press-wall", "testimonials-rating-grid", "testimonials-video-story",
  ],
  cta: [
    "cta-obsidian-champagne", "cta-liquid-glass-pill", "cta-split-newsletter", "cta-minimal-hairline",
    "cta-private-access", "cta-concierge-booking", "cta-app-download", "cta-floating-banner",
  ],
  footer: [
    "footer-atelier-four-col", "footer-minimal-single-row", "footer-obsidian-newsletter", "footer-editorial-index",
    "footer-glass-floating", "footer-luxury-maison", "footer-compact-legal", "footer-multi-region",
  ],
  header: [
    "header-floating-glass-dock", "header-editorial-masthead", "header-mega-menu-services", "header-minimal-monogram",
    "header-commerce-search", "header-obsidian-sticky", "header-split-cta", "header-transparent-hero",
  ],
  gallery: [
    "gallery-bento-concentric", "gallery-masonry-editorial", "gallery-lookbook-grid", "gallery-horizontal-filmstrip",
    "gallery-lightbox-showcase", "gallery-architectural-plates", "gallery-watch-macro", "gallery-before-after",
  ],
  "dashboard-shells": [
    "dashboard-obsidian-wealth", "dashboard-liquid-glass-ai", "dashboard-ivory-atelier", "dashboard-emerald-crm",
    "dashboard-clinical-roster", "dashboard-store-analytics", "dashboard-team-bento", "dashboard-executive-summary",
  ],
  "auth-pages": [
    "auth-split-espresso-glass", "auth-minimal-ivory", "auth-obsidian-vault", "auth-passkey-biometric",
    "auth-two-factor-pin", "auth-onboarding-stepper", "auth-invitation-accept", "auth-session-timeout",
  ],
  "product-pages": [
    "product-luxury-flagship", "product-horology-spec", "product-fashion-editorial", "product-jewelry-loupe",
    "product-split-gallery-buy", "product-configurator-swatch", "product-limited-edition", "product-digital-license",
  ],
  checkout: [
    "checkout-two-col-atelier", "checkout-glass-summary", "checkout-express-apple-pay", "checkout-stepped-concierge",
    "checkout-order-confirmed", "checkout-subscription-upgrade", "checkout-gift-wrapping", "checkout-wire-escrow",
  ],
  blog: [
    "blog-editorial-journal", "blog-article-reading-view", "blog-magazine-grid", "blog-author-dossier",
    "blog-featured-essay", "blog-archive-index", "blog-newsletter-issue", "blog-podcast-notes",
  ],
  about: [
    "about-maison-heritage", "about-design-philosophy", "about-leadership-portraits", "about-atelier-workshop",
    "about-sustainability-pledge", "about-timeline-milestones", "about-press-kit", "about-careers-studio",
  ],
  contact: [
    "contact-concierge-desk", "contact-split-map-form", "contact-private-appointment", "contact-press-inquiries",
    "contact-boutique-locator", "contact-support-triage", "contact-vip-hotline", "contact-minimal-card",
  ],
};

const layouts = [];
for (const [category, names] of Object.entries(layoutGroups)) {
  for (const name of names) {
    layouts.push({
      name,
      category,
      variants: ["atelier-ivory", "obsidian-gold", "liquid-glass"],
      responsive: ["desktop", "tablet", "mobile"],
    });
  }
}

fs.writeFileSync(
  "layouts.manifest.json",
  JSON.stringify(
    {
      version: "1.0.0",
      spec: "funaui.spec.md",
      styleRules: {
        goldAccent: "#C9A96E",
        charcoal: "#1A1A1A",
        typography: ["Newsreader", "Plus Jakarta Sans", "JetBrains Mono"],
      },
      total: layouts.length,
      groups: Object.keys(layoutGroups),
      layouts,
    },
    null,
    2,
  ) + "\n",
);

console.log("components.manifest.json total:", components.length);
console.log("layouts.manifest.json total:", layouts.length);
