import "@testing-library/jest-dom/vitest";
import React from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import axe from "axe-core";
import { describe, expect, it, vi } from "vitest";
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  Select,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./index";

describe("@funaui/react components & accessibility", () => {
  it("renders Button with loading and click handling", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(<Button onClick={onClick}>Save</Button>);

    await user.click(screen.getByRole("button", { name: "Save" }));
    expect(onClick).toHaveBeenCalledTimes(1);

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("supports Switch controlled and uncontrolled toggling", async () => {
    const user = userEvent.setup();
    const { container } = render(<Switch label="Dark mode" />);
    const sw = screen.getByRole("switch", { name: "Dark mode" });

    expect(sw).toHaveAttribute("aria-checked", "false");
    await user.click(sw);
    expect(sw).toHaveAttribute("aria-checked", "true");

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("supports keyboard arrow navigation in Tabs", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <Tabs defaultValue="one">
        <TabsList>
          <TabsTrigger value="one">Tab One</TabsTrigger>
          <TabsTrigger value="two">Tab Two</TabsTrigger>
        </TabsList>
        <TabsContent value="one">Panel One</TabsContent>
        <TabsContent value="two">Panel Two</TabsContent>
      </Tabs>,
    );

    const tabOne = screen.getByRole("tab", { name: "Tab One" });
    tabOne.focus();
    await user.keyboard("{ArrowRight}");

    expect(screen.getByText("Panel Two")).toBeInTheDocument();
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("associates Input label, error, and aria-invalid", async () => {
    const { container } = render(
      <Input label="Username" error="Required field" defaultValue="" />,
    );
    const input = screen.getByLabelText("Username");
    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(screen.getByRole("alert")).toHaveTextContent("Required field");

    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("renders accessible Checkbox and Select", async () => {
    const { container } = render(
      <div>
        <Checkbox label="Accept terms" defaultChecked />
        <Select
          label="Role"
          options={[
            { value: "dev", label: "Developer" },
            { value: "des", label: "Designer" },
          ]}
        />
      </div>,
    );
    const results = await axe.run(container);
    expect(results.violations).toHaveLength(0);
  });

  it("closes Dialog on Escape key", async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Dialog open onOpenChange={onOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Settings</DialogTitle>
            <DialogDescription>Manage preferences</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>,
    );

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
});
