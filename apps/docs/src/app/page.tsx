"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Badge, Button, Stack, useToast } from "@funaui/react";
import {
  DetentKnob,
  FloatingDock,
  GlassCard,
  GlassPricingGrid,
  GlowingSlider,
  GoldStepper,
  HoldToConfirm,
  HolographicCard,
  LiquidGlassBubble,
  LogoTraceLoader,
  LuxuryLeaderboard,
  MagneticButton,
  MetallicVipCard,
  ReceiptPrinter,
  TactileButton,
} from "@funaui/lab";
import { Icon } from "@funaui/icons";

export default function HomePage() {
  const { toast } = useToast();
  const [knobValue, setKnobValue] = useState(65);
  const [copiedCmd, setCopiedCmd] = useState(false);

  const handleCopyInstall = () => {
    navigator.clipboard?.writeText("npx funaui init");
    setCopiedCmd(true);
    toast({ title: "Copied to clipboard", description: "npx funaui init", variant: "success" });
    setTimeout(() => setCopiedCmd(false), 1800);
  };

  return (
    <Stack gap="3.75rem">
      {/* Architectural Editorial Hero */}
      <header
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          paddingTop: "0.75rem",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <Badge>FunaUI Atelier · v2.0</Badge>
          <span
            className="fu-eyebrow"
            style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}
          >
            1,120 Icons · 120 Components · 120 Layouts
          </span>
        </div>

        <h1
          className="fu-display-serif"
          style={{
            margin: 0,
            fontSize: "clamp(2.5rem, 5.2vw, 4.1rem)",
            lineHeight: 1.04,
            letterSpacing: "-0.03em",
            maxWidth: "46rem",
          }}
        >
          Build beautifully.{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>
            Interact naturally.
          </span>
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: "1.025rem",
            lineHeight: 1.65,
            color: "var(--fu-muted-foreground)",
            maxWidth: "38rem",
          }}
        >
          An architectural open-source UI/UX ecosystem crafted with warm ivory, deep obsidian,
          champagne gold, and Apple Liquid Glass surfaces — engineered for WCAG 2.2 AA
          accessibility and tactile precision.
        </p>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "1rem",
            flexWrap: "wrap",
            paddingTop: "0.35rem",
          }}
        >
          <Stack direction="row" gap="0.6rem" wrap>
            <Link href="/components">
              <Button size="lg">Explore Components</Button>
            </Link>
            <Link href="/lab">
              <Button variant="outline" size="lg">Experimental Lab</Button>
            </Link>
            <Link href="/templates">
              <Button variant="ghost" size="lg">Templates</Button>
            </Link>
            <a href="https://github.com/siyamex/FunaUI" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="lg" rightIcon={<Icon name="external-link" size={14} />}>
                GitHub
              </Button>
            </a>
          </Stack>

          <button
            type="button"
            onClick={handleCopyInstall}
            aria-label="Copy install command npx funaui init"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              padding: "0.55rem 0.95rem",
              borderRadius: "var(--fu-radius-full)",
              border: "1px solid var(--fu-border)",
              background: "var(--fu-surface-elevated)",
              color: "var(--fu-foreground)",
              fontFamily: "var(--fu-font-mono)",
              fontSize: "0.78rem",
              cursor: "pointer",
            }}
          >
            <span style={{ color: "var(--fu-accent)" }}>$</span>
            <span>npx funaui init</span>
            <span style={{ color: "var(--fu-muted-foreground)", fontSize: "0.7rem" }}>
              {copiedCmd ? "Copied" : "Copy"}
            </span>
          </button>
        </div>
      </header>

      <hr style={{ border: "none", borderTop: "1px solid var(--fu-border)", margin: 0 }} />

      {/* Concentric Bento Specimen Gallery */}
      <section aria-label="Interactive component gallery" style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <div className="fu-eyebrow">Interactive Atelier</div>
            <h2 className="fu-display-serif" style={{ margin: "0.25rem 0 0", fontSize: "1.75rem" }}>
              Live Tactile &amp; Glass Specimens
            </h2>
          </div>
          <Link href="/playground" style={{ fontSize: "0.825rem", color: "var(--fu-accent)", fontWeight: 500 }}>
            Open Playground →
          </Link>
        </div>

        <div className="fu-bento-tray docs-bento-3">
          {/* Lead Full-Width Specimen: Apple Liquid Glass */}
          <div className="fu-gallery-card docs-bento-span-full">
            <div
              className="fu-specimen-stage docs-canvas-glass"
              style={{ minHeight: "16rem", padding: "1.75rem" }}
            >
              <div
                style={{
                  width: "100%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "1.5rem",
                  flexWrap: "wrap",
                }}
              >
                <GlassCard style={{ maxWidth: "24rem", padding: "1.25rem 1.35rem" }}>
                  <div style={{ fontSize: "0.95rem", fontWeight: 600, color: "#ffffff", marginBottom: "0.3rem" }}>
                    Liquid Glass Surface
                  </div>
                  <p style={{ margin: "0 0 0.9rem", fontSize: "0.8rem", color: "rgba(237,233,223,0.85)", lineHeight: 1.55 }}>
                    1px specular rim gradient mask, 22px saturated blur, and pointer reflection.
                  </p>
                  <Button treatment="glass" size="sm">Glass Action</Button>
                </GlassCard>

                <FloatingDock
                  items={[
                    { id: "home", label: "Home", icon: <Icon name="home" size={17} />, onClick: () => toast({ title: "Dock: Home" }) },
                    { id: "layers", label: "Components", icon: <Icon name="layers" size={17} />, onClick: () => toast({ title: "Dock: Components" }) },
                    { id: "sparkle", label: "Lab", icon: <Icon name="sparkle" size={17} />, onClick: () => toast({ title: "Dock: Lab" }) },
                    { id: "palette", label: "Studio", icon: <Icon name="palette" size={17} />, onClick: () => toast({ title: "Dock: Studio" }) },
                  ]}
                />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>Apple Liquid Glass &amp; Dock</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.78rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Specular rim lighting, saturated translucency, and proximity dock magnification.
              </p>
            </div>
          </div>

          {/* Specimen 1: Tactile Button */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage">
              <TactileButton sound>Press Keycap</TactileButton>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Tactile Button</span>
                <Link href="/lab#tactile" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Physical plunger travel with opt-in Web Audio mechanical click.
              </p>
            </div>
          </div>

          {/* Specimen 2: Hold to Confirm */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage">
              <HoldToConfirm
                onConfirm={() =>
                  toast({ title: "Confirmed", description: "Action completed safely.", variant: "success" })
                }
              >
                Hold to Confirm
              </HoldToConfirm>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Hold to Confirm</span>
                <Link href="/lab#hold" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Intentional 1.2s press-and-hold guard for destructive actions.
              </p>
            </div>
          </div>

          {/* Specimen 3: Detent Knob */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage">
              <DetentKnob value={knobValue} onValueChange={setKnobValue} label="Gain" />
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Detent Knob</span>
                <Link href="/lab#knob" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Rotary dial with discrete steps, drag tracking, and arrow keys.
              </p>
            </div>
          </div>

          {/* Specimen 4: Holographic Card */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage">
              <HolographicCard style={{ padding: "1rem 1.25rem", width: "100%" }}>
                <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>FunaUI Pass</div>
                <div style={{ fontSize: "0.7rem", color: "var(--fu-muted-foreground)", marginTop: "0.2rem" }}>
                  Move pointer to tilt
                </div>
              </HolographicCard>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Holographic Card</span>
                <Link href="/lab#holographic" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                3D perspective tilt paired with champagne-pearl specular sheen.
              </p>
            </div>
          </div>

          {/* Specimen 5: Magnetic & Trace */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage" style={{ gap: "1.25rem" }}>
              <MagneticButton>Magnetic</MagneticButton>
              <LogoTraceLoader size={38} />
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Magnetic &amp; Trace</span>
                <Link href="/lab#magnetic" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Pointer-tracked spring pull and SVG stroke-dashoffset loader.
              </p>
            </div>
          </div>

          {/* Specimen 6: Receipt Printer */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage" style={{ alignItems: "flex-start", paddingTop: "0.55rem" }}>
              <div style={{ transform: "scale(0.58)", transformOrigin: "top center", width: "100%" }}>
                <ReceiptPrinter />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Receipt Printer</span>
                <Link href="/lab#receipt" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Thermal line-by-line feed with monospace itemization.
              </p>
            </div>
          </div>

          {/* Specimen 7: Glowing Liquid-Glass Bubble */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage docs-stage-dark" style={{ backgroundColor: "#111110", color: "#ede9df" }}>
              <div style={{ transform: "scale(0.76)", transformOrigin: "center" }}>
                <LiquidGlassBubble glow="ember" ctaLabel="Explore" onCtaClick={() => toast({ title: "Ember Glass Triggered" })}>
                  <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>Volumetric Glow</div>
                </LiquidGlassBubble>
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Liquid Glass Bubble</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Frosted speech-bubble with subsurface ember bloom and pill CTA.
              </p>
            </div>
          </div>

          {/* Specimen 8: Metallic VIP Card */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage docs-stage-dark" style={{ backgroundColor: "#111110", color: "#ede9df" }}>
              <div style={{ transform: "scale(0.76)", transformOrigin: "center" }}>
                <MetallicVipCard finish="gold" />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Metallic VIP Card</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Anodized brushed gold surface with pointer tilt and edge highlight.
              </p>
            </div>
          </div>

          {/* Specimen 9: Luxury Leaderboard */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage docs-stage-dark" style={{ backgroundColor: "#111110", color: "#ede9df" }}>
              <div style={{ transform: "scale(0.8)", transformOrigin: "center", width: "100%", display: "flex", justifyContent: "center" }}>
                <LuxuryLeaderboard />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Luxury Leaderboard</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Staggered dark glass ranking stack with glowing #1 gold pill.
              </p>
            </div>
          </div>

          {/* Full-width Specimen: Glassmorphism Pricing & Glowing Slider + Gold Stepper */}
          <div className="fu-gallery-card docs-bento-span-full">
            <div
              className="fu-specimen-stage docs-stage-dark"
              style={{
                height: "auto",
                minHeight: "16rem",
                backgroundColor: "#111110",
                color: "#ede9df",
                flexDirection: "column",
                gap: "1.5rem",
                padding: "1.75rem",
              }}
            >
              <GlassPricingGrid />
              <div style={{ width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
                <GlowingSlider label="Ambient Glow" />
                <GoldStepper />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.9rem", fontWeight: 600 }}>Glass Pricing, Glowing Slider &amp; Gold Stepper</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.78rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Interactive billing toggle, recessed range track, and gold-ringed process medallions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Architectural Ecosystem Index */}
      <section style={{ borderTop: "1px solid var(--fu-border)", paddingTop: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        <div>
          <div className="fu-eyebrow">Ecosystem Architecture</div>
          <h2 className="fu-display-serif" style={{ margin: "0.25rem 0 0", fontSize: "1.65rem" }}>
            Everything verified, tokenized, and production-ready
          </h2>
        </div>

        <div className="docs-grid-2">
          <Link href="/components" className="fu-gallery-card" style={{ padding: "1.25rem 1.35rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>120 Manifest Components</span>
              <span style={{ color: "var(--fu-accent)" }}>→</span>
            </div>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.8rem", color: "var(--fu-muted-foreground)", lineHeight: 1.55 }}>
              10 categories with outline, obsidian, champagne, and glass variants, keyboard navigation, and WCAG 2.2 AA focus rings.
            </p>
          </Link>

          <Link href="/icons" className="fu-gallery-card" style={{ padding: "1.25rem 1.35rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>1,120 Original Icons</span>
              <span style={{ color: "var(--fu-accent)" }}>→</span>
            </div>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.8rem", color: "var(--fu-muted-foreground)", lineHeight: 1.55 }}>
              35 categories on a 24×24 optical grid with 1.5px stroke, outline, solid, and duotone (#C9A96E + #1A1A1A) styles.
            </p>
          </Link>

          <Link href="/templates" className="fu-gallery-card" style={{ padding: "1.25rem 1.35rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>120 Responsive Layouts</span>
              <span style={{ color: "var(--fu-accent)" }}>→</span>
            </div>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.8rem", color: "var(--fu-muted-foreground)", lineHeight: 1.55 }}>
              15 layout groups calibrated across 375px, 768px, 1280px, and 1440px viewports with ivory, obsidian, and glass modes.
            </p>
          </Link>

          <Link href="/themes" className="fu-gallery-card" style={{ padding: "1.25rem 1.35rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.95rem", fontWeight: 600 }}>Design Tokens &amp; CLI</span>
              <span style={{ color: "var(--fu-accent)" }}>→</span>
            </div>
            <p style={{ margin: "0.35rem 0 0", fontSize: "0.8rem", color: "var(--fu-muted-foreground)", lineHeight: 1.55 }}>
              Zero hardcoded colors, automatic light/dark polarity, Newsreader + Plus Jakarta Sans + JetBrains Mono typography.
            </p>
          </Link>
        </div>
      </section>
    </Stack>
  );
}
