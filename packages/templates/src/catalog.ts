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

export const LUXURY_TEMPLATES: LuxuryTemplateSpec[] = ARCHETYPE_SPECS.flatMap(
  (group, gIdx) =>
    group.names.map((name, nIdx) => ({
      id: `${group.archetype}-${nIdx + 1}`,
      name,
      category: group.category,
      archetype: group.archetype,
      finish: FINISHES[(gIdx + nIdx) % FINISHES.length] ?? "Obsidian & Champagne",
      description: `${group.category} template crafted in ${FINISHES[(gIdx + nIdx) % FINISHES.length]} finish with live interactive state.`,
    })),
);

const FINISH_STYLES: Record<string, { bg: string; border: string; accent: string; text: string }> = {
  "Obsidian & Champagne": {
    bg: "linear-gradient(145deg, #161513 0%, #0c0c0b 100%)",
    border: "#343028",
    accent: "#b49a70",
    text: "#ede9df",
  },
  "Apple Liquid Glass": {
    bg: "linear-gradient(135deg, rgba(28, 28, 34, 0.88) 0%, rgba(15, 18, 28, 0.94) 100%)",
    border: "rgba(255, 255, 255, 0.25)",
    accent: "#38bdf8",
    text: "#f8fafc",
  },
  "Atelier Ivory": {
    bg: "linear-gradient(145deg, #f5f1e8 0%, #ebe5d8 100%)",
    border: "#cfc8bb",
    accent: "#8c6d46",
    text: "#24231f",
  },
  "Brushed Titanium": {
    bg: "linear-gradient(145deg, #27272a 0%, #18181b 100%)",
    border: "#3f3f46",
    accent: "#d4d4d8",
    text: "#fafafa",
  },
  "Emerald & Slate": {
    bg: "linear-gradient(145deg, #064e3b 0%, #022c22 100%)",
    border: "#065f46",
    accent: "#34d399",
    text: "#ecfdf5",
  },
  "Nocturne Indigo": {
    bg: "linear-gradient(145deg, #1e1b4b 0%, #0f172a 100%)",
    border: "#312e81",
    accent: "#818cf8",
    text: "#eef2ff",
  },
};

export function LuxuryTemplatePreview({ spec }: { spec: LuxuryTemplateSpec }) {
  const theme = FINISH_STYLES[spec.finish] ?? FINISH_STYLES["Obsidian & Champagne"]!;
  const isDarkFinish =
    spec.finish === "Obsidian & Champagne" ||
    spec.finish === "Apple Liquid Glass" ||
    spec.finish === "Brushed Titanium" ||
    spec.finish === "Nocturne Indigo";

  const content = (() => {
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
    React.createElement(
      "div",
      { style: { overflowX: "auto", width: "100%" } },
      React.createElement("div", { style: { minWidth: "660px" } }, content),
    ),
  );
}
