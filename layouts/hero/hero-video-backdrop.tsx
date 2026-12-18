import * as React from "react";
import { Badge, Button, Card, CardContent } from "@funaui/react";
import { PaginationMinimal } from "../../components/navigation/pagination-minimal";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroVideoBackdrop({ variant = "obsidian-gold" }: { variant?: LayoutVariant }) {
  const [reel, setReel] = React.useState(1);
  const reels = [
    "Milan Flagship Opening · Architectural Study",
    "Geneva Horology Workshop · Calibre Assembly",
    "Kyoto Textile Loom · Silk & Cashmere Archive",
  ];

  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Video Backdrop Hero">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
          <Badge variant="outline">Film Reel 0{reel}</Badge>
          <PaginationMinimal totalPages={3} page={reel} onPageChange={setReel} variant="glass" />
        </div>

        <h1 className="fu-layout-display" style={{ maxWidth: "46rem" }}>
          Motion-led storytelling with restrained atmospheric framing.
        </h1>

        <p className="fu-layout-lead">
          Now screening: <strong style={{ color: "var(--fu-accent)" }}>{reels[reel - 1]}</strong>.
          Adaptive contrast scrims keep editorial headlines crisp across every viewport.
        </p>

        <Card>
          <CardContent
            style={{
              padding: "2rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "1rem",
              background: "var(--fu-primary-soft)",
            }}
          >
            <div>
              <div className="fu-layout-eyebrow">Ambient 24fps Loop · Reduced-Motion Safe</div>
              <div style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.35rem", marginTop: "0.35rem" }}>
                {reels[reel - 1]}
              </div>
            </div>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              <Button>Watch Film</Button>
              <Button variant="outline">View Credits</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
