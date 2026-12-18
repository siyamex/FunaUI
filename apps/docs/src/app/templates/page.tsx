"use client";

import React, { useState } from "react";
import { Badge, Button, Stack } from "@funaui/react";
import {
  CareTeamDashboard,
  SalesCrmTasksDashboard,
  SavedLibraryDashboard,
  ServicesMegaMenuTemplate,
  StoreAnalyticsDashboard,
  TeamWorkspaceBentoDashboard,
} from "@funaui/templates";

const TEMPLATES = [
  {
    id: "saved-library",
    name: "Saved Library",
    category: "Knowledge & Deals",
    componentName: "SavedLibraryDashboard",
    description: "Slim dark icon rail, search bar, type filter pills, media cards, and collections progress.",
    render: () => <SavedLibraryDashboard />,
  },
  {
    id: "care-team",
    name: "Care Team Directory",
    category: "Healthcare",
    componentName: "CareTeamDashboard",
    description: "Department filters, provider roster cards with live status dots, and shift coverage donut chart.",
    render: () => <CareTeamDashboard />,
  },
  {
    id: "mega-menu",
    name: "Services Mega-Menu",
    category: "Navigation",
    componentName: "ServicesMegaMenuTemplate",
    description: "Frosted translucent navigation bar with interactive 3-column service directory.",
    render: () => <ServicesMegaMenuTemplate />,
  },
  {
    id: "crm-tasks",
    name: "Sales CRM Tasks",
    category: "CRM & Productivity",
    componentName: "SalesCrmTasksDashboard",
    description: "Emerald CRM sidebar, quick-add task input, priority badges, and live daily progress ring.",
    render: () => <SalesCrmTasksDashboard />,
  },
  {
    id: "store-analytics",
    name: "Store Analytics",
    category: "E-Commerce Admin",
    componentName: "StoreAnalyticsDashboard",
    description: "5-metric KPI row, interactive 7d/30d/90d timeframe selector, and SVG revenue trend chart.",
    render: () => <StoreAnalyticsDashboard />,
  },
  {
    id: "team-bento",
    name: "Team Workspace Bento",
    category: "Collaboration",
    componentName: "TeamWorkspaceBentoDashboard",
    description: "Bento workspace with member chips, hours breakdown, week calendar strip, and notifications.",
    render: () => <TeamWorkspaceBentoDashboard />,
  },
] as const;

export default function TemplatesPage() {
  const [selectedId, setSelectedId] = useState<string>(TEMPLATES[0].id);
  const current = TEMPLATES.find((t) => t.id === selectedId) ?? TEMPLATES[0];

  return (
    <Stack gap="2rem">
      <div>
        <div className="fu-eyebrow">@funaui/templates</div>
        <h1 className="fu-display-serif" style={{ margin: "0.35rem 0 0.4rem", fontSize: "2.25rem" }}>
          Dashboard &amp; App Templates
        </h1>
        <p style={{ margin: 0, color: "var(--fu-muted-foreground)" }}>
          Interactive, production-ready dashboard archetypes. Switch templates below and interact with filters, tasks, and charts live.
        </p>
      </div>

      <Stack direction="row" gap="0.5rem" wrap>
        {TEMPLATES.map((tpl) => (
          <Button
            key={tpl.id}
            size="sm"
            variant={tpl.id === current.id ? "primary" : "outline"}
            onClick={() => setSelectedId(tpl.id)}
          >
            {tpl.name}
          </Button>
        ))}
      </Stack>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", flexWrap: "wrap", gap: "0.5rem" }}>
        <div>
          <Badge size="sm">{current.category}</Badge>
          <span style={{ marginLeft: "0.65rem", fontSize: "0.875rem", color: "var(--fu-muted-foreground)" }}>
            {current.description}
          </span>
        </div>
        <code style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.75rem", color: "var(--fu-accent)" }}>
          {`import { ${current.componentName} } from "@funaui/templates";`}
        </code>
      </div>

      <div>{current.render()}</div>
    </Stack>
  );
}
