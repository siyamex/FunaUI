"use client";

import React, { useMemo, useState } from "react";
import { Icon } from "@funaui/icons";

type ItemKind = "All" | "Deals" | "Docs" | "Recordings" | "Links";

interface SavedItem {
  id: string;
  kind: Exclude<ItemKind, "All">;
  title: string;
  meta: string;
  highlight?: string;
  accent: string;
}

const SAVED_ITEMS: SavedItem[] = [
  {
    id: "1",
    kind: "Deals",
    title: "Mobile app build — Pinecone",
    meta: "Pipeline · ID-3425 · Saved 6 Nov",
    highlight: "$33K",
    accent: "#f87171",
  },
  {
    id: "2",
    kind: "Docs",
    title: "Pricing playbook 2026",
    meta: "Enablement team · Saved 11 Nov",
    accent: "#52525b",
  },
  {
    id: "3",
    kind: "Recordings",
    title: "Negotiation — Brightline Media",
    meta: "Recording · 28 min · Saved 10 Nov",
    accent: "#fb7185",
  },
  {
    id: "4",
    kind: "Docs",
    title: "Competitor notes: where Corvo wins",
    meta: "Notes · Leo Fischer · Saved 8 Nov",
    accent: "#e4e4e7",
  },
  {
    id: "5",
    kind: "Links",
    title: "Objection handling cheat sheet",
    meta: "enablement.ember.team · Saved 7 Nov",
    accent: "#fca5a5",
  },
  {
    id: "6",
    kind: "Recordings",
    title: "Sales training: pricing objections",
    meta: "Recording · 24 min · Saved 6 Nov",
    accent: "#d4d4d8",
  },
];

const COLLECTIONS = [
  { name: "Q4 closing deals", count: 12, pct: 76, color: "#ef4444" },
  { name: "Competitor intel", count: 9, pct: 58, color: "#52525b" },
  { name: "Proposal templates", count: 7, pct: 44, color: "#f87171" },
  { name: "Call highlights", count: 16, pct: 84, color: "#3f3f46" },
];

export interface SavedLibraryProps {
  brandName?: string;
  accentColor?: string;
  darkMode?: boolean;
}

export function SavedLibraryDashboard({
  brandName = "Saved Library",
  accentColor = "#ef4444",
  darkMode = false,
}: SavedLibraryProps) {
  const [activeKind, setActiveKind] = useState<ItemKind>("All");
  const [query, setQuery] = useState("");
  const [savedIds, setSavedIds] = useState<string[]>(SAVED_ITEMS.map((i) => i.id));
  const bgMain = darkMode ? "#121211" : "#fafaf9";
  const cardBg = darkMode ? "#1b1a18" : "#ffffff";
  const cardBorder = darkMode ? "#2d2b27" : "#e4e4e7";
  const textPrimary = darkMode ? "#ede9df" : "#18181b";
  const textMuted = darkMode ? "#9c978d" : "#71717a";

  const visibleItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SAVED_ITEMS.filter((item) => {
      if (!savedIds.includes(item.id)) return false;
      if (activeKind !== "All" && item.kind !== activeKind) return false;
      if (!q) return true;
      return item.title.toLowerCase().includes(q) || item.meta.toLowerCase().includes(q);
    });
  }, [activeKind, query, savedIds]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "56px minmax(0, 1fr)",
        minHeight: "34rem",
        borderRadius: "var(--fu-radius-lg)",
        overflow: "hidden",
        border: `1px solid ${cardBorder}`,
        backgroundColor: bgMain,
        color: textPrimary,
      }}
    >
      {/* Slim Dark Icon Rail */}
      <aside
        aria-label="Workspace rail"
        style={{
          backgroundColor: "#141416",
          color: "#a1a1aa",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          padding: "1rem 0",
          gap: "0.9rem",
        }}
      >
        <div
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            backgroundColor: "#ef4444",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: "0.85rem",
          }}
        >
          %
        </div>
        {(["home", "layers", "code", "bell", "sliders"] as const).map((ic, idx) => (
          <button
            key={ic}
            type="button"
            aria-label={ic}
            style={{
              width: 34,
              height: 34,
              borderRadius: 8,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: idx === 1 ? "#fafafa" : "transparent",
              color: idx === 1 ? "#ef4444" : "#a1a1aa",
            }}
          >
            <Icon name={ic} size={16} />
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <div style={{ padding: "1.25rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
        {/* Top Bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div style={{ fontSize: "0.8125rem", color: textMuted }}>
            Friday, November 13 · <strong style={{ color: textPrimary }}>{brandName}</strong>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
            <input
              type="search"
              aria-label="Search saved items"
              placeholder="Search deals, docs, recordings..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              style={{
                height: "2.1rem",
                padding: "0 0.75rem",
                borderRadius: 9999,
                border: "1px solid #e4e4e7",
                backgroundColor: "#ffffff",
                fontSize: "0.8125rem",
                minWidth: "14rem",
              }}
            />
            {savedIds.length < SAVED_ITEMS.length ? (
              <button
                type="button"
                onClick={() => setSavedIds(SAVED_ITEMS.map((i) => i.id))}
                style={{
                  height: "2.1rem",
                  padding: "0 0.75rem",
                  borderRadius: 9999,
                  border: "1px solid #e4e4e7",
                  backgroundColor: "#fff",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
              >
                Restore all
              </button>
            ) : null}
          </div>
        </div>

        {/* Title & Filter Pills */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <h2 style={{ margin: 0, fontSize: "1.65rem", fontWeight: 700, letterSpacing: "-0.02em", fontFamily: "var(--fu-font-serif)" }}>
              {brandName}
            </h2>
            <p style={{ margin: "0.2rem 0 0", fontSize: "0.8125rem", color: textMuted }}>
              Curated assets, proposals, research notes and recordings.
            </p>
          </div>
          <div style={{ display: "flex", gap: "0.35rem", flexWrap: "wrap" }}>
            {(["All", "Deals", "Docs", "Recordings", "Links"] as ItemKind[]).map((kind) => {
              const active = activeKind === kind;
              return (
                <button
                  key={kind}
                  type="button"
                  onClick={() => setActiveKind(kind)}
                  style={{
                    padding: "0.35rem 0.75rem",
                    borderRadius: 9999,
                    border: "1px solid",
                    borderColor: active ? "#18181b" : "#e4e4e7",
                    backgroundColor: active ? "#18181b" : "#ffffff",
                    color: active ? "#ffffff" : "#52525b",
                    fontSize: "0.75rem",
                    fontWeight: 500,
                    cursor: "pointer",
                  }}
                >
                  {kind}
                </button>
              );
            })}
          </div>
        </div>

        {/* Cards + Collections */}
        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 230px", gap: "1.25rem", alignItems: "start" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))", gap: "0.85rem" }}>
            {visibleItems.map((item) => (
              <div
                key={item.id}
                style={{
                  backgroundColor: cardBg,
                  border: `1px solid ${cardBorder}`,
                  borderRadius: 12,
                  padding: "0.75rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.6rem",
                }}
              >
                <div
                  style={{
                    height: "5.5rem",
                    borderRadius: 8,
                    background: `linear-gradient(135deg, ${item.accent}, ${item.accent}cc)`,
                    color: item.accent === "#e4e4e7" ? "#18181b" : "#ffffff",
                    padding: "0.65rem",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: "0.6875rem", fontWeight: 600, opacity: 0.9 }}>
                    {item.kind}
                  </span>
                  {item.highlight ? (
                    <span style={{ fontSize: "1.35rem", fontWeight: 700 }}>{item.highlight}</span>
                  ) : null}
                </div>
                <div style={{ fontWeight: 600, fontSize: "0.8125rem", lineHeight: 1.35 }}>
                  {item.title}
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "0.7rem", color: "#71717a" }}>
                  <span>{item.meta}</span>
                  <button
                    type="button"
                    aria-label={`Remove ${item.title} from saved`}
                    onClick={() => toggleSave(item.id)}
                    style={{
                      border: "none",
                      background: "transparent",
                      color: "#ef4444",
                      cursor: "pointer",
                      fontSize: "0.75rem",
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Right Collections */}
          <div
            style={{
              backgroundColor: cardBg,
              border: `1px solid ${cardBorder}`,
              borderRadius: 12,
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              gap: "0.85rem",
            }}
          >
            <div style={{ fontWeight: 600, fontSize: "0.9375rem" }}>Collections</div>
            {COLLECTIONS.map((col) => (
              <div key={col.name}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem", marginBottom: "0.3rem" }}>
                  <span style={{ fontWeight: 500 }}>{col.name}</span>
                  <span style={{ color: textMuted }}>{col.count} items</span>
                </div>
                <div style={{ height: 4, borderRadius: 9999, backgroundColor: darkMode ? "#2a2824" : "#f4f4f5", overflow: "hidden" }}>
                  <div style={{ width: `${col.pct}%`, height: "100%", backgroundColor: accentColor }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
