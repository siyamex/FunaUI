"use client";

import React, { useMemo, useState } from "react";
import {
  Badge,
  Button,
  Input,
  Select,
  Stack,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  useToast,
} from "@funaui/react";
import { Icon } from "@funaui/icons";
import {
  COMPONENT_CATALOG,
  type ComponentCategory,
} from "@/data/componentCatalog";
import { MANIFEST_COMPONENT_GROUPS, MANIFEST_COMPONENTS } from "@/data/manifests";
import { MANIFEST_COMPONENT_MAP } from "@/data/manifestRegistry";

const PAGE_SIZE = 24;

export default function ComponentsPage() {
  const { toast } = useToast();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<"All" | ComponentCategory>("All");
  const [page, setPage] = useState(1);

  const [manifestGroup, setManifestGroup] = useState<string>("all");
  const [manifestVariant, setManifestVariant] = useState<"outline" | "obsidian" | "champagne" | "glass">("outline");
  const [manifestDisabled, setManifestDisabled] = useState(false);
  const [manifestLoading, setManifestLoading] = useState(false);
  const [manifestPage, setManifestPage] = useState(1);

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

  const filteredManifest = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MANIFEST_COMPONENTS.filter((c) => {
      if (manifestGroup !== "all" && c.category !== manifestGroup) return false;
      if (!q) return true;
      return c.name.toLowerCase().includes(q) || c.category.toLowerCase().includes(q);
    });
  }, [manifestGroup, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageItems = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

  const getManifestStyle = (): React.CSSProperties => {
    if (manifestVariant === "obsidian") {
      return {
        background: "var(--fu-primary)",
        color: "var(--fu-primary-foreground)",
        border: "1px solid var(--fu-border-strong)",
      };
    }
    if (manifestVariant === "champagne") {
      return {
        background: "var(--fu-primary-soft)",
        color: "var(--fu-foreground)",
        border: "1px solid var(--fu-accent)",
      };
    }
    if (manifestVariant === "glass") {
      return {
        background: "var(--fu-glass-bg)",
        color: "var(--fu-foreground)",
        border: "1px solid var(--fu-glass-border)",
        backdropFilter: "var(--fu-glass-blur)",
      };
    }
    return {
      background: "var(--fu-surface-elevated)",
      color: "var(--fu-foreground)",
      border: "1px solid var(--fu-border)",
    };
  };

  return (
    <Stack gap="2.25rem">
      <header style={{ display: "flex", flexDirection: "column", gap: "0.85rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.65rem", flexWrap: "wrap" }}>
          <Badge>Component Atelier</Badge>
          <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
            {COMPONENT_CATALOG.length} Core &amp; Lab · {MANIFEST_COMPONENTS.length} Manifest Components
          </span>
        </div>
        <h1
          className="fu-display-serif"
          style={{ margin: 0, fontSize: "clamp(2.15rem, 4.2vw, 3.25rem)", lineHeight: 1.06, letterSpacing: "-0.025em" }}
        >
          Component{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Gallery</span>
        </h1>
        <p style={{ margin: 0, fontSize: "0.95rem", color: "var(--fu-muted-foreground)", maxWidth: "40rem", lineHeight: 1.65 }}>
          Browse live-rendered primitives, Apple Liquid Glass surfaces, and all 120 verified manifest components with keyboard navigation and semantic design tokens.
        </p>
      </header>

      <Tabs defaultValue="catalog">
        <TabsList>
          <TabsTrigger value="catalog">Core &amp; Lab ({COMPONENT_CATALOG.length})</TabsTrigger>
          <TabsTrigger value="manifest">Manifest Components ({MANIFEST_COMPONENTS.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="catalog">
          <Stack gap="1.75rem" style={{ paddingTop: "1rem" }}>
            <Stack direction="row" gap="1rem" wrap align="flex-end">
              <div style={{ flex: "1 1 16rem" }}>
                <Input
                  label="Search components"
                  placeholder="Search components..."
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                />
              </div>
              <div className="docs-filter-select" style={{ width: "14rem" }}>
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
                      className={`fu-specimen-stage${isDarkStage ? " docs-stage-dark" : ""}`}
                      style={{ height: "10.5rem" }}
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

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <span style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>
                Showing {(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)} of {filtered.length} components
              </span>
              <Stack direction="row" gap="0.5rem">
                <Button size="sm" variant="outline" disabled={safePage <= 1} onClick={() => setPage((p) => Math.max(1, p - 1))}>
                  ← Previous
                </Button>
                <Button size="sm" variant="outline" disabled={safePage >= totalPages} onClick={() => setPage((p) => Math.min(totalPages, p + 1))}>
                  Next →
                </Button>
              </Stack>
            </div>
          </Stack>
        </TabsContent>

        <TabsContent value="manifest">
          <Stack gap="1.5rem" style={{ paddingTop: "1rem" }}>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "flex-end" }}>
              <div style={{ flex: "1 1 16rem" }}>
                <Input
                  label="Search manifest components"
                  placeholder="Filter 120 components..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <Stack direction="row" gap="0.4rem" wrap>
                {(["outline", "obsidian", "champagne", "glass"] as const).map((v) => (
                  <Button
                    key={v}
                    size="sm"
                    variant={manifestVariant === v ? "primary" : "outline"}
                    onClick={() => setManifestVariant(v)}
                  >
                    {v}
                  </Button>
                ))}
                <Button
                  size="sm"
                  variant={manifestDisabled ? "primary" : "outline"}
                  onClick={() => setManifestDisabled((d) => !d)}
                >
                  Disabled: {manifestDisabled ? "On" : "Off"}
                </Button>
                <Button
                  size="sm"
                  variant={manifestLoading ? "primary" : "outline"}
                  onClick={() => setManifestLoading((l) => !l)}
                >
                  Loading: {manifestLoading ? "On" : "Off"}
                </Button>
              </Stack>
            </div>

            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              <Button
                size="sm"
                variant={manifestGroup === "all" ? "primary" : "outline"}
                onClick={() => { setManifestGroup("all"); setManifestPage(1); }}
              >
                All ({MANIFEST_COMPONENTS.length})
              </Button>
              {MANIFEST_COMPONENT_GROUPS.map((g) => (
                <Button
                  key={g}
                  size="sm"
                  variant={manifestGroup === g ? "primary" : "outline"}
                  onClick={() => { setManifestGroup(g); setManifestPage(1); }}
                >
                  {g}
                </Button>
              ))}
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 320px), 1fr))",
                gap: "1rem",
              }}
            >
              {filteredManifest.slice((manifestPage - 1) * 12, manifestPage * 12).map((comp) => {
                const Comp = MANIFEST_COMPONENT_MAP[comp.name];
                return (
                  <div
                    key={comp.name}
                    style={{
                      ...getManifestStyle(),
                      borderRadius: "var(--fu-radius-lg)",
                      padding: "1rem",
                      display: "flex",
                      flexDirection: "column",
                      gap: "0.75rem",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                      <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.68rem", textTransform: "uppercase", color: "var(--fu-accent)" }}>
                        {comp.category} / {comp.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const pathStr = `components/${comp.category}/${comp.name}.tsx`;
                          navigator.clipboard?.writeText(pathStr);
                          toast({ title: "Copied component path", description: pathStr, variant: "success" });
                        }}
                        style={{
                          border: "1px solid var(--fu-border)",
                          background: "transparent",
                          color: "inherit",
                          borderRadius: "var(--fu-radius-sm)",
                          padding: "0.2rem 0.5rem",
                          fontSize: "0.68rem",
                          cursor: "pointer",
                        }}
                      >
                        Copy Path
                      </button>
                    </div>
                    {Comp ? (
                      <Comp
                        variant={manifestVariant}
                        disabled={manifestDisabled}
                        loading={manifestLoading}
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <span style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>
                Showing {Math.min((manifestPage - 1) * 12 + 1, filteredManifest.length)}–{Math.min(manifestPage * 12, filteredManifest.length)} of {filteredManifest.length} live manifest components
              </span>
              <Stack direction="row" gap="0.5rem">
                <Button size="sm" variant="outline" disabled={manifestPage <= 1} onClick={() => setManifestPage((p) => Math.max(1, p - 1))}>
                  ← Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={manifestPage >= Math.ceil(filteredManifest.length / 12)}
                  onClick={() => setManifestPage((p) => p + 1)}
                >
                  Next →
                </Button>
              </Stack>
            </div>
          </Stack>
        </TabsContent>
      </Tabs>
    </Stack>
  );
}
