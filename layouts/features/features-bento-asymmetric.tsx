import * as React from "react";
import { Badge, Card, CardContent, CardHeader, CardTitle } from "@funaui/react";
import type { LayoutVariant } from "../hero/hero-editorial-serif";
import "../layouts.css";

export function FeaturesBentoAsymmetric({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Asymmetric Bento Features">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <span className="fu-layout-eyebrow">Architecture</span>
          <h2 className="fu-layout-display" style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", marginTop: "0.5rem" }}>
            Engineered as an asymmetric system
          </h2>
        </div>

        <div className="fu-layout-bento">
          <Card>
            <CardHeader>
              <Badge variant="outline">Core Pillar</Badge>
              <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.5rem", marginTop: "0.75rem" }}>
                Token-Driven Theming
              </CardTitle>
            </CardHeader>
            <CardContent style={{ color: "var(--fu-muted-foreground)", lineHeight: 1.65 }}>
              Semantic CSS custom properties govern light ivory, deep obsidian, and liquid glass
              surfaces with zero hardcoded component colors.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <span className="fu-layout-eyebrow">24px Grid</span>
              <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.35rem", marginTop: "0.5rem" }}>
                Original Vector Craft
              </CardTitle>
            </CardHeader>
            <CardContent style={{ color: "var(--fu-muted-foreground)", lineHeight: 1.65 }}>
              1.5px optical strokes with outline, solid, and duotone gold variants.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <span className="fu-layout-eyebrow">WCAG 2.2 AA</span>
              <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.35rem", marginTop: "0.5rem" }}>
                Keyboard &amp; Focus First
              </CardTitle>
            </CardHeader>
            <CardContent style={{ color: "var(--fu-muted-foreground)", lineHeight: 1.65 }}>
              Full roving focus, ARIA semantics, and reduced-motion fallbacks built in.
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
