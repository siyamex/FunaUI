"use client";

import React, { useState } from "react";
import {
  Badge,
  Button,
  type ButtonSize,
  type ButtonVariant,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  Input,
  Select,
  Stack,
  Switch,
  useToast,
} from "@funaui/react";
import { Icon } from "@funaui/icons";

export default function PlaygroundPage() {
  const { toast } = useToast();
  const [label, setLabel] = useState("Launch Project");
  const [variant, setVariant] = useState<ButtonVariant>("primary");
  const [size, setSize] = useState<ButtonSize>("md");
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [radius, setRadius] = useState("0.625rem");
  const [primaryColor, setPrimaryColor] = useState("#141312");
  const [previewDark, setPreviewDark] = useState(false);

  const generatedCode = `<Button
  variant="${variant}"
  size="${size}"${loading ? "\n  loading" : ""}${disabled ? "\n  disabled" : ""}
  style={{ "--fu-primary": "${primaryColor}", "--fu-radius": "${radius}" } as React.CSSProperties}
>
  ${label}
</Button>`;

  const reset = () => {
    setLabel("Launch Project");
    setVariant("primary");
    setSize("md");
    setLoading(false);
    setDisabled(false);
    setRadius("0.625rem");
    setPrimaryColor("#141312");
    setPreviewDark(false);
  };

  return (
    <Stack gap="2rem">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
            <Badge variant="primary" size="sm">Interactive Playground</Badge>
            <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
              Live Token &amp; Prop Studio
            </span>
          </div>
          <h1
            className="fu-display-serif"
            style={{ margin: 0, fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)", lineHeight: 1.06, letterSpacing: "-0.025em" }}
          >
            FunaUI{" "}
            <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Playground</span>
          </h1>
          <p style={{ margin: 0, color: "var(--fu-muted-foreground)", fontSize: "0.95rem", lineHeight: 1.6 }}>
            Customize component properties, design tokens, and copy production-ready JSX immediately.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={reset}>
          Reset Settings
        </Button>
      </div>

      <div className="docs-grid-2">
        <Card>
          <CardHeader>
            <CardTitle>Live Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div
              className={previewDark ? "dark" : ""}
              style={{
                minHeight: "14rem",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "var(--fu-radius)",
                border: "1px solid var(--fu-border)",
                backgroundColor: previewDark ? "#09090d" : "#ffffff",
                ["--fu-primary" as string]: primaryColor,
                ["--fu-primary-foreground" as string]: "#ffffff",
                ["--fu-radius" as string]: radius,
              }}
            >
              <Button
                variant={variant}
                size={size}
                loading={loading}
                disabled={disabled}
                leftIcon={<Icon name="sparkle" size={16} />}
                onClick={() =>
                  toast({ title: "Playground click", description: `Rendered ${variant} / ${size}` })
                }
              >
                {label}
              </Button>
            </div>

            <div style={{ marginTop: "1rem", position: "relative" }}>
              <pre className="docs-code-block">{generatedCode}</pre>
              <div style={{ marginTop: "0.65rem" }}>
                <Button
                  size="sm"
                  variant="secondary"
                  leftIcon={<Icon name="copy" size={14} />}
                  onClick={() => {
                    navigator.clipboard?.writeText(generatedCode);
                    toast({ title: "Code copied to clipboard", variant: "success" });
                  }}
                >
                  Copy JSX
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Controls</CardTitle>
          </CardHeader>
          <CardContent>
            <Stack gap="1rem">
              <Input label="Button Label" value={label} onChange={(e) => setLabel(e.target.value)} />
              <Select
                label="Variant"
                value={variant}
                onValueChange={(v) => setVariant(v as ButtonVariant)}
                options={[
                  { value: "primary", label: "Primary" },
                  { value: "secondary", label: "Secondary" },
                  { value: "outline", label: "Outline" },
                  { value: "ghost", label: "Ghost" },
                  { value: "danger", label: "Danger" },
                ]}
              />
              <Select
                label="Size"
                value={size}
                onValueChange={(v) => setSize(v as ButtonSize)}
                options={[
                  { value: "sm", label: "Small (sm)" },
                  { value: "md", label: "Medium (md)" },
                  { value: "lg", label: "Large (lg)" },
                ]}
              />
              <Select
                label="Border Radius"
                value={radius}
                onValueChange={setRadius}
                options={[
                  { value: "0.25rem", label: "Sharp (0.25rem)" },
                  { value: "0.625rem", label: "Default (0.625rem)" },
                  { value: "1rem", label: "Rounded (1rem)" },
                  { value: "9999px", label: "Pill (9999px)" },
                ]}
              />
              <div className="fu-field">
                <label htmlFor="pg-color" className="fu-label">Accent Color</label>
                <input
                  id="pg-color"
                  type="color"
                  value={primaryColor}
                  onChange={(e) => setPrimaryColor(e.target.value)}
                  style={{ width: "3.5rem", height: "2.25rem", border: "1px solid var(--fu-border)", borderRadius: "var(--fu-radius-sm)", cursor: "pointer" }}
                />
              </div>
              <Switch label="Loading state" checked={loading} onCheckedChange={setLoading} />
              <Switch label="Disabled state" checked={disabled} onCheckedChange={setDisabled} />
              <Switch label="Dark preview canvas" checked={previewDark} onCheckedChange={setPreviewDark} />
            </Stack>
          </CardContent>
        </Card>
      </div>
    </Stack>
  );
}
