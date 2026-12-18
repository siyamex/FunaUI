import "@testing-library/jest-dom/vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it } from "vitest";
import {
  CareTeamDashboard,
  LUXURY_TEMPLATES,
  LuxuryTemplatePreview,
  SalesCrmTasksDashboard,
  SavedLibraryDashboard,
  ServicesMegaMenuTemplate,
  StoreAnalyticsDashboard,
  TeamWorkspaceBentoDashboard,
} from "./index";

describe("@funaui/templates", () => {
  it("filters SavedLibraryDashboard items by category", async () => {
    const user = userEvent.setup();
    const { container } = render(<SavedLibraryDashboard />);
    expect(screen.getByText("Pricing playbook 2026")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Deals" }));
    expect(screen.queryByText("Pricing playbook 2026")).not.toBeInTheDocument();
    expect(screen.getByText("Mobile app build — Pinecone")).toBeInTheDocument();

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("allows adding a task in SalesCrmTasksDashboard", async () => {
    const user = userEvent.setup();
    const { container } = render(<SalesCrmTasksDashboard />);
    const input = screen.getByLabelText("Add a task");
    await user.type(input, "Review enterprise SLA{enter}");
    expect(screen.getAllByText("Review enterprise SLA").length).toBeGreaterThanOrEqual(1);

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("switches timeframe in StoreAnalyticsDashboard", async () => {
    const user = userEvent.setup();
    render(<StoreAnalyticsDashboard />);
    expect(screen.getByText("$16,477")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "7d" }));
    expect(screen.getByText("$4,290")).toBeInTheDocument();
  });

  it("renders CareTeamDashboard, ServicesMegaMenuTemplate, and TeamWorkspaceBentoDashboard", () => {
    render(
      <div>
        <CareTeamDashboard />
        <ServicesMegaMenuTemplate />
        <TeamWorkspaceBentoDashboard />
      </div>,
    );
    expect(screen.getByText("Dr. Brooklyn Simmons")).toBeInTheDocument();
    expect(screen.getByText("Web Design")).toBeInTheDocument();
    expect(screen.getByText("Breakthrough Brainstorm")).toBeInTheDocument();
  });

  it("provides 50+ luxury templates in LUXURY_TEMPLATES and renders them via LuxuryTemplatePreview", () => {
    expect(LUXURY_TEMPLATES.length).toBeGreaterThanOrEqual(50);
    render(<LuxuryTemplatePreview spec={LUXURY_TEMPLATES[0]!} />);
    expect(screen.getAllByText("Obsidian Wealth Vault").length).toBeGreaterThanOrEqual(1);
  });
});
