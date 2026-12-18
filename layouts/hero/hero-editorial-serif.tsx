import * as React from "react";
import { Badge, Button, Separator } from "@funaui/react";
import { AtelierNavbar } from "../../components/navigation/atelier-navbar";
import "../layouts.css";

export type LayoutVariant = "atelier-ivory" | "obsidian-gold" | "liquid-glass";

export interface HeroEditorialSerifProps {
  variant?: LayoutVariant;
}

export function HeroEditorialSerif({ variant = "atelier-ivory" }: HeroEditorialSerifProps) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Editorial Serif Hero">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2.75rem" }}>
        <AtelierNavbar
          brand="Maison Funa"
          variant={variant === "obsidian-gold" ? "obsidian" : "outline"}
          items={[
            { id: "collections", label: "Collections" },
            { id: "craft", label: "Craftsmanship" },
            { id: "salons", label: "Private Salons" },
          ]}
          action={<Button size="sm">Book Viewing</Button>}
        />

        <div style={{ maxWidth: "48rem", display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
            <Badge variant="outline">Autumn / Winter Edition</Badge>
            <span className="fu-layout-eyebrow">Geneva · Paris · Kyoto</span>
          </div>

          <h1 className="fu-layout-display">
            Architectural interfaces shaped with quiet editorial precision.
          </h1>

          <p className="fu-layout-lead">
            Crafted for maisons, private banks, and digital flagships that value tactile restraint,
            balanced proportion, and accessible engineering.
          </p>

          <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", paddingTop: "0.5rem" }}>
            <Button size="lg">Explore the Collection</Button>
            <Button size="lg" variant="outline">Read Specification</Button>
          </div>
        </div>

        <Separator />

        <div className="fu-layout-grid-3">
          <div>
            <div className="fu-layout-eyebrow">01 · Typography</div>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.9rem" }}>Newsreader editorial serif paired with Plus Jakarta Sans.</p>
          </div>
          <div>
            <div className="fu-layout-eyebrow">02 · Iconography</div>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.9rem" }}>1,120 original 24px vector glyphs across 35 domains.</p>
          </div>
          <div>
            <div className="fu-layout-eyebrow">03 · Accessibility</div>
            <p style={{ margin: "0.4rem 0 0", fontSize: "0.9rem" }}>WCAG 2.2 AA focus rings, keyboard navigation, and reduced motion.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
