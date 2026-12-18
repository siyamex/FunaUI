import * as React from "react";
import { Separator } from "@funaui/react";
import type { LayoutVariant } from "../hero/hero-editorial-serif";
import "../layouts.css";

export function FeaturesThreeColumnHairline({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  const pillars = [
    {
      num: "01",
      title: "Editorial Proportion",
      desc: "Generous vertical cadence, Newsreader display headings, and hairline rules keep dense screens calm.",
    },
    {
      num: "02",
      title: "Compositional Primitives",
      desc: "Every layout assembles verified FunaUI components without one-off CSS overrides.",
    },
    {
      num: "03",
      title: "Responsive Precision",
      desc: "Tested across 375px mobile, 768px tablet, 1280px laptop, and 1440px studio displays.",
    },
  ];

  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Three Column Hairline Features">
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        <div>
          <span className="fu-layout-eyebrow">Craft Standards</span>
          <h2 className="fu-layout-display" style={{ fontSize: "clamp(1.75rem, 3vw, 2.75rem)", marginTop: "0.5rem" }}>
            Three principles behind every interface
          </h2>
        </div>

        <Separator />

        <div className="fu-layout-grid-3">
          {pillars.map((item) => (
            <article
              key={item.num}
              style={{
                borderTop: "1px solid var(--fu-border)",
                paddingTop: "1.25rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.6rem",
              }}
            >
              <span className="fu-layout-eyebrow">{item.num}</span>
              <h3 style={{ margin: 0, fontFamily: "var(--fu-font-serif)", fontWeight: 400, fontSize: "1.4rem" }}>
                {item.title}
              </h3>
              <p style={{ margin: 0, color: "var(--fu-muted-foreground)", lineHeight: 1.65, fontSize: "0.95rem" }}>
                {item.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
