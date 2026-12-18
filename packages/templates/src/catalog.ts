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

export function LuxuryTemplatePreview({ spec }: { spec: LuxuryTemplateSpec }) {
  switch (spec.archetype) {
    case "saved-library":
      return React.createElement(SavedLibraryDashboard);
    case "care-team":
      return React.createElement(CareTeamDashboard);
    case "mega-menu":
      return React.createElement(ServicesMegaMenuTemplate);
    case "crm-tasks":
      return React.createElement(SalesCrmTasksDashboard);
    case "store-analytics":
      return React.createElement(StoreAnalyticsDashboard);
    case "team-bento":
      return React.createElement(TeamWorkspaceBentoDashboard);
  }
}
