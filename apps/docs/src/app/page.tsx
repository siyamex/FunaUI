"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Button,
  Checkbox,
  Divider,
  Input,
  Select,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from "@funaui/react";
import {
  DetentKnob,
  HoldToConfirm,
  HolographicCard,
  LogoTraceLoader,
  MagneticButton,
  ReceiptPrinter,
  TactileButton,
} from "@funaui/lab";
import { Icon, ICON_REGISTRY } from "@funaui/icons";
import { SlideIn } from "@funaui/motion";

export default function HomePage() {
  const { toast } = useToast();
  const [knobValue, setKnobValue] = useState(65);
  const [notifications, setNotifications] = useState(true);

  return (
    <Stack gap="4.5rem">
      {/* Editorial Masthead */}
      <SlideIn>
        <section style={{ paddingTop: "0.75rem" }}>
          <div className="fu-eyebrow" style={{ marginBottom: "1rem" }}>
            00 / Architectural Design System &amp; Interface Atelier
          </div>
          <h1
            className="fu-display-serif"
            style={{
              fontSize: "clamp(2.4rem, 5vw, 3.85rem)",
              lineHeight: 1.04,
              margin: "0 0 1.25rem",
              maxWidth: "46rem",
            }}
          >
            Everything you need to build{" "}
            <em style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>exceptional</em>{" "}
            interfaces.
          </h1>
          <p
            style={{
              fontSize: "1.0625rem",
              lineHeight: 1.65,
              color: "var(--fu-muted-foreground)",
              maxWidth: "40rem",
              margin: "0 0 2rem",
            }}
          >
            A comprehensive open-source UI ecosystem. Beautiful components, expressive
            interactions, powerful animations and thoughtfully crafted design resources.
          </p>
          <Stack direction="row" gap="0.75rem" wrap align="center">
            <Link href="/components">
              <Button size="lg" rightIcon={<Icon name="arrow-right" size={16} weight="thin" />}>
                Explore Components
              </Button>
            </Link>
            <Link href="/lab">
              <Button variant="outline" size="lg">
                Explore Experimental Lab
              </Button>
            </Link>
            <Link href="/icons">
              <Button treatment="editorial" size="lg">
                Browse Icons
              </Button>
            </Link>
            <a href="https://github.com/funaui/funaui" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="lg" rightIcon={<Icon name="external-link" size={15} weight="thin" />}>
                GitHub
              </Button>
            </a>
          </Stack>
        </section>
      </SlideIn>

      <Divider />

      {/* 01 · Component Art Direction */}
      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="fu-eyebrow">01 / Component Families</div>
            <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0", fontSize: "2rem" }}>
              Deliberate Proportions &amp; Visual Treatments
            </h2>
          </div>
          <Link href="/components">
            <Button treatment="editorial" size="sm">View all 18 primitives →</Button>
          </Link>
        </div>

        <div className="docs-asymmetric-2">
          {/* Light Editorial Canvas */}
          <div className="docs-canvas-editorial">
            <div className="fu-eyebrow" style={{ marginBottom: "1rem", color: "var(--fu-muted-foreground)" }}>
              Canvas A · Editorial &amp; Luxury Treatments
            </div>
            <Stack gap="1.25rem">
              <Stack direction="row" gap="0.75rem" wrap align="center">
                <Button treatment="luxury">Luxury Bronze</Button>
                <Button treatment="monochrome">Monochrome</Button>
                <Button treatment="precision">Precision 01</Button>
                <Button treatment="editorial">Editorial Link</Button>
              </Stack>
              <Divider />
              <Tabs defaultValue="account">
                <TabsList>
                  <TabsTrigger value="account">Atelier</TabsTrigger>
                  <TabsTrigger value="preferences">Accessibility</TabsTrigger>
                </TabsList>
                <TabsContent value="account">
                  <Stack gap="0.85rem">
                    <Input label="Publication Title" defaultValue="FunaUI Monograph" />
                    <Select
                      label="Art Direction Theme"
                      options={[
                        { value: "atelier", label: "Atelier Ivory (Default)" },
                        { value: "monochrome", label: "Swiss Monochrome" },
                        { value: "obsidian", label: "Nocturne Pewter" },
                        { value: "bronze", label: "Burnished Bronze" },
                      ]}
                    />
                  </Stack>
                </TabsContent>
                <TabsContent value="preferences">
                  <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)", lineHeight: 1.6 }}>
                    Keyboard arrow navigation, WCAG 2.2 AA contrast targets, and automatic reduced-motion compliance.
                  </p>
                </TabsContent>
              </Tabs>
            </Stack>
          </div>

          {/* Technical Neutral Canvas */}
          <div className="docs-canvas-technical">
            <div className="fu-eyebrow" style={{ marginBottom: "1rem", color: "var(--fu-muted-foreground)" }}>
              Canvas B · Technical Controls
            </div>
            <Stack gap="1rem">
              <Switch
                label={`Live telemetry (${notifications ? "Active" : "Muted"})`}
                checked={notifications}
                onCheckedChange={setNotifications}
              />
              <Checkbox label="Enforce reduced-motion safe transitions" defaultChecked />
              <Button
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Atelier Notification",
                    description: "ToastProvider rendered with hairline border and optical spacing.",
                    variant: "info",
                  })
                }
              >
                Dispatch Toast
              </Button>
            </Stack>
          </div>
        </div>
      </section>

      {/* 02 · Experimental Lab on Dark Obsidian Canvas */}
      <section className="docs-canvas-obsidian">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="fu-eyebrow">02 / Experimental Atelier</div>
            <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0", fontSize: "2rem", color: "#f2efe9" }}>
              Tactile Physics &amp; Mechanical Craft
            </h2>
          </div>
          <Link href="/lab">
            <Button variant="outline" size="sm" rightIcon={<Icon name="arrow-right" size={14} />}>
              Enter Lab
            </Button>
          </Link>
        </div>

        <div className="docs-asymmetric-2">
          <Stack gap="1.75rem">
            <HolographicCard style={{ padding: "1.5rem" }}>
              <div className="fu-eyebrow" style={{ marginBottom: "0.5rem" }}>Pointer Optics</div>
              <h3 className="fu-display-serif" style={{ margin: "0 0 0.5rem", fontSize: "1.4rem" }}>
                Holographic &amp; Rotary Instrument
              </h3>
              <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "var(--fu-muted-foreground)" }}>
                Move your cursor across the card or drag the rotary detent knob.
              </p>
              <Stack direction="row" gap="2rem" align="center">
                <DetentKnob value={knobValue} onValueChange={setKnobValue} label="Atelier gain" />
                <LogoTraceLoader size={52} />
              </Stack>
            </HolographicCard>

            <Stack direction="row" gap="0.85rem" wrap align="center">
              <MagneticButton>Magnetic Pull</MagneticButton>
              <TactileButton sound>Press Keycap</TactileButton>
              <HoldToConfirm
                onConfirm={() =>
                  toast({
                    title: "Confirmed",
                    description: "HoldToConfirm completed safely.",
                    variant: "success",
                  })
                }
              >
                Hold to Confirm
              </HoldToConfirm>
            </Stack>
          </Stack>

          <div style={{ display: "flex", justifyContent: "center" }}>
            <ReceiptPrinter />
          </div>
        </div>
      </section>

      {/* 03 · Original Iconography & CLI */}
      <section className="docs-asymmetric-2" style={{ borderTop: "1px solid var(--fu-border)", paddingTop: "2.5rem" }}>
        <div>
          <div className="fu-eyebrow">03 / Original Iconography</div>
          <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0.75rem", fontSize: "1.85rem" }}>
            {ICON_REGISTRY.length} Hand-Crafted Vectors
          </h2>
          <p style={{ margin: "0 0 1.25rem", fontSize: "0.9375rem", color: "var(--fu-muted-foreground)", lineHeight: 1.6 }}>
            24×24 optical grid with thin, regular, and bold stroke weights, validated automatically for geometry and 16px legibility.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginBottom: "1.25rem" }}>
            {ICON_REGISTRY.slice(0, 14).map((ic) => (
              <div
                key={ic.name}
                title={ic.name}
                style={{
                  width: "2.4rem",
                  height: "2.4rem",
                  borderRadius: "var(--fu-radius-xs)",
                  border: "1px solid var(--fu-border)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  backgroundColor: "var(--fu-surface-elevated)",
                }}
              >
                <Icon name={ic.name} size={16} weight="regular" />
              </div>
            ))}
          </div>
          <Link href="/icons">
            <Button treatment="editorial">Open Icon Explorer →</Button>
          </Link>
        </div>

        <div>
          <div className="fu-eyebrow">04 / Developer Experience</div>
          <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0.75rem", fontSize: "1.85rem" }}>
            Zero Lock-In CLI
          </h2>
          <pre className="docs-code-block">{`npx @funaui/cli init\nnpx @funaui/cli add button dialog\nnpx @funaui/cli list`}</pre>
          <div style={{ marginTop: "1rem" }}>
            <Link href="/playground">
              <Button variant="outline" size="sm" leftIcon={<Icon name="sliders" size={14} />}>
                Launch Interactive Playground
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </Stack>
  );
}
