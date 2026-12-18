import * as React from "react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle, Separator } from "@funaui/react";
import { AtelierNavbar } from "../../components/navigation/atelier-navbar";
import type { LayoutVariant } from "../hero/hero-editorial-serif";
import "../layouts.css";

export interface AuthSplitEspressoGlassProps {
  variant?: LayoutVariant;
}

export function AuthSplitEspressoGlass({ variant = "liquid-glass" }: AuthSplitEspressoGlassProps) {
  const [selectedIdx, setSelectedIdx] = React.useState(0);
  const items = [
    {
        "k": "Passkey Ready",
        "v": "Authenticate with Face ID, Touch ID, or YubiKey."
    },
    {
        "k": "Two-Factor TOTP",
        "v": "6-digit time-based verification with recovery vault."
    },
    {
        "k": "Audit Trail",
        "v": "Every device authorization logged with IP & timestamp."
    }
];

  return (
    <section
      className="fu-layout fu-layout-fade"
      data-variant={variant}
      aria-label="Auth Split Espresso Glass"
    >
      <div className="fu-layout-inner" style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem" }}>
          <div style={{ maxWidth: "46rem" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.65rem", flexWrap: "wrap" }}>
              <Badge variant="outline">Auth Split Espresso Glass</Badge>
              <span className="fu-layout-eyebrow">Private Access</span>
            </div>
            <h2 className="fu-layout-display" style={{ fontSize: "clamp(1.75rem, 3.2vw, 2.75rem)" }}>
              Sign in to your FunaUI Atelier
            </h2>
            <p className="fu-layout-lead" style={{ marginTop: "0.75rem" }}>
              Protected by passkey biometrics, hardware keys, and zero-trust session policies.
            </p>
          </div>
          <Button variant={variant === "obsidian-gold" ? "outline" : "default"}>
            Explore Auth Pages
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
