import * as React from "react";
import { Button, Separator } from "@funaui/react";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroMinimalMonogram({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Minimal Monogram Hero">
      <div
        className="fu-layout-inner"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "2rem" }}
      >
        <div
          aria-hidden="true"
          style={{
            width: "4rem",
            height: "4rem",
            borderRadius: "var(--fu-radius-full)",
            border: "1px solid var(--fu-accent)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--fu-font-serif)",
            fontSize: "1.5rem",
            color: "var(--fu-accent)",
          }}
        >
          F
        </div>

        <span className="fu-layout-eyebrow">Est. 2026 · Design System Atelier</span>

        <h1 className="fu-layout-display" style={{ maxWidth: "40rem" }}>
          Everything essential. Nothing superfluous.
        </h1>

        <p className="fu-layout-lead">
          A disciplined foundation of tokens, original icons, and accessible primitives ready for
          bespoke digital products.
        </p>

        <Separator style={{ maxWidth: "12rem" }} />

        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", justifyContent: "center" }}>
          <Button size="lg">Enter Workspace</Button>
          <Button size="lg" variant="ghost">Explore Archive</Button>
        </div>
      </div>
    </section>
  );
}
