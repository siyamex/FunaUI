"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Avatar,
  AvatarGroup,
  Breadcrumb,
  Button,
  Checkbox,
  Divider,
  Input,
  Kbd,
  Progress,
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
  FloatingDock,
  GlassCard,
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
      {/* Editorial Masthead (Spec §34) */}
      <SlideIn>
        <section style={{ paddingTop: "0.75rem" }}>
          <div className="fu-eyebrow" style={{ marginBottom: "1rem" }}>
            FUNAUI / DIGITAL CRAFT &amp; DESIGN SYSTEMS
          </div>
          <h1
            className="fu-display-serif"
            style={{
              fontSize: "clamp(2.6rem, 5.4vw, 4.1rem)",
              lineHeight: 1.02,
              margin: "0 0 1.25rem",
              maxWidth: "46rem",
            }}
          >
            Interfaces,{" "}
            <em style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>elevated.</em>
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
            A meticulously crafted open-source collection of components, icons and
            interactions for those who believe every detail matters.
          </p>
          <Stack direction="row" gap="0.75rem" wrap align="center">
            <Link href="/components">
              <Button size="lg" rightIcon={<Icon name="arrow-right" size={16} weight="thin" />}>
                Explore Components
              </Button>
            </Link>
            <Link href="/lab">
              <Button variant="outline" size="lg">
                Explore FunaUI Lab
              </Button>
            </Link>
            <Link href="/icons">
              <Button treatment="editorial" size="lg">
                Browse Icons
              </Button>
            </Link>
            <a href="https://github.com/siyamex/FunaUI" target="_blank" rel="noreferrer">
              <Button variant="ghost" size="lg" rightIcon={<Icon name="external-link" size={15} weight="thin" />}>
                GitHub
              </Button>
            </a>
          </Stack>
        </section>
      </SlideIn>

      <Divider />

      {/* 01 · Apple Liquid Glass Atelier */}
      <section className="docs-canvas-glass">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.75rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="fu-eyebrow">01 / Apple Liquid Glass Material</div>
            <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0", fontSize: "2rem", color: "#ede9df" }}>
              Specular Rim Lighting &amp; Calibrated Translucency
            </h2>
          </div>
          <Link href="/lab">
            <Button treatment="glass" size="sm">Inspect Glass Lab →</Button>
          </Link>
        </div>

        <div className="docs-asymmetric-2" style={{ alignItems: "center" }}>
          <GlassCard>
            <div className="fu-eyebrow" style={{ marginBottom: "0.45rem" }}>Optical Surface</div>
            <h3 className="fu-display-serif" style={{ margin: "0 0 0.5rem", fontSize: "1.45rem", color: "#ffffff" }}>
              Liquid Glass Card
            </h3>
            <p style={{ margin: "0 0 1.25rem", fontSize: "0.875rem", color: "rgba(237, 233, 223, 0.82)", lineHeight: 1.6 }}>
              1px directional specular rim mask, 22px saturated backdrop blur, and pointer-tracked surface reflection.
            </p>
            <Stack direction="row" gap="0.65rem" wrap align="center">
              <Button treatment="glass" size="sm">Glass Action</Button>
              <AvatarGroup>
                <Avatar fallback="SA" size="sm" />
                <Avatar fallback="EL" size="sm" />
                <Avatar fallback="MK" size="sm" />
              </AvatarGroup>
              <Kbd>⌘K</Kbd>
            </Stack>
          </GlassCard>

          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1.25rem" }}>
            <FloatingDock
              items={[
                { id: "home", label: "Home", icon: <Icon name="home" size={18} />, onClick: () => toast({ title: "Dock: Home" }) },
                { id: "layers", label: "Components", icon: <Icon name="layers" size={18} />, onClick: () => toast({ title: "Dock: Components" }) },
                { id: "sparkle", label: "Lab", icon: <Icon name="sparkle" size={18} />, onClick: () => toast({ title: "Dock: Experimental Lab" }) },
                { id: "palette", label: "Studio", icon: <Icon name="palette" size={18} />, onClick: () => toast({ title: "Dock: Theme Studio" }) },
                { id: "terminal", label: "CLI", icon: <Icon name="terminal" size={18} />, onClick: () => toast({ title: "Dock: CLI" }) },
              ]}
            />
            <span style={{ fontSize: "0.75rem", fontFamily: "var(--fu-font-mono)", opacity: 0.8 }}>
              Hover dock items for proximity magnification
            </span>
          </div>
        </div>
      </section>

      {/* 02 · Component Art Direction */}
      <section>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "1.5rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="fu-eyebrow">02 / Component Families</div>
            <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0", fontSize: "2rem" }}>
              Deliberate Proportions &amp; Visual Treatments
            </h2>
          </div>
          <Link href="/components">
            <Button treatment="editorial" size="sm">View all 24 primitives →</Button>
          </Link>
        </div>

        <div className="docs-asymmetric-2">
          <div className="docs-canvas-editorial">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem", flexWrap: "wrap", gap: "0.5rem" }}>
              <span className="fu-eyebrow" style={{ color: "var(--fu-muted-foreground)" }}>
                Canvas A · Editorial &amp; Luxury
              </span>
              <Breadcrumb items={[{ label: "Atelier", href: "/" }, { label: "Components" }]} />
            </div>
            <Stack gap="1.25rem">
              <Stack direction="row" gap="0.75rem" wrap align="center">
                <Button treatment="luxury">Luxury Champagne</Button>
                <Button treatment="monochrome">Monochrome</Button>
                <Button treatment="precision">Precision 01</Button>
                <Button treatment="editorial">Editorial Link</Button>
              </Stack>
              <Progress value={72} label="System readiness" />
              <Tabs defaultValue="account">
                <TabsList>
                  <TabsTrigger value="account">Atelier</TabsTrigger>
                  <TabsTrigger value="accessibility">Accessibility</TabsTrigger>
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
                <TabsContent value="accessibility">
                  <Accordion defaultValue="wcag">
                    <AccordionItem value="wcag">
                      <AccordionTrigger>WCAG 2.2 AA &amp; Keyboard Navigation</AccordionTrigger>
                      <AccordionContent>
                        Every interactive primitive supports keyboard traversal, ARIA semantics, and focus-visible rings.
                      </AccordionContent>
                    </AccordionItem>
                    <AccordionItem value="motion">
                      <AccordionTrigger>Reduced Motion Compliance</AccordionTrigger>
                      <AccordionContent>
                        Honors prefers-reduced-motion at both CSS token and React runtime levels.
                      </AccordionContent>
                    </AccordionItem>
                  </Accordion>
                </TabsContent>
              </Tabs>
            </Stack>
          </div>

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

      {/* 03 · Experimental Lab on Dark Obsidian Canvas */}
      <section className="docs-canvas-obsidian">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: "2rem", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <div className="fu-eyebrow">03 / Experimental Atelier</div>
            <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0", fontSize: "2rem", color: "#ede9df" }}>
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

      {/* 04 · Original Iconography & Templates */}
      <section className="docs-asymmetric-2" style={{ borderTop: "1px solid var(--fu-border)", paddingTop: "2.5rem" }}>
        <div>
          <div className="fu-eyebrow">04 / Original Iconography</div>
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
          <div className="fu-eyebrow">05 / Templates &amp; CLI</div>
          <h2 className="fu-display-serif" style={{ margin: "0.35rem 0 0.75rem", fontSize: "1.85rem" }}>
            Zero Lock-In Ecosystem
          </h2>
          <pre className="docs-code-block">{`npx @funaui/cli init\nnpx @funaui/cli add button dialog\nnpx @funaui/cli list`}</pre>
          <Stack direction="row" gap="0.75rem" style={{ marginTop: "1rem" }} wrap>
            <Link href="/templates">
              <Button variant="outline" size="sm">Browse 6 Templates</Button>
            </Link>
            <Link href="/playground">
              <Button variant="outline" size="sm" leftIcon={<Icon name="sliders" size={14} />}>
                Interactive Playground
              </Button>
            </Link>
          </Stack>
        </div>
      </section>
    </Stack>
  );
}
