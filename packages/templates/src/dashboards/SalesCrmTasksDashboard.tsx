"use client";

import React, { useState } from "react";
import { Icon } from "@funaui/icons";

interface CrmTask {
  id: string;
  title: string;
  group: "Overdue" | "Today";
  kind: "Calls" | "Emails" | "Meetings" | "To-dos";
  priority: "High" | "Medium";
  done: boolean;
}

const INITIAL_TASKS: CrmTask[] = [
  { id: "1", title: "Update Q4 forecast", group: "Overdue", kind: "To-dos", priority: "Medium", done: false },
  { id: "2", title: "Check in with Orbital Freight", group: "Overdue", kind: "Calls", priority: "High", done: false },
  { id: "3", title: "Follow up on Pinecrest proposal", group: "Today", kind: "Emails", priority: "High", done: false },
  { id: "4", title: "Discovery call with Cobalt Security", group: "Today", kind: "Calls", priority: "High", done: true },
  { id: "5", title: "Send NetSuite renewal redlines", group: "Today", kind: "Emails", priority: "High", done: false },
  { id: "6", title: "Prep demo for Lumen Health", group: "Today", kind: "Meetings", priority: "Medium", done: false },
];

export interface SalesCrmProps {
  brandName?: string;
}

export function SalesCrmTasksDashboard({
  brandName = "Canopy",
}: SalesCrmProps) {
  const [tasks, setTasks] = useState<CrmTask[]>(INITIAL_TASKS);
  const [filter, setFilter] = useState<"All" | CrmTask["kind"]>("All");
  const [draft, setDraft] = useState("");

  const completed = tasks.filter((t) => t.done).length;
  const pct = tasks.length ? Math.round((completed / tasks.length) * 100) : 0;

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    const title = draft.trim();
    if (!title) return;
    setTasks((prev) => [
      { id: String(Date.now()), title, group: "Today", kind: "To-dos", priority: "Medium", done: false },
      ...prev,
    ]);
    setDraft("");
  };

  const toggle = (id: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const visible = tasks.filter((t) => filter === "All" || t.kind === filter);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "200px minmax(0, 1fr)",
        borderRadius: "var(--fu-radius-lg)",
        overflow: "hidden",
        border: "1px solid #064e3b",
        backgroundColor: "#064e3b",
        color: "#0f172a",
      }}
    >
      {/* Emerald Sidebar */}
      <aside
        aria-label="CRM navigation"
        style={{
          background: "linear-gradient(180deg, #065f46 0%, #022c22 100%)",
          color: "#d1fae5",
          padding: "1.15rem 0.9rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          gap: "1.5rem",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "0.35rem" }}>
          <div style={{ fontWeight: 700, fontSize: "1rem", color: "#ffffff", marginBottom: "0.75rem" }}>
            {brandName} <span style={{ fontSize: "0.7rem", fontWeight: 400, opacity: 0.75 }}>Sales CRM</span>
          </div>
          {["Dashboard", "Contacts", "Deals", "Tasks", "Calendar", "Reports"].map((nav) => {
            const active = nav === "Tasks";
            return (
              <div
                key={nav}
                style={{
                  padding: "0.48rem 0.75rem",
                  borderRadius: 10,
                  fontSize: "0.8125rem",
                  fontWeight: active ? 600 : 400,
                  backgroundColor: active ? "#ffffff" : "transparent",
                  color: active ? "#064e3b" : "#a7f3d0",
                }}
              >
                {nav}
              </div>
            );
          })}
        </div>

        <div style={{ backgroundColor: "rgba(255,255,255,0.08)", borderRadius: 12, padding: "0.75rem", fontSize: "0.75rem" }}>
          <div style={{ fontWeight: 600, color: "#fff" }}>Q4 quota · 69%</div>
          <div style={{ opacity: 0.8, marginTop: "0.15rem" }}>$173K of $250K</div>
        </div>
      </aside>

      {/* White Workspace Surface */}
      <div
        style={{
          backgroundColor: "#f8faf9",
          borderTopLeftRadius: 16,
          borderBottomLeftRadius: 16,
          padding: "1.35rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <div style={{ fontSize: "0.6875rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748b" }}>
              Follow-ups
            </div>
            <h2 style={{ margin: "0.15rem 0 0", fontSize: "1.6rem", fontWeight: 700 }}>Tasks</h2>
          </div>
          <form onSubmit={addTask} style={{ display: "flex", gap: "0.5rem" }}>
            <input
              type="text"
              aria-label="Add a task"
              placeholder="Add a task and press Enter..."
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              style={{
                height: "2.1rem",
                padding: "0 0.75rem",
                borderRadius: 8,
                border: "1px solid #d1d5db",
                backgroundColor: "#ffffff",
                fontSize: "0.8125rem",
              }}
            />
            <button
              type="submit"
              style={{
                height: "2.1rem",
                padding: "0 0.85rem",
                borderRadius: 8,
                border: "none",
                backgroundColor: "#065f46",
                color: "#ffffff",
                fontSize: "0.8125rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              + New task
            </button>
          </form>
        </div>

        {/* Filter Pills */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {(["All", "Calls", "Emails", "Meetings", "To-dos"] as const).map((tab) => {
            const active = filter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                style={{
                  padding: "0.3rem 0.75rem",
                  borderRadius: 9999,
                  border: "1px solid",
                  borderColor: active ? "#065f46" : "#e2e8f0",
                  backgroundColor: active ? "#065f46" : "#ffffff",
                  color: active ? "#ffffff" : "#475569",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
              >
                {tab}
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 210px", gap: "1.25rem", alignItems: "start" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
            {visible.map((t) => (
              <label
                key={t.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.75rem",
                  padding: "0.7rem 0.9rem",
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 10,
                  cursor: "pointer",
                }}
              >
                <span style={{ display: "flex", alignItems: "center", gap: "0.6rem", fontSize: "0.8125rem", textDecoration: t.done ? "line-through" : "none", opacity: t.done ? 0.55 : 1 }}>
                  <input type="checkbox" checked={t.done} onChange={() => toggle(t.id)} />
                  <span>{t.title}</span>
                </span>
                <span
                  style={{
                    fontSize: "0.6875rem",
                    fontWeight: 600,
                    padding: "0.15rem 0.5rem",
                    borderRadius: 9999,
                    backgroundColor: t.priority === "High" ? "#fee2e2" : "#fef3c7",
                    color: t.priority === "High" ? "#b91c1c" : "#b45309",
                  }}
                >
                  {t.priority}
                </span>
              </label>
            ))}
          </div>

          {/* Right Daily Progress */}
          <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
            <div style={{ backgroundColor: "#ffffff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "1rem", display: "flex", alignItems: "center", gap: "0.85rem" }}>
              <div
                style={{
                  width: 52,
                  height: 52,
                  borderRadius: "50%",
                  border: "4px solid #10b981",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontWeight: 700,
                  fontSize: "0.875rem",
                }}
              >
                {pct}%
              </div>
              <div>
                <div style={{ fontWeight: 600, fontSize: "0.8125rem" }}>Daily progress</div>
                <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{completed} of {tasks.length} done</div>
              </div>
            </div>

            <div style={{ backgroundColor: "#064e3b", color: "#ffffff", borderRadius: 12, padding: "1rem", display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <div style={{ fontSize: "0.6875rem", opacity: 0.75 }}>NEXT UP</div>
              <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>
                {tasks.find((t) => !t.done)?.title ?? "All tasks complete"}
              </div>
              <button
                type="button"
                onClick={() => {
                  const firstOpen = tasks.find((t) => !t.done);
                  if (firstOpen) toggle(firstOpen.id);
                }}
                style={{
                  marginTop: "0.25rem",
                  padding: "0.45rem 0.75rem",
                  borderRadius: 8,
                  border: "none",
                  backgroundColor: "#ffffff",
                  color: "#064e3b",
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  cursor: "pointer",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.35rem",
                }}
              >
                <Icon name="check" size={14} />
                <span>Mark done</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
