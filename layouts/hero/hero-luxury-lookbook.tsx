import * as React from "react";
import { Badge, Button, Card, CardContent } from "@funaui/react";
import { ChampagneTabs } from "../../components/navigation/champagne-tabs";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroLuxuryLookbook({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Luxury Lookbook Hero">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2.25rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div>
            <span className="fu-layout-eyebrow">Seasonal Dossier · Issue 04</span>
            <h1 className="fu-layout-display" style={{ marginTop: "0.5rem" }}>
              The Ivory &amp; Obsidian Lookbook
            </h1>
          </div>
          <Button variant="outline">Download Lookbook PDF</Button>
        </div>

        <ChampagneTabs
          variant={variant === "obsidian-gold" ? "obsidian" : "champagne"}
          tabs={[
            {
              id: "tailoring",
              label: "Tailoring",
              content: (
                <div className="fu-layout-grid-3">
                  {["Double-Breasted Cashmere", "Silk-Lined Trench", "Atelier Wool Trouser"].map((piece) => (
                    <Card key={piece}>
                      <CardContent style={{ padding: "1.25rem" }}>
                        <Badge variant="outline">Look 01</Badge>
                        <div style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.25rem", marginTop: "0.65rem" }}>
                          {piece}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              ),
            },
            {
              id: "leather",
              label: "Leather Goods",
              content: "Full-grain calfskin weekenders and brass-clasped folios crafted in Florence.",
            },
            {
              id: "objects",
              label: "Objects",
              content: "Numbered desk instruments in brushed bronze and honed travertine.",
            },
          ]}
        />
      </div>
    </section>
  );
}
