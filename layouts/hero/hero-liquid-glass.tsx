import * as React from "react";
import { Badge, Button, Card, CardContent } from "@funaui/react";
import { GlassFloatingDock } from "../../components/navigation/glass-floating-dock";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroLiquidGlass({ variant = "liquid-glass" }: { variant?: LayoutVariant }) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Liquid Glass Hero">
      <div
        className="fu-layout-inner"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "2rem" }}
      >
        <Badge variant="outline">Frosted Optical Surface</Badge>
        <h1 className="fu-layout-display" style={{ maxWidth: "46rem" }}>
          Translucent depth with razor-sharp legibility.
        </h1>
        <p className="fu-layout-lead">
          Built on layered glass tokens, specular hairlines, and balanced backdrop saturation so
          complex workflows feel weightless.
        </p>

        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Button size="lg">Launch Interactive Lab</Button>
          <Button size="lg" variant="outline">Browse 120 Components</Button>
        </div>

        <Card style={{ width: "100%", maxWidth: "44rem", textAlign: "left" }}>
          <CardContent style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
              <span className="fu-layout-eyebrow">Live Glass Dock Navigation</span>
              <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.75rem", color: "var(--fu-muted-foreground)" }}>
                blur(22px) · saturate(185%)
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <GlassFloatingDock
                variant="glass"
                items={[
                  { id: "overview", label: "Overview" },
                  { id: "showroom", label: "Showroom", badge: "12" },
                  { id: "vault", label: "Vault" },
                  { id: "concierge", label: "Concierge" },
                ]}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
