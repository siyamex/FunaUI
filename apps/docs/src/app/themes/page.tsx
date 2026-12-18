"use client";

import React, { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Stack,
  useToast,
} from "@funaui/react";
import { applyThemeTokens, type ThemeName, themes, themeToCssString } from "@funaui/themes";
import { Icon } from "@funaui/icons";

export default function ThemesPage() {
  const { toast } = useToast();
  const [selected, setSelected] = useState<ThemeName>("atelier");
  const currentTheme = themes[selected];

  const handleSelect = (name: ThemeName) => {
    setSelected(name);
    const isDark = document.documentElement.classList.contains("dark");
    applyThemeTokens(isDark ? themes[name].dark : themes[name].light);
    toast({ title: `Applied "${themes[name].label}" theme`, variant: "success" });
  };

  const cssOutput = `${themeToCssString(currentTheme.light, ":root")}\n\n${themeToCssString(currentTheme.dark, ".dark")}`;
  const jsonOutput = JSON.stringify(currentTheme, null, 2);

  return (
    <Stack gap="2rem">
      <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <Badge variant="primary" size="sm">@funaui/themes</Badge>
          <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
            Semantic CSS Variables
          </span>
        </div>
        <h1
          className="fu-display-serif"
          style={{ margin: 0, fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)", lineHeight: 1.06, letterSpacing: "-0.025em" }}
        >
          Theme Builder &amp;{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Design Tokens</span>
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)", fontSize: "0.95rem", lineHeight: 1.6 }}>
          Switch presets live across the entire documentation app or export CSS variables.
        </p>
      </div>

      <div className="docs-grid-3">
        {(Object.keys(themes) as ThemeName[]).map((name) => {
          const t = themes[name];
          const active = selected === name;
          return (
            <Card key={name} interactive>
              <CardHeader>
                <CardTitle>{t.label}</CardTitle>
                <CardDescription>{t.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Stack direction="row" gap="0.5rem" align="center" justify="space-between">
                  <div style={{ display: "flex", gap: "0.35rem" }}>
                    <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: t.light.primary, border: "1px solid var(--fu-border)" }} />
                    <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: t.light.surface, border: "1px solid var(--fu-border)" }} />
                    <span style={{ width: 20, height: 20, borderRadius: "50%", backgroundColor: t.dark.background, border: "1px solid var(--fu-border)" }} />
                  </div>
                  <Button
                    size="sm"
                    variant={active ? "primary" : "secondary"}
                    onClick={() => handleSelect(name)}
                  >
                    {active ? "Active" : "Apply"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          );
        })}
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Exported Tokens ({currentTheme.label})</CardTitle>
        </CardHeader>
        <CardContent>
          <pre className="docs-code-block">{cssOutput}</pre>
          <Stack direction="row" gap="0.65rem" style={{ marginTop: "0.75rem" }}>
            <Button
              size="sm"
              variant="secondary"
              leftIcon={<Icon name="copy" size={14} />}
              onClick={() => {
                navigator.clipboard?.writeText(cssOutput);
                toast({ title: "Copied theme CSS", variant: "success" });
              }}
            >
              Copy CSS
            </Button>
            <Button
              size="sm"
              variant="outline"
              leftIcon={<Icon name="code" size={14} />}
              onClick={() => {
                navigator.clipboard?.writeText(jsonOutput);
                toast({ title: "Copied JSON tokens", variant: "success" });
              }}
            >
              Copy JSON
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Stack>
  );
}
