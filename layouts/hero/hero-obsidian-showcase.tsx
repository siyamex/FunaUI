import * as React from "react";
import { Badge, Button, Card, CardContent } from "@funaui/react";
import { SegmentedPillBar } from "../../components/navigation/segmented-pill-bar";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroObsidianShowcase({ variant = "obsidian-gold" }: { variant?: LayoutVariant }) {
  const [tier, setTier] = React.useState("private");

  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Obsidian Showcase Hero">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <Badge variant="outline">Obsidian &amp; Champagne</Badge>
          <SegmentedPillBar
            variant="obsidian"
            value={tier}
            onChange={setTier}
            options={[
              { id: "atelier", label: "Atelier" },
              { id: "private", label: "Private Client" },
              { id: "institutional", label: "Institutional" },
            ]}
          />
        </div>

        <h1 className="fu-layout-display" style={{ maxWidth: "46rem" }}>
          Dark surfaces engineered for clarity, contrast, and quiet authority.
        </h1>

        <p className="fu-layout-lead">
          Selected tier: <strong style={{ color: "var(--fu-accent)" }}>{tier}</strong>. Purpose-built
          for wealth platforms, executive consoles, and luxury commerce flagships.
        </p>

        <div className="fu-layout-grid-3">
          {[
            { label: "Custody Assets", value: "$4.82B", note: "Audited real-time ledger" },
            { label: "Settlement Speed", value: "1.4s", note: "Multi-currency instant wire" },
            { label: "Concierge SLA", value: "24 / 7", note: "Dedicated private desk" },
          ].map((stat) => (
            <Card key={stat.label}>
              <CardContent style={{ padding: "1.5rem" }}>
                <div className="fu-layout-eyebrow">{stat.label}</div>
                <div style={{ fontFamily: "var(--fu-font-serif)", fontSize: "2.15rem", margin: "0.4rem 0" }}>
                  {stat.value}
                </div>
                <div style={{ fontSize: "0.85rem", color: "var(--fu-muted-foreground)" }}>{stat.note}</div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div>
          <Button size="lg">Open Private Console</Button>
        </div>
      </div>
    </section>
  );
}
