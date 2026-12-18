import * as React from "react";
import { Badge, Button, Card, CardContent } from "@funaui/react";
import { GoldRingStepper } from "../../components/navigation/gold-ring-stepper";
import type { LayoutVariant } from "./hero-editorial-serif";
import "../layouts.css";

export function HeroProductLaunch({ variant = "atelier-ivory" }: { variant?: LayoutVariant }) {
  const [step, setStep] = React.useState(0);

  return (
    <section className="fu-layout fu-layout-fade" data-variant={variant} aria-label="Product Launch Hero">
      <div className="fu-layout-inner fu-layout-split">
        <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
          <div style={{ display: "flex", gap: "0.65rem", alignItems: "center" }}>
            <Badge>New Release</Badge>
            <span className="fu-layout-eyebrow">FunaUI v2.0</span>
          </div>
          <h1 className="fu-layout-display">Reserve your edition before general availability.</h1>
          <p className="fu-layout-lead">
            Configure your workspace tier, preview live design tokens, and deploy production
            templates in minutes.
          </p>
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            <Button size="lg">Reserve Access</Button>
            <Button size="lg" variant="outline">View Release Notes</Button>
          </div>
        </div>

        <Card>
          <CardContent style={{ padding: "1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div className="fu-layout-eyebrow">Launch Allocation Progress</div>
            <GoldRingStepper
              variant={variant === "obsidian-gold" ? "obsidian" : "outline"}
              currentStep={step}
              onStepChange={setStep}
              steps={[
                { id: "preview", title: "Private Preview", subtitle: "Closed" },
                { id: "allocation", title: "Founders", subtitle: "Open now" },
                { id: "public", title: "Public Release", subtitle: "Q1" },
              ]}
            />
          </CardContent>
        </Card>
      </div>
    </section>
  );
}
