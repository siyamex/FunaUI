"use client";

import React, { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Input,
  Select,
  Stack,
  useToast,
} from "@funaui/react";
import { Icon } from "@funaui/icons";
import {
  COMPONENT_CATALOG,
  type ComponentCategory,
} from "@/data/componentCatalog";

const PAGE_SIZE = 24;

export default function ComponentsPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ComponentCategory>("All");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return COMPONENT_CATALOG.filter((entry) => {
      if (category !== "All" && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.category.toLowerCase().includes(q) ||
        entry.style.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  return (
    <Stack gap="2rem">
      <header>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", marginBottom: "0.6rem" }}>
          <h1 className="fu-display-serif" style={{ margin: 0, fontSize: "2.15rem" }}>
            Component Gallery
          </h1>
          <Badge size="sm">{COMPONENT_CATALOG.length}+ Live Components</Badge>
        </div>
        <p style={{ margin: 0, fontSize: "0.875rem", color: "var(--fu-muted-foreground)", maxWidth: "38rem" }}>
          Browse {COMPONENT_CATALOG.length} live-rendered UI components, variants, and luxury treatments. Click any card&apos;s copy button to grab production JSX.
        </p>
      </header>

      <Stack direction="row" gap="1rem" wrap align="flex-end">
        <div style={{ flex: "1 1 16rem" }}>
          <Input
            label="Search components"
            placeholder="Search (e.g. glass, luxury, badge, slider, vip, input)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
        </div>
        <div style={{ width: "14rem" }}>
          <Select
            label="Category"
            value={category}
            onValueChange={(v) => {
              setCategory(v as "All" | ComponentCategory);
              setPage(1);
            }}
            options={[
              { value: "All", label: `All (${COMPONENT_CATALOG.length})` },
              { value: "Buttons", label: "Buttons" },
              { value: "Glass & Cards", label: "Glass & Cards" },
              { value: "Forms & Inputs", label: "Forms & Inputs" },
              { value: "Badges & Tags", label: "Badges & Tags" },
              { value: "Controls & Sliders", label: "Controls & Sliders" },
              { value: "Loaders & Progress", label: "Loaders & Progress" },
              { value: "Data & KPIs", label: "Data & KPIs" },
              { value: "Lab & Luxury", label: "Lab & Luxury" },
            ]}
          />
        </div>
      </Stack>

      <div className="fu-bento-tray docs-bento-3">
        {pageItems.map((item) => {
          const isDarkStage = item.style === "glass" || item.category === "Lab & Luxury" || item.style === "neon";
          return (
            <div key={item.id} className="fu-gallery-card">
              <div
                className="fu-specimen-stage"
                style={{
                  height: "10.5rem",
                  backgroundColor: isDarkStage ? "#0f1014" : undefined,
                  borderColor: isDarkStage ? "#23252e" : undefined,
                  color: isDarkStage ? "#f4f4f5" : undefined,
                }}
              >
                {item.render()}
              </div>
              <div className="fu-specimen-meta">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                  <span style={{ fontSize: "0.78rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {item.name}
                  </span>
                  <button
                    type="button"
                    aria-label={`Copy JSX for ${item.name}`}
                    onClick={() => {
                      navigator.clipboard?.writeText(item.code);
                      toast({ title: `Copied ${item.name}`, variant: "success" });
                    }}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "var(--fu-muted-foreground)",
                      cursor: "pointer",
                      padding: "0.15rem",
                      display: "inline-flex",
                    }}
                  >
                    <Icon name="copy" size={14} />
                  </button>
                </div>
                <div style={{ fontSize: "0.6875rem", color: "var(--fu-muted-foreground)", marginTop: "0.15rem" }}>
                  {item.category} · {item.style}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Pagination */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
        <span style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>
          Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} components
        </span>
        <Stack direction="row" gap="0.5rem">
          <Button
            size="sm"
            variant="outline"
            disabled={safePage <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            ← Previous
          </Button>
          <Button
            size="sm"
            variant="outline"
            disabled={safePage >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            Next →
          </Button>
        </Stack>
      </div>
    </Stack>
  );
}
