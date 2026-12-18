import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@funaui/react";
import { AtelierNavbar } from "../../components/navigation/atelier-navbar";
import type { LayoutVariant } from "../hero/hero-editorial-serif";
import "../layouts.css";

export interface CheckoutSubscriptionUpgradeProps {
  variant?: LayoutVariant;
}

export function CheckoutSubscriptionUpgrade({ variant = "atelier-ivory" }: CheckoutSubscriptionUpgradeProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const items = [
    {
        "k": "Subtotal",
        "v": "$4,850.00 · Complimentary Atelier Packaging"
    },
    {
        "k": "Shipping",
        "v": "White-Glove Courier · Insured"
    },
    {
        "k": "Settlement",
        "v": "Apple Pay, Metal Card, or Wire Escrow"
    }
];

  return (
    <section
      className="fu-layout fu-layout-fade"
      data-variant={variant}
      aria-label="Checkout Subscription Upgrade"
    >
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ maxWidth: "46rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.65rem", flexWrap: "wrap" }}>
              <Badge variant="outline">Checkout Subscription Upgrade</Badge>
              <span className="fu-layout-eyebrow">Private Acquisition</span>
            </div>
            <h2 className="fu-layout-display" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}>
              Complete your order
            </h2>
            <p className="fu-layout-lead" style={{ marginTop: "0.75rem" }}>
              Complimentary insured delivery, bespoke gift wrapping, and instant digital provenance.
            </p>
          </div>
          <Button variant={variant === "obsidian-gold" ? "outline" : "default"}>
            Explore Checkout
          </Button>
        </div>

        <Separator />

        <div className="fu-layout-grid-3">
          {items.map((item, idx) => (
            <Card
              key={item.k}
              style={{
                borderColor: selectedIdx === idx ? "var(--fu-accent)" : undefined,
                transition: "border-color var(--fu-duration-fast) var(--fu-ease-standard)",
              }}
            >
              <CardHeader>
                <span className="fu-layout-eyebrow">{item.k}</span>
                <CardTitle style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.25rem", marginTop: "0.4rem" }}>
                  {item.k.split(" · ")[0]}
                </CardTitle>
              </CardHeader>
              <CardContent style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
                <p style={{ margin: 0, color: "var(--fu-muted-foreground)", lineHeight: 1.6, fontSize: "0.92rem" }}>
                  {item.v}
                </p>
                <div>
                  <Button
                    size="sm"
                    variant={selectedIdx === idx ? "default" : "ghost"}
                    onClick={() => setSelectedIdx(idx)}
                  >
                    {selectedIdx === idx ? "Selected" : "Select"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
