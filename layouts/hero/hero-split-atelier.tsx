import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@funaui/react";
import { EditorialBreadcrumb } from "../../components/navigation/editorial-breadcrumb";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroSplitAtelier({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Split Atelier Hero">
      <div className="fu-layout-inner fu-layout-split">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <EditorialBreadcrumb
            variant={variant === "obsidian-gold" ? "obsidian" : "outline"}
            items={[
              { id: "atelier", label: "Atelier" },
              { id: "timepieces", label: "Horology" },
              { id: "calibre", label: "Calibre IX" },
            ]}
          />
          <h1 className="fu-layout-display">Precision-milled design systems for flagship products.</h1>
          <p className="fu-layout-lead">
            Every surface, hairline border, and gold accent is calibrated to preserve visual calm
            across desktop studios and mobile viewports.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Button size="lg">Request Private Demo</Button>
            <Button size="lg" variant="ghost">Inspect Tokens →</Button>
          </div>
        </div>

        <Card>
          <CardHeader>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <Badge>Private Edition</Badge>
              <span className="fu-layout-eyebrow">Ref. 2026-09</span>
            </div>
            <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.5rem", marginTop: "0.75rem" }}>
              Salon Flagship Metrics
            </CardTitle>
          </CardHeader>
          <CardContent style={{ display: "grid", gap: "1rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--fu-border)", paddingBottom: "0.6rem" }}>
              <span style={{ color: "var(--fu-muted-foreground)" }}>Active Appointments</span>
              <span style={{ fontFamily: "var(--fu-font-mono)" }}>48 Today</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", borderBottom: "1px solid var(--fu-border)", paddingBottom: "0.6rem" }}>
              <span style={{ color: "var(--fu-muted-foreground)" }}>Bespoke Commissions</span>
              <span style={{ fontFamily: "var(--fu-font-mono)" }}>14 In Progress</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--fu-muted-foreground)" }}>Client Satisfaction</span>
              <span style={{ fontFamily: "var(--fu-font-mono)", color: "var(--fu-accent)" }}>99.4%</span>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
