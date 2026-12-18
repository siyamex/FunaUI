"use client";

import React, { useEffect, useMemo, useState } from "react";
import { Badge, Button, Input, Stack, Tabs, TabsContent, TabsList, TabsTrigger, useToast } from "@funaui/react";
import { Icon } from "@funaui/icons";
import {
  LUXURY_TEMPLATES,
  LuxuryTemplatePreview,
  type TemplateCategory,
} from "@funaui/templates";
import { MANIFEST_LAYOUT_GROUPS, MANIFEST_LAYOUTS } from "@/data/manifests";
import { MANIFEST_LAYOUT_MAP } from "@/data/manifestRegistry";

type ViewportMode = "1440" | "1280" | "768" | "375";

const VIEWPORT_WIDTH: Record<ViewportMode, string> = {
  "1440": "100%",
  "1280": "1280px",
  "768": "768px",
  "375": "375px",
};

const CATEGORIES: Array<"All" | TemplateCategory> = [
  "All",
  "Fintech & Wealth",
  "SaaS & AI",
  "E-Commerce & Luxury",
  "Healthcare & Biotech",
  "CRM & Operations",
  "Editorial & Creative",
];

export default function TemplatesPage() {
  const { toast } = useToast();
  const [category, setCategory] = useState<"All" | TemplateCategory>("All");
  const [query, setQuery] = useState("");
  const [columns, setColumns] = useState<1 | 2>(2);
  const [viewport, setViewport] = useState<ViewportMode>("1440");
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [showCodeId, setShowCodeId] = useState<string | null>(null);
  const [layoutGroup, setLayoutGroup] = useState<string>("all");
  const [layoutVariant, setLayoutVariant] = useState<"atelier-ivory" | "obsidian-gold" | "liquid-glass">("atelier-ivory");
  const [layoutPage, setLayoutPage] = useState(1);

  useEffect(() => {
    if (!focusedId) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setFocusedId(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [focusedId]);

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

  const filteredLayouts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return MANIFEST_LAYOUTS.filter((l) => {
      if (layoutGroup !== "all" && l.category !== layoutGroup) return false;
      if (!q) return true;
      return l.name.toLowerCase().includes(q) || l.category.toLowerCase().includes(q);
    });
  }, [layoutGroup, query]);

  const focusedTemplate = focusedId
    ? LUXURY_TEMPLATES.find((t) => t.id === focusedId) ?? null
    : null;

  const getTemplateJsx = (id: string) => `import { LUXURY_TEMPLATES, LuxuryTemplatePreview } from "@funaui/templates";

const spec = LUXURY_TEMPLATES.find((t) => t.id === "${id}")!;

export default function Page() {
  return <LuxuryTemplatePreview spec={spec} />;
}`;

  return (
    <Stack gap="2.25rem">
      {/* Editorial Header */}
      <header style={{ display: "flex", flexDirection: "column", gap: "1rem", paddingTop: "0.5rem" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", flexWrap: "wrap" }}>
          <Badge>Template Atelier</Badge>
          <span className="fu-eyebrow" style={{ color: "var(--fu-accent)", letterSpacing: "0.14em" }}>
            {LUXURY_TEMPLATES.length} Live Templates · All Visible
          </span>
        </div>

        <h1
          className="fu-display-serif"
          style={{
            margin: 0,
            fontSize: "clamp(2.15rem, 4.2vw, 3.35rem)",
            lineHeight: 1.06,
            letterSpacing: "-0.025em",
          }}
        >
          Curated Templates &amp;{" "}
          <span style={{ fontStyle: "italic", color: "var(--fu-accent)" }}>Flagships</span>
        </h1>

        <p
          style={{
            margin: 0,
            fontSize: "0.975rem",
            lineHeight: 1.65,
            color: "var(--fu-muted-foreground)",
            maxWidth: "42rem",
          }}
        >
          Every art-directed application shell, wealth console, clinical portal, and luxury
          storefront rendered live below. Filter by industry or expand any template into studio view.
        </p>
      </header>

      {/* Search, Columns & Industry Filter Pills */}
      <Tabs defaultValue="templates">
        <TabsList>
          <TabsTrigger value="templates">Full Templates ({LUXURY_TEMPLATES.length})</TabsTrigger>
          <TabsTrigger value="layouts">Manifest Layouts ({MANIFEST_LAYOUTS.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="templates">
          <Stack gap="1.75rem" style={{ paddingTop: "1rem" }}>
      <section aria-label="Template filters" style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <div style={{ display: "flex", gap: "0.85rem", flexWrap: "wrap", alignItems: "flex-end" }}>
          <div style={{ flex: "1 1 18rem" }}>
            <Input
              label="Search templates"
              placeholder="Search by name, industry, or material finish..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <Stack direction="row" gap="0.45rem" align="center" wrap>
            <Button
              size="sm"
              variant={columns === 2 ? "primary" : "outline"}
              onClick={() => setColumns(2)}
            >
              2 Columns
            </Button>
            <Button
              size="sm"
              variant={columns === 1 ? "primary" : "outline"}
              onClick={() => setColumns(1)}
            >
              1 Column
            </Button>
            <span
              style={{
                fontFamily: "var(--fu-font-mono)",
                fontSize: "0.75rem",
                color: "var(--fu-muted-foreground)",
                paddingLeft: "0.35rem",
              }}
            >
              Showing {filtered.length} / {LUXURY_TEMPLATES.length}
            </span>
          </Stack>
        </div>

        <div
          role="tablist"
          aria-label="Filter templates by industry"
          style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}
        >
          {CATEGORIES.map((cat) => {
            const count =
              cat === "All"
                ? LUXURY_TEMPLATES.length
                : LUXURY_TEMPLATES.filter((t) => t.category === cat).length;
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.45rem",
                  padding: "0.42rem 0.85rem",
                  borderRadius: "var(--fu-radius-full)",
                  border: active ? "1px solid var(--fu-accent)" : "1px solid var(--fu-border)",
                  background: active ? "var(--fu-accent)" : "var(--fu-surface-elevated)",
                  color: active ? "var(--fu-accent-foreground)" : "var(--fu-foreground)",
                  fontSize: "0.8rem",
                  fontWeight: active ? 600 : 500,
                  cursor: "pointer",
                  transition: "all 150ms ease",
                }}
              >
                <span>{cat}</span>
                <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.7rem", opacity: 0.78 }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* All Templates Live Simultaneously */}
      <section
        aria-label="All live templates"
        style={{
          display: "grid",
          gridTemplateColumns:
            columns === 2 ? "repeat(auto-fit, minmax(min(100%, 34rem), 1fr))" : "1fr",
          gap: "1.5rem",
        }}
      >
        {filtered.map((tpl) => {
          const isCode = showCodeId === tpl.id;
          return (
            <article
              key={tpl.id}
              style={{
                borderRadius: "var(--fu-radius-xl)",
                border: "1px solid var(--fu-border)",
                backgroundColor: "var(--fu-surface-elevated)",
                boxShadow: "var(--fu-shadow-md)",
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
              }}
            >
              {/* Template Card Header Bar */}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  flexWrap: "wrap",
                  gap: "0.65rem",
                  padding: "0.75rem 1rem",
                  borderBottom: "1px solid var(--fu-border)",
                  backgroundColor: "var(--fu-surface)",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.55rem", flexWrap: "wrap" }}>
                  <Badge size="sm">{tpl.category}</Badge>
                  <span className="fu-display-serif" style={{ fontSize: "1.1rem" }}>
                    {tpl.name}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--fu-font-mono)",
                      fontSize: "0.7rem",
                      color: "var(--fu-muted-foreground)",
                    }}
                  >
                    · {tpl.finish}
                  </span>
                </div>

                <Stack direction="row" gap="0.35rem" wrap>
                  <Button
                    size="sm"
                    variant={isCode ? "primary" : "outline"}
                    onClick={() => setShowCodeId(isCode ? null : tpl.id)}
                  >
                    {isCode ? "Preview" : "JSX"}
                  </Button>
                  <Button
                    size="sm"
                    variant="secondary"
                    leftIcon={<Icon name="copy" size={13} />}
                    onClick={() => {
                      navigator.clipboard?.writeText(getTemplateJsx(tpl.id));
                      toast({ title: `Copied JSX for "${tpl.name}"`, variant: "success" });
                    }}
                  >
                    Copy
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setViewport("1440");
                      setFocusedId(tpl.id);
                    }}
                  >
                    Expand
                  </Button>
                </Stack>
              </div>

              {/* Live Preview or JSX */}
              {isCode ? (
                <pre
                  style={{
                    margin: 0,
                    padding: "1.25rem",
                    overflowX: "auto",
                    fontFamily: "var(--fu-font-mono)",
                    fontSize: "0.8rem",
                    lineHeight: 1.6,
                    background: "var(--fu-primary)",
                    color: "var(--fu-primary-foreground)",
                    flex: 1,
                  }}
                >
                  <code>{getTemplateJsx(tpl.id)}</code>
                </pre>
              ) : (
                <div style={{ padding: "0.85rem", overflowX: "auto" }}>
                  <LuxuryTemplatePreview spec={tpl} />
                </div>
              )}
            </article>
          );
        })}
      </section>
          </Stack>
        </TabsContent>

        <TabsContent value="layouts">
          <Stack gap="1.5rem" style={{ paddingTop: "1rem" }}>
            <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", alignItems: "flex-end" }}>
              <div style={{ flex: "1 1 18rem" }}>
                <Input
                  label="Search manifest layouts"
                  placeholder="Filter 120 responsive layouts..."
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <Stack direction="row" gap="0.4rem" wrap>
                {(["atelier-ivory", "obsidian-gold", "liquid-glass"] as const).map((lv) => (
                  <Button
                    key={lv}
                    size="sm"
                    variant={layoutVariant === lv ? "primary" : "outline"}
                    onClick={() => setLayoutVariant(lv)}
                  >
                    {lv}
                  </Button>
                ))}
              </Stack>
            </div>

            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              <Button size="sm" variant={layoutGroup === "all" ? "primary" : "outline"} onClick={() => { setLayoutGroup("all"); setLayoutPage(1); }}>
                All ({MANIFEST_LAYOUTS.length})
              </Button>
              {MANIFEST_LAYOUT_GROUPS.map((g) => (
                <Button key={g} size="sm" variant={layoutGroup === g ? "primary" : "outline"} onClick={() => { setLayoutGroup(g); setLayoutPage(1); }}>
                  {g}
                </Button>
              ))}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
              {filteredLayouts.slice((layoutPage - 1) * 6, layoutPage * 6).map((lay) => {
                const LayComp = MANIFEST_LAYOUT_MAP[lay.name];
                return (
                  <div key={lay.name} style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.72rem", textTransform: "uppercase", color: "var(--fu-accent)" }}>
                        {lay.category} / {lay.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const p = `layouts/${lay.category}/${lay.name}.tsx`;
                          navigator.clipboard?.writeText(p);
                          toast({ title: "Copied layout path", description: p, variant: "success" });
                        }}
                        style={{
                          border: "1px solid var(--fu-border)",
                          background: "transparent",
                          color: "inherit",
                          borderRadius: "var(--fu-radius-sm)",
                          padding: "0.25rem 0.6rem",
                          fontSize: "0.72rem",
                          cursor: "pointer",
                        }}
                      >
                        Copy Path
                      </button>
                    </div>
                    {LayComp ? <LayComp variant={layoutVariant} /> : null}
                  </div>
                );
              })}
            </div>

            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "1rem" }}>
              <span style={{ fontSize: "0.8125rem", color: "var(--fu-muted-foreground)" }}>
                Showing {Math.min((layoutPage - 1) * 6 + 1, filteredLayouts.length)}–{Math.min(layoutPage * 6, filteredLayouts.length)} of {filteredLayouts.length} live manifest layouts
              </span>
              <Stack direction="row" gap="0.5rem">
                <Button size="sm" variant="outline" disabled={layoutPage <= 1} onClick={() => setLayoutPage((p) => Math.max(1, p - 1))}>
                  ← Previous
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  disabled={layoutPage >= Math.ceil(filteredLayouts.length / 6)}
                  onClick={() => setLayoutPage((p) => p + 1)}
                >
                  Next →
                </Button>
              </Stack>
            </div>
          </Stack>
        </TabsContent>
      </Tabs>

      {/* Fullscreen Studio Modal when Expanding a Template */}
      {focusedTemplate && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${focusedTemplate.name} fullscreen studio`}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 1200,
            backgroundColor: "var(--fu-background)",
            padding: "1.5rem",
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              flexWrap: "wrap",
              gap: "0.75rem",
              padding: "0.75rem 1rem",
              borderRadius: "var(--fu-radius-lg)",
              backgroundColor: "var(--fu-surface-elevated)",
              border: "1px solid var(--fu-border)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <Badge size="sm">{focusedTemplate.category}</Badge>
              <span className="fu-display-serif" style={{ fontSize: "1.2rem" }}>
                {focusedTemplate.name}
              </span>
            </div>

            <Stack direction="row" gap="0.4rem" wrap>
              {(["1440", "1280", "768", "375"] as ViewportMode[]).map((vp) => (
                <Button
                  key={vp}
                  size="sm"
                  variant={viewport === vp ? "primary" : "outline"}
                  onClick={() => setViewport(vp)}
                >
                  {vp === "1440" ? "Studio" : `${vp}px`}
                </Button>
              ))}
              <Button size="sm" variant="primary" onClick={() => setFocusedId(null)}>
                Close (Esc)
              </Button>
            </Stack>
          </div>

          <div
            style={{
              width: VIEWPORT_WIDTH[viewport],
              maxWidth: "100%",
              margin: "0 auto",
              transition: "width 220ms var(--fu-ease-standard)",
            }}
          >
            <LuxuryTemplatePreview spec={focusedTemplate} />
          </div>
        </div>
      )}
    </Stack>
  );
}
