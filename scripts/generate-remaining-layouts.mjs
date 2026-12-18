#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, "layouts.manifest.json"), "utf8"),
);

function toPascal(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

function toTitle(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

const domainCopy = {
  features: {
    eyebrow: "Architectural Craft",
    headline: "Built for enduring visual clarity",
    lead: "Every layout pairs semantic design tokens with keyboard-accessible primitives.",
    cards: [
      { k: "01 · Tokens", v: "Zero hardcoded colors across light, dark, and liquid glass." },
      { k: "02 · Typography", v: "Newsreader editorial headings paired with Plus Jakarta Sans." },
      { k: "03 · Motion", v: "Subtle spring curves that respect prefers-reduced-motion." },
    ],
  },
  pricing: {
    eyebrow: "Membership & Licensing",
    headline: "Transparent tiers for studios and maisons",
    lead: "Scale from independent creative ateliers to multi-brand enterprise design systems.",
    cards: [
      { k: "Atelier · $49/mo", v: "Complete token system, 1,120 icons, and 120 components." },
      { k: "Maison · $149/mo", v: "Full layout library, Figma sync, and team seats." },
      { k: "Private · Custom", v: "Dedicated design engineer and bespoke theme architecture." },
    ],
  },
  testimonials: {
    eyebrow: "Client Perspectives",
    headline: "Trusted by discerning product teams",
    lead: "How design directors and engineering leads ship calmer flagship experiences.",
    cards: [
      { k: "Claire Beaumont · Geneva", v: "“FunaUI gave our horology configurator the quiet precision of a printed catalogue.”" },
      { k: "Kenji Takahashi · Kyoto", v: "“Zero runtime bloat, impeccable dark surfaces, and effortless WCAG compliance.”" },
      { k: "Elena Rossi · Milan", v: "“Our checkout conversion rose 18% after adopting the two-column atelier layout.”" },
    ],
  },
  cta: {
    eyebrow: "Private Access",
    headline: "Begin your flagship build today",
    lead: "Install the core package or explore live templates in the interactive atelier.",
    cards: [
      { k: "Instant Setup", v: "Run npx funaui init to scaffold tokens and components." },
      { k: "Live Sandbox", v: "Test every variant across 375px to 1440px viewports." },
      { k: "MIT Licensed", v: "Open-source foundation built for commercial longevity." },
    ],
  },
  footer: {
    eyebrow: "Maison Directory",
    headline: "FunaUI Design System",
    lead: "Geneva · Paris · Tokyo · New York — Architectural interfaces for the modern web.",
    cards: [
      { k: "Ecosystem", v: "Components · Icons · Motion · Themes · CLI" },
      { k: "Documentation", v: "Tokens · Accessibility · Migration · Changelog" },
      { k: "Legal", v: "MIT License · Security Policy · Brand Guidelines" },
    ],
  },
  header: {
    eyebrow: "Navigation Architecture",
    headline: "Refined mastheads and floating docks",
    lead: "Adaptive headers with command search, mega menus, and mobile drawer fallbacks.",
    cards: [
      { k: "Collections", v: "Seasonal editions and curated capsules" },
      { k: "Atelier", v: "Bespoke commissions and material archive" },
      { k: "Concierge", v: "Private appointments and client services" },
    ],
  },
  gallery: {
    eyebrow: "Curated Plates",
    headline: "Editorial lookbooks & architectural studies",
    lead: "Concentric bento framing and balanced negative space for high-resolution photography.",
    cards: [
      { k: "Plate I · Travertine", v: "Honed limestone surfaces and natural daylight study." },
      { k: "Plate II · Obsidian", v: "Brushed anodized aluminum and warm champagne trim." },
      { k: "Plate III · Silk", v: "Drape geometry and fine-grain textile macro." },
    ],
  },
  "dashboard-shells": {
    eyebrow: "Executive Console",
    headline: "Operational clarity without visual noise",
    lead: "Structured sidebars, KPI tiles, and live activity streams calibrated for daily focus.",
    cards: [
      { k: "Net Portfolio", v: "$14.8M · +6.4% Quarter-over-Quarter" },
      { k: "Active Mandates", v: "32 Client Accounts · 100% SLA" },
      { k: "Settlement Queue", v: "4 Pending Wires · Dual-Custody Verified" },
    ],
  },
  "auth-pages": {
    eyebrow: "Private Access",
    headline: "Sign in to your FunaUI Atelier",
    lead: "Protected by passkey biometrics, hardware keys, and zero-trust session policies.",
    cards: [
      { k: "Passkey Ready", v: "Authenticate with Face ID, Touch ID, or YubiKey." },
      { k: "Two-Factor TOTP", v: "6-digit time-based verification with recovery vault." },
      { k: "Audit Trail", v: "Every device authorization logged with IP & timestamp." },
    ],
  },
  "product-pages": {
    eyebrow: "Flagship Edition",
    headline: "Chronographe Calibre IX — Titanium",
    lead: "40mm Grade 5 brushed titanium case, sapphire exhibition back, 72-hour power reserve.",
    cards: [
      { k: "Reference", v: "FN-2026-IX · Numbered Edition of 250" },
      { k: "Materials", v: "Grade 5 Titanium · Champagne Gold Hands" },
      { k: "Delivery", v: "Insured white-glove courier within 48 hours" },
    ],
  },
  checkout: {
    eyebrow: "Private Acquisition",
    headline: "Complete your order",
    lead: "Complimentary insured delivery, bespoke gift wrapping, and instant digital provenance.",
    cards: [
      { k: "Subtotal", v: "$4,850.00 · Complimentary Atelier Packaging" },
      { k: "Shipping", v: "White-Glove Courier · Insured" },
      { k: "Settlement", v: "Apple Pay, Metal Card, or Wire Escrow" },
    ],
  },
  blog: {
    eyebrow: "The FunaUI Journal",
    headline: "Essays on digital craft and typography",
    lead: "Long-form notes on optical spacing, accessible motion, and luxury design systems.",
    cards: [
      { k: "Issue 14 · 8 min read", v: "Why Hairline Borders Outlast Heavy Drop Shadows" },
      { k: "Issue 13 · 6 min read", v: "Designing a 1,120-Icon System on a 24px Grid" },
      { k: "Issue 12 · 11 min read", v: "Calibrating Liquid Glass for Light and Dark Modes" },
    ],
  },
  about: {
    eyebrow: "Our Heritage",
    headline: "Founded on architectural restraint",
    lead: "An independent collective of systems engineers, typographers, and interaction designers.",
    cards: [
      { k: "2024 · Geneva", v: "First token specification and Newsreader pairing published." },
      { k: "2025 · Paris", v: "Experimental Interaction Lab and 24px icon grid launched." },
      { k: "2026 · Global", v: "Open-source ecosystem serving thousands of product teams." },
    ],
  },
  contact: {
    eyebrow: "Concierge & Inquiries",
    headline: "Speak with our private studio",
    lead: "Arrange a private salon viewing, enterprise licensing review, or press briefing.",
    cards: [
      { k: "Geneva Salon", v: "Rue du Rhône 42 · Mon–Sat 10:00–19:00 CET" },
      { k: "Press & Media", v: "press@funaui.dev · Embargoed kits available" },
      { k: "Client Desk", v: "+41 22 555 0194 · Dedicated concierge response" },
    ],
  },
};

function buildLayoutSource(entry) {
  const { name, category } = entry;
  const pascal = toPascal(name);
  const title = toTitle(name);
  const copy = domainCopy[category] ?? domainCopy.features;
  const defaultVariant =
    name.includes("obsidian") ? "obsidian-gold" : name.includes("glass") ? "liquid-glass" : "atelier-ivory";

  return `import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@funaui/react";
import { AtelierNavbar } from "../../components/navigation/atelier-navbar";
import type { LayoutVariant } from "../hero/hero-editorial-serif";
import "../layouts.css";

export interface ${pascal}Props {
  variant?: LayoutVariant;
}

export function ${pascal}({ variant = "${defaultVariant}" }: ${pascal}Props) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const items = ${JSON.stringify(copy.cards, null, 4)};

  return (
    <section
      className="fu-layout fu-layout-fade"
      data-variant={variant}
      aria-label="${title}"
    >
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        ${
          category === "header" || category === "dashboard-shells"
            ? `<AtelierNavbar
          brand="${title}"
          variant={variant === "obsidian-gold" ? "obsidian" : variant === "liquid-glass" ? "glass" : "outline"}
          items={[
            { id: "overview", label: "Overview" },
            { id: "collection", label: "Collection" },
            { id: "concierge", label: "Concierge" },
          ]}
          action={<Button size="sm">Open</Button>}
        />`
            : ""
        }

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ maxWidth: "46rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.65rem", flexWrap: "wrap" }}>
              <Badge variant="outline">${title}</Badge>
              <span className="fu-layout-eyebrow">${copy.eyebrow}</span>
            </div>
            <h2 className="fu-layout-display" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}>
              ${copy.headline}
            </h2>
            <p className="fu-layout-lead" style={{ marginTop: "0.75rem" }}>
              ${copy.lead}
            </p>
          </div>
          <Button variant={variant === "obsidian-gold" ? "outline" : "default"}>
            Explore ${toTitle(category)}
          </Button>
        </div>

        <Separator />

        <div className="fu-layout-grid-3">
          {items.map((item, idx) => (
            <Card
              key={item.k}
              style={{
                borderColor: selectedIdx === idx ? "var(--fu-accent)" : undefined,
                transition: "border-color var(--fu-duration-fast) var(--fu-ease-standard)",
              }}
            >
              <CardHeader>
                <span className="fu-layout-eyebrow">{item.k}</span>
                <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.25rem", marginTop: "0.4rem" }}>
                  {item.k.split(" · ")[0]}
                </CardTitle>
              </CardHeader>
              <CardContent style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <p style={{ margin: 0, color: "var(--fu-muted-foreground)", lineHeight: 1.6, fontSize: "0.92rem" }}>
                  {item.v}
                </p>
                <div>
                  <Button
                    size="sm"
                    variant={selectedIdx === idx ? "default" : "ghost"}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    {selectedIdx === idx ? "Selected" : "Select"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
`;
}

let created = 0;
for (const entry of manifest.layouts) {
  const dir = path.join(rootDir, "layouts", entry.category);
  const filePath = path.join(dir, `${entry.name}.tsx`);
  if (fs.existsSync(filePath)) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, buildLayoutSource(entry));
  created += 1;
}

console.log(`Generated ${created} remaining layouts.`);
