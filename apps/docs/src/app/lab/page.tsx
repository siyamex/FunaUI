"use client";

import React, { useState } from "react";
import { Button, Stack, useToast } from "@funaui/react";
import {
  DetentKnob,
  FintechWalletCard,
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
  RadialGaugeRing,
  ReceiptPrinter,
  SplitGlassAuth,
  TactileButton,
  TactilePillSwitch,
} from "@funaui/lab";
import { Icon } from "@funaui/icons";

export default function LabPage() {
  const { toast } = useToast();
  const [knob, setKnob] = useState(40);

  return (
    <Stack gap="2.25rem">
      <header style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <span
            style={{
              padding: "0.2rem 0.6rem",
              fontSize: "0.75rem",
              fontWeight: 500,
              borderRadius: "8px",
              backgroundColor: "var(--fu-surface-elevated)",
              border: "1px solid var(--fu-border)",
            }}
          >
            Experimental Lab
          </span>
          <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
            Tactile Physics &amp; Apple Liquid Glass
          </span>
        </div>
        <h1
          className="fu-display-serif"
          style={{ margin: 0, fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)", lineHeight: 1.06, letterSpacing: "-0.025em" }}
        >
          Interactive{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Studies</span>
        </h1>
        <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.65, color: "var(--fu-muted-foreground)", maxWidth: "38rem" }}>
          Tactile experiments, Apple Liquid Glass surfaces, and physics-inspired UI studies with reduced-motion support.
        </p>
      </header>

      <div className="fu-bento-tray docs-bento-3">
        {/* Full-width Lead: Liquid Glass */}
        <div className="fu-gallery-card docs-bento-span-full" id="glass">
          <div className="fu-specimen-stage docs-canvas-glass" style={{ height: "15rem", padding: "1.5rem" }}>
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1.5rem", flexWrap: "wrap" }}>
              <GlassCard style={{ maxWidth: "22rem", padding: "1.1rem 1.25rem" }}>
                <div style={{ fontWeight: 600, fontSize: "0.875rem", color: "#fff" }}>GlassCard</div>
                <p style={{ margin: "0.25rem 0 0.75rem", fontSize: "0.75rem", color: "rgba(237,233,223,0.82)" }}>
                  1px specular rim gradient mask and pointer reflection.
                </p>
                <Button treatment="glass" size="sm">Glass Button</Button>
              </GlassCard>
              <FloatingDock
                items={[
                  { id: "home", label: "Home", icon: <Icon name="home" size={17} /> },
                  { id: "layers", label: "Layers", icon: <Icon name="layers" size={17} /> },
                  { id: "sparkle", label: "Sparkle", icon: <Icon name="sparkle" size={17} /> },
                  { id: "palette", label: "Palette", icon: <Icon name="palette" size={17} /> },
                ]}
              />
            </div>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>Apple Liquid Glass &amp; FloatingDock</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Specular rim lighting, saturated blur, and proximity dock magnification.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="magnetic">
          <div className="fu-specimen-stage">
            <MagneticButton strength={14}>Magnetic Pull</MagneticButton>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>MagneticButton</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Tracks pointer position within bounds and springs back on leave.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="tactile">
          <div className="fu-specimen-stage">
            <TactileButton sound>Press Keycap</TactileButton>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>TactileButton</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Physical plunger travel with opt-in Web Audio mechanical click.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="hold">
          <div className="fu-specimen-stage">
            <HoldToConfirm
              onConfirm={() =>
                toast({ title: "Action Confirmed", description: "HoldToConfirm completed.", variant: "success" })
              }
            >
              Hold to Delete
            </HoldToConfirm>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>HoldToConfirm</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Intentional 1.2s hold (pointer or Space/Enter key) for safety.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="holographic">
          <div className="fu-specimen-stage">
            <HolographicCard style={{ padding: "1rem", width: "100%" }}>
              <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>Iridescent Tilt</div>
              <div style={{ fontSize: "0.7rem", color: "var(--fu-muted-foreground)" }}>Hover across surface</div>
            </HolographicCard>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>HolographicCard</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              3D perspective tilt with dynamic champagne-pearl sheen.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="knob">
          <div className="fu-specimen-stage" style={{ gap: "1.5rem" }}>
            <DetentKnob value={knob} onValueChange={setKnob} label="Gain" />
            <LogoTraceLoader size={46} />
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>DetentKnob &amp; TraceLoader</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Drag vertically or use Arrow keys (value: {knob}).
            </p>
          </div>
        </div>

        <div className="fu-gallery-card" id="receipt">
          <div className="fu-specimen-stage" style={{ alignItems: "flex-start", paddingTop: "0.75rem" }}>
            <div style={{ transform: "scale(0.72)", transformOrigin: "top center", width: "100%" }}>
              <ReceiptPrinter />
            </div>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>ReceiptPrinter</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Interactive thermal printer with line-by-line feed.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card">
          <div className="fu-specimen-stage" style={{ backgroundColor: "#060506", borderColor: "#222" }}>
            <div style={{ transform: "scale(0.74)" }}>
              <LiquidGlassBubble glow="emerald" ctaLabel="Activate">
                <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>Emerald Glass</div>
              </LiquidGlassBubble>
            </div>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>LiquidGlassBubble</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Subsurface glow with detached pill CTA.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card">
          <div className="fu-specimen-stage" style={{ backgroundColor: "#111113", borderColor: "#222" }}>
            <div style={{ transform: "scale(0.74)" }}>
              <MetallicVipCard finish="obsidian" />
            </div>
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>MetallicVipCard</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Anodized metallic finish with neon edge strip.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card">
          <div className="fu-specimen-stage" style={{ backgroundColor: "#0d1025", borderColor: "#1e2235", color: "#fff", flexDirection: "column", gap: "1rem" }}>
            <TactilePillSwitch label="Power" />
            <GlowingSlider label="Luminance" />
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>TactileSwitch &amp; Slider</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Recessed neon tracks and glowing capsule controls.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card docs-bento-span-full">
          <div className="fu-specimen-stage" style={{ height: "auto", minHeight: "16rem", backgroundColor: "#0e101c", borderColor: "#1e2235", color: "#f8fafc", gap: "1.5rem", flexWrap: "wrap", padding: "1.5rem" }}>
            <FintechWalletCard />
            <RadialGaugeRing value={86} label="Yield" />
            <LuxuryLeaderboard />
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>FintechWalletCard, RadialGaugeRing &amp; Leaderboard</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Dark fintech transfer card, SVG radial gauge, and gold-highlighted ranking stack.
            </p>
          </div>
        </div>

        <div className="fu-gallery-card docs-bento-span-full">
          <div className="fu-specimen-stage" style={{ height: "auto", minHeight: "16rem", backgroundColor: "#130d09", borderColor: "#2e2016", color: "#f8f4ed", flexDirection: "column", gap: "1.5rem", padding: "1.5rem" }}>
            <SplitGlassAuth />
            <div style={{ width: "100%", display: "flex", justifyContent: "space-around", alignItems: "center", flexWrap: "wrap", gap: "1.5rem" }}>
              <GoldStepper />
            </div>
            <GlassPricingGrid />
          </div>
          <div className="fu-specimen-meta">
            <div style={{ fontSize: "0.875rem", fontWeight: 500 }}>SplitGlassAuth, GoldStepper &amp; GlassPricingGrid</div>
            <p style={{ margin: "0.25rem 0 0", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
              Frosted espresso auth split, gold-ringed medallions, and interactive billing tiers.
            </p>
          </div>
        </div>
      </div>
    </Stack>
  );
}
