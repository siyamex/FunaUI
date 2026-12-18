"use client";

import React, { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  Input,
  Select,
  Stack,
  useToast,
} from "@funaui/react";
import { getIconSvgString, Icon, ICON_REGISTRY, type IconCategory } from "@funaui/icons";

export default function IconsPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"all" | IconCategory>("all");
  const [variant, setVariant] = useState<"outline" | "filled">("outline");
  const [size, setSize] = useState(22);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return ICON_REGISTRY.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [query, category]);

  return (
    <Stack gap="2rem">
      <div>
        <Badge variant="primary" size="sm">@funaui/icons</Badge>
        <h1 style={{ margin: "0.5rem 0 0.4rem", fontSize: "2rem", fontWeight: 800, letterSpacing: "-0.02em" }}>
          Icon Explorer
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
          Original 24×24 SVG icon collection. Click any icon to copy its JSX or SVG markup.
        </p>
      </div>

      <Card>
        <CardContent>
          <Stack direction="row" gap="1rem" wrap align="flex-end">
            <div style={{ flex: "1 1 16rem" }}>
              <Input
                label="Search icons"
                placeholder="Search by name or keyword (e.g. lock, arrow, theme)..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div style={{ width: "12rem" }}>
              <Select
                label="Category"
                value={category}
                onValueChange={(v) => setCategory(v as "all" | IconCategory)}
                options={[
                  { value: "all", label: "All categories" },
                  { value: "interface", label: "Interface" },
                  { value: "navigation", label: "Navigation" },
                  { value: "communication", label: "Communication" },
                  { value: "developer", label: "Developer" },
                  { value: "media", label: "Media" },
                  { value: "security", label: "Security" },
                  { value: "status", label: "Status" },
                  { value: "nature", label: "Nature" },
                ]}
              />
            </div>
            <div style={{ width: "10rem" }}>
              <Select
                label="Style"
                value={variant}
                onValueChange={(v) => setVariant(v as "outline" | "filled")}
                options={[
                  { value: "outline", label: "Outline" },
                  { value: "filled", label: "Filled" },
                ]}
              />
            </div>
            <div style={{ width: "9rem" }}>
              <Select
                label="Size"
                value={String(size)}
                onValueChange={(v) => setSize(Number(v))}
                options={[
                  { value: "16", label: "16px" },
                  { value: "20", label: "20px" },
                  { value: "22", label: "22px" },
                  { value: "28", label: "28px" },
                ]}
              />
            </div>
          </Stack>
        </CardContent>
      </Card>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: "0.85rem",
        }}
      >
        {filtered.map((ic) => (
          <Card key={ic.name} interactive>
            <CardContent style={{ padding: "1rem", display: "flex", flexDirection: "column", alignItems: "center", gap: "0.65rem" }}>
              <div style={{ height: "2.5rem", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={ic.name} size={size} variant={variant} />
              </div>
              <span style={{ fontSize: "0.8125rem", fontWeight: 500 }}>{ic.name}</span>
              <Stack direction="row" gap="0.35rem">
                <Button
                  size="sm"
                  variant="secondary"
                  onClick={() => {
                    navigator.clipboard?.writeText(`<Icon name="${ic.name}" size={${size}} variant="${variant}" />`);
                    toast({ title: `Copied JSX for "${ic.name}"`, variant: "success" });
                  }}
                >
                  JSX
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    const svg = getIconSvgString(ic.name, { size, variant });
                    if (svg) navigator.clipboard?.writeText(svg);
                    toast({ title: `Copied SVG for "${ic.name}"`, variant: "info" });
                  }}
                >
                  SVG
                </Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </div>
    </Stack>
  );
}
