"use client";

import React, { useMemo, useState } from "react";
import { Badge, Button, Input, Select, Stack } from "@funaui/react";
import {
  LUXURY_TEMPLATES,
  LuxuryTemplatePreview,
  type TemplateCategory,
} from "@funaui/templates";

export default function TemplatesPage() {
  const [selectedId, setSelectedId] = useState<string>(LUXURY_TEMPLATES[0]!.id);
  const [category, setCategory] = useState<"All" | TemplateCategory>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return LUXURY_TEMPLATES.filter((t) => {
      if (category !== "All" && t.category !== category) return false;
      if (!q) return true;
      return (
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.finish.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const current =
    LUXURY_TEMPLATES.find((t) => t.id === selectedId) ?? filtered[0] ?? LUXURY_TEMPLATES[0]!;

  return (
    <Stack gap="2rem">
      <header>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.6rem" }}>
          <h1 className="fu-display-serif" style={{ margin: 0, fontSize: "2.15rem" }}>
            Luxury Templates
          </h1>
          <Badge size="sm">{LUXURY_TEMPLATES.length} Templates</Badge>
        </div>
        <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)", maxWidth: "38rem" }}>
          {LUXURY_TEMPLATES.length} interactive, art-directed application and dashboard templates across 6 industries and luxury material finishes.
        </p>
      </header>

      <Stack direction="row" gap="1rem" wrap align="flex-end">
        <div style={{ flex: "1 1 16rem" }}>
          <Input
            label="Search templates"
            placeholder="Search by name, industry, or finish..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="docs-filter-select" style={{ width: "14rem" }}>
          <Select
            label="Industry"
            value={category}
            onValueChange={(v) => setCategory(v as "All" | TemplateCategory)}
            options={[
              { value: "All", label: `All (${LUXURY_TEMPLATES.length})` },
              { value: "Fintech & Wealth", label: "Fintech & Wealth" },
              { value: "SaaS & AI", label: "SaaS & AI" },
              { value: "E-Commerce & Luxury", label: "E-Commerce & Luxury" },
              { value: "Healthcare & Biotech", label: "Healthcare & Biotech" },
              { value: "CRM & Operations", label: "CRM & Operations" },
              { value: "Editorial & Creative", label: "Editorial & Creative" },
            ]}
          />
        </div>
      </Stack>

      {/* Template Selector Grid */}
      <div className="fu-bento-tray docs-thin-scroll" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(175px, 1fr))", maxHeight: "17.5rem", overflowY: "auto" }}>
        {filtered.map((tpl) => {
          const active = tpl.id === current.id;
          return (
            <button
              key={tpl.id}
              type="button"
              onClick={() => setSelectedId(tpl.id)}
              className="fu-gallery-card"
              style={{
                cursor: "pointer",
                textAlign: "left",
                padding: "0.7rem 0.85rem",
                color: "var(--fu-foreground)",
                borderColor: active ? "var(--fu-accent)" : undefined,
                backgroundColor: active ? "var(--fu-primary-soft)" : undefined,
              }}
            >
              <div style={{ fontSize: "0.8rem", fontWeight: 600 }}>{tpl.name}</div>
              <div style={{ fontSize: "0.6875rem", color: "var(--fu-muted-foreground)", marginTop: "0.2rem" }}>
                {tpl.finish}
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Live Preview */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
        <div>
          <Badge size="sm">{current.category}</Badge>
          <span style={{ marginLeft: "0.65rem", fontSize: "0.875rem", fontWeight: 600 }}>
            {current.name}
          </span>
          <span style={{ marginLeft: "0.5rem", fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>
            · {current.finish}
          </span>
        </div>
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            const idx = filtered.findIndex((t) => t.id === current.id);
            const next = filtered[(idx + 1) % filtered.length];
            if (next) setSelectedId(next.id);
          }}
        >
          Next Template →
        </Button>
      </div>

      <LuxuryTemplatePreview spec={current} />
    </Stack>
  );
}
