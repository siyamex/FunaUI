"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button, Stack, useToast } from "@funaui/react";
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
import { Icon, ICON_REGISTRY } from "@funaui/icons";

export default function HomePage() {
  const { toast } = useToast();
  const [knobValue, setKnobValue] = useState(65);

  return (
    <Stack gap="2.75rem">
      {/* Quiet Editorial Header */}
      <header>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.85rem" }}>
          <span
            className="fu-display-serif"
            style={{ fontSize: "2.15rem", lineHeight: 1, letterSpacing: "-0.025em" }}
          >
            FunaUI
          </span>
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              padding: "0.2rem 0.55rem",
              fontSize: "0.75rem",
              fontWeight: 500,
              borderRadius: "8px",
              backgroundColor: "var(--fu-card)",
              border: "1px solid var(--fu-card-border)",
              borderBottom: "2px solid var(--fu-card-border-bottom)",
              color: "var(--fu-foreground)",
            }}
          >
            Atelier
          </span>
        </div>

        <h1
          style={{
            margin: "0 0 0.65rem",
            fontSize: "1.125rem",
            fontWeight: 500,
            letterSpacing: "-0.01em",
            color: "var(--fu-foreground)",
          }}
        >
          Interfaces, elevated.
        </h1>

        <p
          style={{
            margin: "0 0 1.35rem",
            fontSize: "0.875rem",
            lineHeight: 1.6,
            color: "var(--fu-muted-foreground)",
            maxWidth: "30rem",
          }}
        >
          A meticulously crafted open-source collection of components, Apple Liquid Glass
          surfaces, original icons, and tactile interactions.
        </p>

        <Stack direction="row" gap="0.5rem" wrap>
          <Link href="/components">
            <Button size="sm">Explore Components</Button>
          </Link>
          <Link href="/templates">
            <Button variant="outline" size="sm">Browse Templates</Button>
          </Link>
          <a href="https://github.com/siyamex/FunaUI" target="_blank" rel="noreferrer">
            <Button variant="ghost" size="sm" rightIcon={<Icon name="external-link" size={14} />}>
              GitHub
            </Button>
          </a>
        </Stack>
      </header>

      {/* Concentric Bento Specimen Gallery */}
      <section aria-label="Interactive component gallery">
        <div className="fu-bento-tray docs-bento-3">
          {/* Lead Full-Width Specimen: Apple Liquid Glass */}
          <div className="fu-gallery-card docs-bento-span-full">
            <div
              className="fu-specimen-stage docs-canvas-glass"
              style={{ height: "15.5rem", padding: "1.5rem" }}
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
                <GlassCard style={{ maxWidth: "24rem", padding: "1.15rem 1.25rem" }}>
                  <div style={{ fontSize: "0.875rem", fontWeight: 600, color: "#ffffff", marginBottom: "0.25rem" }}>
                    Liquid Glass Surface
                  </div>
                  <p style={{ margin: "0 0 0.85rem", fontSize: "0.78rem", color: "rgba(237,233,223,0.82)", lineHeight: 1.5 }}>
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
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Apple Liquid Glass &amp; Dock</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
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

          {/* Specimen 6: Receipt Printer (Cleanly Clipped inside Stage) */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage" style={{ alignItems: "flex-start", paddingTop: "0.75rem" }}>
              <div style={{ transform: "scale(0.72)", transformOrigin: "top center", width: "100%" }}>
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
            <div className="fu-specimen-stage" style={{ backgroundColor: "#060506", borderColor: "#222" }}>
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
            <div className="fu-specimen-stage" style={{ backgroundColor: "#111113", borderColor: "#222" }}>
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
                Anodized brushed gold surface with pointer tilt and neon edge strip.
              </p>
            </div>
          </div>

          {/* Specimen 9: Luxury Leaderboard & Gold Stepper */}
          <div className="fu-gallery-card">
            <div className="fu-specimen-stage" style={{ backgroundColor: "#121318", borderColor: "#222", color: "#fff" }}>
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
            <div className="fu-specimen-stage" style={{ height: "auto", minHeight: "16rem", backgroundColor: "#0c0e1a", borderColor: "#1e2235", color: "#f8fafc", flexDirection: "column", gap: "1.5rem", padding: "1.5rem" }}>
              <GlassPricingGrid />
              <div style={{ width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
                <GlowingSlider label="Ambient Glow" />
                <GoldStepper />
              </div>
            </div>
            <div className="fu-specimen-meta">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "0.875rem", fontWeight: 500 }}>Glass Pricing, Glowing Slider &amp; Gold Stepper</span>
                <Link href="/lab" style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>→</Link>
              </div>
              <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", lineHeight: 1.5, color: "var(--fu-muted-foreground)" }}>
                Interactive billing toggle, recessed neon range track, and gold-ringed process medallions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Ecosystem Index */}
      <section style={{ borderTop: "1px solid var(--fu-border)", paddingTop: "1.75rem" }}>
        <div className="docs-grid-2">
          <Link href="/components" className="fu-gallery-card" style={{ padding: "1rem 1.15rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>520+ Live Components</span>
              <span style={{ color: "var(--fu-muted-foreground)" }}>→</span>
            </div>
            <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Accessible React components with editorial, monochrome, precision, luxury, and Apple Liquid Glass treatments.
            </p>
          </Link>

          <Link href="/icons" className="fu-gallery-card" style={{ padding: "1rem 1.15rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>Original Iconography ({ICON_REGISTRY.length})</span>
              <span style={{ color: "var(--fu-muted-foreground)" }}>→</span>
            </div>
            <p style={{ margin: "0.3rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              24×24 optical grid with thin, regular, and bold stroke weights and SVG quality validation.
            </p>
          </Link>
        </div>
      </section>
    </Stack>
  );
}
