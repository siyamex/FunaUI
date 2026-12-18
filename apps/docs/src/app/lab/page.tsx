"use client";

import React, { useState } from "react";
import {
  Badge,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Stack,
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
import { Icon } from "@funaui/icons";

export default function LabPage() {
  const { toast } = useToast();
  const [knob, setKnob] = useState(40);

  return (
    <Stack gap="2.5rem">
      <div>
        <Badge variant="primary" size="sm">@funaui/lab</Badge>
        <h1 style={{ margin: "0.5rem 0 0.4rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Experimental UI Lab
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
          Expressive, physics-inspired, and tactile components engineered with accessibility and reduced-motion support.
        </p>
      </div>

      <div className="docs-grid-2">
        <Card id="magnetic">
          <CardHeader>
            <CardTitle>MagneticButton</CardTitle>
            <CardDescription>Tracks pointer position within bounds and springs back on leave.</CardDescription>
          </CardHeader>
          <CardContent>
            <MagneticButton strength={14}>Hover &amp; Move Cursor</MagneticButton>
          </CardContent>
        </Card>

        <Card id="tactile">
          <CardHeader>
            <CardTitle>TactileButton</CardTitle>
            <CardDescription>Physical plunger travel with opt-in Web Audio mechanical click.</CardDescription>
          </CardHeader>
          <CardContent>
            <TactileButton sound>Press Mechanical Key</TactileButton>
          </CardContent>
        </Card>

        <Card id="hold">
          <CardHeader>
            <CardTitle>HoldToConfirm</CardTitle>
            <CardDescription>Requires intentional 1.2s hold (pointer or Space/Enter key) for destructive actions.</CardDescription>
          </CardHeader>
          <CardContent>
            <HoldToConfirm
              onConfirm={() =>
                toast({
                  title: "Action Confirmed",
                  description: "HoldToConfirm completed.",
                  variant: "success",
                })
              }
            >
              Hold to Delete
            </HoldToConfirm>
          </CardContent>
        </Card>

        <HolographicCard id="holographic">
          <CardHeader>
            <CardTitle>HolographicCard</CardTitle>
            <CardDescription>3D perspective tilt with dynamic iridescent radial sheen.</CardDescription>
          </CardHeader>
          <CardContent>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)" }}>
              Move your pointer across this surface to inspect the specular highlight.
            </p>
          </CardContent>
        </HolographicCard>

        <Card id="knob">
          <CardHeader>
            <CardTitle>DetentKnob &amp; LogoTraceLoader</CardTitle>
            <CardDescription>Drag vertically or use Arrow keys on the rotary dial (value: {knob}).</CardDescription>
          </CardHeader>
          <CardContent>
            <Stack direction="row" gap="2rem" align="center">
              <DetentKnob value={knob} onValueChange={setKnob} label="Gain" />
              <LogoTraceLoader size={56} />
            </Stack>
          </CardContent>
        </Card>

        <Card id="receipt">
          <CardHeader>
            <CardTitle>ReceiptPrinter</CardTitle>
            <CardDescription>Interactive thermal printer with line-by-line feed.</CardDescription>
          </CardHeader>
          <CardContent>
            <ReceiptPrinter />
          </CardContent>
        </Card>
      </div>

      <section className="docs-canvas-glass">
        <div className="fu-eyebrow" style={{ marginBottom: "0.75rem" }}>Apple Liquid Glass</div>
        <div className="docs-asymmetric-2" style={{ alignItems: "center" }}>
          <GlassCard>
            <h3 className="fu-display-serif" style={{ margin: "0 0 0.45rem", fontSize: "1.35rem" }}>
              GlassCard
            </h3>
            <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)" }}>
              Specular 1px rim gradient mask with 22px saturated backdrop blur and pointer reflection.
            </p>
          </GlassCard>
          <div style={{ display: "flex", justifyContent: "center" }}>
            <FloatingDock
              items={[
                { id: "home", label: "Home", icon: <Icon name="home" size={18} /> },
                { id: "layers", label: "Layers", icon: <Icon name="layers" size={18} /> },
                { id: "sparkle", label: "Sparkle", icon: <Icon name="sparkle" size={18} /> },
                { id: "palette", label: "Palette", icon: <Icon name="palette" size={18} /> },
              ]}
            />
          </div>
        </div>
      </section>
    </Stack>
  );
}
