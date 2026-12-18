import React from "react";
import { SavedLibraryDashboard } from "./dashboards/SavedLibraryDashboard";
import { CareTeamDashboard } from "./dashboards/CareTeamDashboard";
import { ServicesMegaMenuTemplate } from "./dashboards/ServicesMegaMenuTemplate";
import { SalesCrmTasksDashboard } from "./dashboards/SalesCrmTasksDashboard";
import { StoreAnalyticsDashboard } from "./dashboards/StoreAnalyticsDashboard";
import { TeamWorkspaceBentoDashboard } from "./dashboards/TeamWorkspaceBentoDashboard";

export type TemplateCategory =
  | "Fintech & Wealth"
  | "SaaS & AI"
  | "E-Commerce & Luxury"
  | "Healthcare & Biotech"
  | "CRM & Operations"
  | "Editorial & Creative";

export type TemplateArchetype =
  | "saved-library"
  | "care-team"
  | "mega-menu"
  | "crm-tasks"
  | "store-analytics"
  | "team-bento";

export interface LuxuryTemplateSpec {
  id: string;
  name: string;
  category: TemplateCategory;
  archetype: TemplateArchetype;
  finish: string;
  description: string;
}

const ARCHETYPE_SPECS: Array<{
  archetype: TemplateArchetype;
  category: TemplateCategory;
  names: string[];
}> = [
  {
    archetype: "store-analytics",
    category: "Fintech & Wealth",
    names: [
      "Obsidian Wealth Vault",
      "Private Banking Desk",
      "Treasury Yield Console",
      "Venture Fund LP Portal",
      "Crypto Custody Terminal",
      "Hedge Fund Risk Grid",
      "Family Office Ledger",
      "Institutional FX Desk",
      "Luxury Asset Valuation",
    ],
  },
  {
    archetype: "saved-library",
    category: "SaaS & AI",
    names: [
      "Liquid Glass AI Studio",
      "Prompt & Model Library",
      "Vector Knowledge Vault",
      "Research Paper Archive",
      "Design Token Registry",
      "API Docs & Snippets",
      "Agent Memory Explorer",
      "Release Notes Hub",
      "Developer Sandbox Index",
    ],
  },
  {
    archetype: "mega-menu",
    category: "E-Commerce & Luxury",
    names: [
      "Haute Couture Maison",
      "Horology Boutique Nav",
      "Architectural Studio",
      "Private Aviation Charter",
      "Yacht & Villa Concierge",
      "Fine Jewelry Flagship",
      "Bespoke Fragrance House",
      "Minimalist Furniture",
      "Gallery Exhibition Portal",
    ],
  },
  {
    archetype: "care-team",
    category: "Healthcare & Biotech",
    names: [
      "Clinova Care Directory",
      "Surgical Shift Roster",
      "Genomics Lab Ops",
      "Concierge Longevity Clinic",
      "Telehealth Triage Desk",
      "Clinical Trial Monitor",
      "Radiology Reading Queue",
      "Hospital ICU Command",
      "Biotech R&D Directory",
    ],
  },
  {
    archetype: "crm-tasks",
    category: "CRM & Operations",
    names: [
      "Canopy Executive CRM",
      "Enterprise Deal Room",
      "Client Onboarding Queue",
      "VIP Concierge Requests",
      "Legal Redline Tracker",
      "Supply Chain Milestones",
      "Account Renewal Desk",
      "Partner Alliance Ops",
      "M&A Due Diligence",
    ],
  },
  {
    archetype: "team-bento",
    category: "Editorial & Creative",
    names: [
      "Atelier Creative Bento",
      "Film Production Suite",
      "Editorial Newsroom",
      "Music Mastering Studio",
      "Brand Identity Lab",
      "Architecture Review",
      "Fashion Lookbook Hub",
      "Design Critique Board",
      "Podcast Network Console",
    ],
  },
];

const FINISHES = [
  "Obsidian & Champagne",
  "Apple Liquid Glass",
  "Atelier Ivory",
  "Brushed Titanium",
  "Emerald & Slate",
  "Nocturne Indigo",
];

const ALL_ARCHETYPES: TemplateArchetype[] = [
  "store-analytics",
  "saved-library",
  "mega-menu",
  "care-team",
  "crm-tasks",
  "team-bento",
];

export const LUXURY_TEMPLATES: LuxuryTemplateSpec[] = ARCHETYPE_SPECS.flatMap(
  (group, gIdx) =>
    group.names.map((name, nIdx) => {
      const finish = FINISHES[(gIdx * 2 + nIdx) % FINISHES.length] ?? "Obsidian & Champagne";
      const archetype =
        nIdx === 0
          ? group.archetype
          : ALL_ARCHETYPES[(gIdx + nIdx) % ALL_ARCHETYPES.length] ?? group.archetype;
      return {
        id: `${group.archetype}-${nIdx + 1}`,
        name,
        category: group.category,
        archetype,
        finish,
        description: `${group.category} template crafted in ${finish} finish with live interactive state.`,
      };
    }),
);

const FINISH_STYLES: Record<
  string,
  { bg: string; cardBg: string; border: string; accent: string; text: string; muted: string }
> = {
  "Obsidian & Champagne": {
    bg: "linear-gradient(145deg, #161513 0%, #0c0c0b 100%)",
    cardBg: "rgba(32, 30, 26, 0.86)",
    border: "#343028",
    accent: "#c9a96e",
    text: "#ede9df",
    muted: "#a69e8e",
  },
  "Apple Liquid Glass": {
    bg: "linear-gradient(135deg, rgba(24, 28, 38, 0.92) 0%, rgba(12, 16, 26, 0.96) 100%)",
    cardBg: "rgba(255, 255, 255, 0.08)",
    border: "rgba(255, 255, 255, 0.22)",
    accent: "#38bdf8",
    text: "#f8fafc",
    muted: "#cbd5e1",
  },
  "Atelier Ivory": {
    bg: "linear-gradient(145deg, #f5f1e8 0%, #ebe5d8 100%)",
    cardBg: "#ffffff",
    border: "#cfc8bb",
    accent: "#8c6d46",
    text: "#24231f",
    muted: "#6e6a61",
  },
  "Brushed Titanium": {
    bg: "linear-gradient(145deg, #27272a 0%, #18181b 100%)",
    cardBg: "rgba(39, 39, 42, 0.9)",
    border: "#3f3f46",
    accent: "#e4e4e7",
    text: "#fafafa",
    muted: "#a1a1aa",
  },
  "Emerald & Slate": {
    bg: "linear-gradient(145deg, #064e3b 0%, #022c22 100%)",
    cardBg: "rgba(6, 78, 59, 0.55)",
    border: "#065f46",
    accent: "#34d399",
    text: "#ecfdf5",
    muted: "#a7f3d0",
  },
  "Nocturne Indigo": {
    bg: "linear-gradient(145deg, #1e1b4b 0%, #0f172a 100%)",
    cardBg: "rgba(30, 27, 75, 0.65)",
    border: "#312e81",
    accent: "#818cf8",
    text: "#eef2ff",
    muted: "#c7d2fe",
  },
};

function renderBespokeVariant(
  spec: LuxuryTemplateSpec,
  theme: { bg: string; cardBg: string; border: string; accent: string; text: string; muted: string },
  variantIndex: number,
) {
  const layoutMode = variantIndex % 6;
  const tagNum = String(variantIndex + 1).padStart(2, "0");

  // 6 distinct visual architectures for bespoke templates
  if (layoutMode === 1) {
    // Editorial Split Hero + Spec Sheet
    return React.createElement(
      "div",
      {
        style: {
          display: "grid",
          gridTemplateColumns: "1.2fr 0.8fr",
          gap: "0.9rem",
          padding: "1rem",
          borderRadius: "12px",
          background: theme.cardBg,
          border: `1px solid ${theme.border}`,
          color: theme.text,
        },
      },
      React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "0.75rem" } },
        React.createElement(
          "div",
          null,
          React.createElement(
            "div",
            { style: { fontSize: "0.65rem", letterSpacing: "0.14em", textTransform: "uppercase", color: theme.accent, fontFamily: "var(--fu-font-mono)" } },
            `EDITION ${tagNum} · ${spec.category}`,
          ),
          React.createElement(
            "h3",
            { style: { margin: "0.35rem 0 0", fontFamily: "var(--fu-font-serif)", fontSize: "1.35rem", fontWeight: 400, lineHeight: 1.15 } },
            spec.name,
          ),
          React.createElement(
            "p",
            { style: { margin: "0.45rem 0 0", fontSize: "0.75rem", color: theme.muted, lineHeight: 1.5 } },
            spec.description,
          ),
        ),
        React.createElement(
          "div",
          { style: { display: "flex", gap: "0.5rem" } },
          React.createElement(
            "span",
            { style: { padding: "0.35rem 0.75rem", borderRadius: "9999px", background: theme.accent, color: "#111110", fontSize: "0.72rem", fontWeight: 600 } },
            "Launch Workspace",
          ),
          React.createElement(
            "span",
            { style: { padding: "0.35rem 0.75rem", borderRadius: "9999px", border: `1px solid ${theme.border}`, fontSize: "0.72rem" } },
            "Inspect Specs",
          ),
        ),
      ),
      React.createElement(
        "div",
        { style: { display: "flex", flexDirection: "column", gap: "0.5rem", borderLeft: `1px solid ${theme.border}`, paddingLeft: "0.85rem" } },
        ["Gross Volume", "Active Mandates", "Settlement SLA"].map((label, i) =>
          React.createElement(
            "div",
            { key: label, style: { padding: "0.5rem 0.65rem", borderRadius: "8px", border: `1px solid ${theme.border}` } },
            React.createElement("div", { style: { fontSize: "0.65rem", color: theme.muted } }, label),
            React.createElement(
              "div",
              { style: { fontSize: "0.95rem", fontWeight: 600, color: i === 0 ? theme.accent : theme.text, fontFamily: "var(--fu-font-mono)" } },
              i === 0 ? `$${(variantIndex * 1.7 + 4.2).toFixed(2)}M` : i === 1 ? `${18 + variantIndex * 3}` : "99.94%",
            ),
          ),
        ),
      ),
    );
  }

  if (layoutMode === 2) {
    // 3-Column Bento Metrics + Progress Bars
    return React.createElement(
      "div",
      { style: { display: "flex", flexDirection: "column", gap: "0.75rem", color: theme.text } },
      React.createElement(
        "div",
        { style: { display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: "0.65rem" } },
        [
          { k: "Primary Metric", v: `${(variantIndex * 13 + 84) % 99}%` },
          { k: "Throughput", v: `${120 + variantIndex * 14}/hr` },
          { k: "Latency", v: `${(1.1 + (variantIndex % 5) * 0.3).toFixed(1)}ms` },
        ].map((item) =>
          React.createElement(
            "div",
            { key: item.k, style: { padding: "0.75rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.border}` } },
            React.createElement("div", { style: { fontSize: "0.65rem", color: theme.muted, textTransform: "uppercase" } }, item.k),
            React.createElement("div", { style: { fontSize: "1.2rem", fontFamily: "var(--fu-font-serif)", marginTop: "0.2rem", color: theme.accent } }, item.v),
          ),
        ),
      ),
      React.createElement(
        "div",
        { style: { padding: "0.85rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.border}`, display: "flex", justifyContent: "space-between", alignItems: "center" } },
        React.createElement(
          "div",
          null,
          React.createElement("div", { style: { fontSize: "0.82rem", fontWeight: 600 } }, `${spec.name} · Live Pipeline`),
          React.createElement("div", { style: { fontSize: "0.7rem", color: theme.muted } }, `Calibrated in ${spec.finish}`),
        ),
        React.createElement(
          "span",
          { style: { fontFamily: "var(--fu-font-mono)", fontSize: "0.72rem", padding: "0.25rem 0.6rem", borderRadius: "9999px", border: `1px solid ${theme.accent}`, color: theme.accent } },
          "ACTIVE",
        ),
      ),
    );
  }

  if (layoutMode === 3) {
    // Sidebar + Main Feed
    return React.createElement(
      "div",
      { style: { display: "grid", gridTemplateColumns: "8.5rem 1fr", gap: "0.75rem", color: theme.text } },
      React.createElement(
        "aside",
        { style: { padding: "0.75rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", gap: "0.35rem" } },
        React.createElement("div", { style: { fontSize: "0.72rem", fontWeight: 600, color: theme.accent, marginBottom: "0.25rem" } }, "Navigation"),
        ["Overview", "Archive", "Ledger", "Settings"].map((nav, idx) =>
          React.createElement(
            "div",
            {
              key: nav,
              style: {
                fontSize: "0.72rem",
                padding: "0.32rem 0.5rem",
                borderRadius: "6px",
                background: idx === 0 ? theme.accent : "transparent",
                color: idx === 0 ? "#111110" : theme.text,
                fontWeight: idx === 0 ? 600 : 400,
              },
            },
            nav,
          ),
        ),
      ),
      React.createElement(
        "div",
        { style: { padding: "0.85rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", gap: "0.6rem" } },
        React.createElement("div", { style: { fontFamily: "var(--fu-font-serif)", fontSize: "1.1rem" } }, spec.name),
        [1, 2, 3].map((row) =>
          React.createElement(
            "div",
            { key: row, style: { display: "flex", justifyContent: "space-between", fontSize: "0.74rem", paddingTop: "0.4rem", borderTop: `1px solid ${theme.border}` } },
            React.createElement("span", null, `${spec.category.split(" ")[0]} Record #0${variantIndex + row}`),
            React.createElement("span", { style: { color: theme.accent, fontFamily: "var(--fu-font-mono)" } }, "Verified"),
          ),
        ),
      ),
    );
  }

  if (layoutMode === 4) {
    // Timeline / Stepper Showcase
    return React.createElement(
      "div",
      { style: { padding: "1rem", borderRadius: "12px", background: theme.cardBg, border: `1px solid ${theme.border}`, color: theme.text, display: "flex", flexDirection: "column", gap: "0.85rem" } },
      React.createElement(
        "div",
        { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
        React.createElement("span", { style: { fontFamily: "var(--fu-font-serif)", fontSize: "1.15rem" } }, spec.name),
        React.createElement("span", { style: { fontSize: "0.7rem", color: theme.accent, fontFamily: "var(--fu-font-mono)" } }, `STAGE 0${(variantIndex % 3) + 1}`),
      ),
      React.createElement(
        "div",
        { style: { display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: "0.5rem" } },
        ["Discovery", "Curation", "Review", "Release"].map((step, sIdx) =>
          React.createElement(
            "div",
            { key: step, style: { padding: "0.55rem", borderRadius: "8px", border: `1px solid ${sIdx <= 1 ? theme.accent : theme.border}` } },
            React.createElement("div", { style: { fontSize: "0.65rem", color: theme.accent, fontFamily: "var(--fu-font-mono)" } }, `0${sIdx + 1}`),
            React.createElement("div", { style: { fontSize: "0.74rem", fontWeight: 500, marginTop: "0.2rem" } }, step),
          ),
        ),
      ),
    );
  }

  // layoutMode === 5 or 0: Asymmetric Luxury Card Stack
  return React.createElement(
    "div",
    { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem", color: theme.text } },
    React.createElement(
      "div",
      { style: { padding: "0.95rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.accent}` } },
      React.createElement("div", { style: { fontSize: "0.65rem", color: theme.accent, fontFamily: "var(--fu-font-mono)", textTransform: "uppercase" } }, "Featured Module"),
      React.createElement("div", { style: { fontFamily: "var(--fu-font-serif)", fontSize: "1.15rem", margin: "0.35rem 0" } }, spec.name),
      React.createElement("div", { style: { fontSize: "0.73rem", color: theme.muted } }, `${spec.finish} surface architecture`),
    ),
    React.createElement(
      "div",
      { style: { padding: "0.95rem", borderRadius: "10px", background: theme.cardBg, border: `1px solid ${theme.border}`, display: "flex", flexDirection: "column", justifyContent: "space-between" } },
      React.createElement("div", { style: { fontSize: "0.72rem", color: theme.muted } }, "System Health & Telemetry"),
      React.createElement("div", { style: { fontSize: "1.35rem", fontFamily: "var(--fu-font-mono)", color: theme.accent } }, `${94 + (variantIndex % 6)}.8%`),
    ),
  );
}

export function LuxuryTemplatePreview({ spec }: { spec: LuxuryTemplateSpec }) {
  const theme = FINISH_STYLES[spec.finish] ?? FINISH_STYLES["Obsidian & Champagne"]!;
  const isDarkFinish =
    spec.finish === "Obsidian & Champagne" ||
    spec.finish === "Apple Liquid Glass" ||
    spec.finish === "Brushed Titanium" ||
    spec.finish === "Nocturne Indigo";

  const templateIndex = Math.max(
    0,
    LUXURY_TEMPLATES.findIndex((t) => t.id === spec.id),
  );
  const isPrimaryShowcase = spec.id.endsWith("-1");

  const content = (() => {
    if (!isPrimaryShowcase) {
      return renderBespokeVariant(spec, theme, templateIndex);
    }

    switch (spec.archetype) {
      case "saved-library":
        return React.createElement(SavedLibraryDashboard, {
          brandName: spec.name,
          accentColor: theme.accent,
          darkMode: isDarkFinish,
        });
      case "care-team":
        return React.createElement(CareTeamDashboard, {
          brandName: spec.name,
          accentColor: theme.accent,
        });
      case "mega-menu":
        return React.createElement(ServicesMegaMenuTemplate, {
          brandName: spec.name,
        });
      case "crm-tasks":
        return React.createElement(SalesCrmTasksDashboard, {
          brandName: spec.name,
        });
      case "store-analytics":
        return React.createElement(StoreAnalyticsDashboard, {
          brandName: spec.name,
          sectionTitle: spec.category === "Fintech & Wealth" ? "Treasury" : "Analytics",
          accentColor: theme.accent,
          darkMode: isDarkFinish,
        });
      case "team-bento":
        return React.createElement(TeamWorkspaceBentoDashboard, {
          brandName: spec.name,
          accentGradient: `linear-gradient(120deg, ${theme.accent}44 0%, ${theme.accent}88 100%)`,
        });
    }
  })();

  return React.createElement(
    "div",
    {
      style: {
        borderRadius: "16px",
        padding: "0.75rem",
        background: theme.bg,
        border: `1px solid ${theme.border}`,
        boxShadow: "0 20px 48px rgba(0, 0, 0, 0.22)",
      },
    },
    React.createElement(
      "div",
      {
        style: {
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.5rem",
          padding: "0.35rem 0.5rem 0.75rem",
          color: theme.text,
          fontSize: "0.8125rem",
        },
      },
      React.createElement(
        "div",
        { style: { display: "flex", alignItems: "center", gap: "0.6rem" } },
        React.createElement("span", {
          style: {
            width: 8,
            height: 8,
            borderRadius: "50%",
            backgroundColor: theme.accent,
            display: "inline-block",
          },
        }),
        React.createElement("strong", null, spec.name),
      ),
      React.createElement(
        "span",
        { style: { fontSize: "0.7rem", opacity: 0.78, fontFamily: "var(--fu-font-mono)" } },
        `${spec.category} · ${spec.finish}`,
      ),
    ),
    React.createElement("div", { style: { width: "100%", overflowX: "auto" } }, content),
  );
}
