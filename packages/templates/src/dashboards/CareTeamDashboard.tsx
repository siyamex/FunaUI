"use client";

import React, { useMemo, useState } from "react";
import { Icon } from "@funaui/icons";

type ProviderStatus = "Available" | "In Surgery" | "Absent" | "On Leave";

interface Provider {
  id: string;
  name: string;
  role: string;
  department: string;
  rating: string;
  status: ProviderStatus;
  shift: string;
  patients: number;
}

const PROVIDERS: Provider[] = [
  { id: "1", name: "Dr. Brooklyn Simmons", role: "Pathologist", department: "Pathology", rating: "4.90", status: "Available", shift: "07:00 – 15:00", patients: 14 },
  { id: "2", name: "Dr. Robert Fox", role: "Orthopedic Surgeon", department: "Orthopedics", rating: "4.70", status: "Absent", shift: "Off roster today", patients: 0 },
  { id: "3", name: "Dr. Leslie Alexander", role: "Cardiologist", department: "Cardiology", rating: "4.95", status: "In Surgery", shift: "06:00 – 14:00", patients: 9 },
  { id: "4", name: "Dr. Cameron Williamson", role: "Neurologist", department: "Neurology", rating: "4.88", status: "Available", shift: "08:00 – 16:00", patients: 11 },
  { id: "5", name: "Dr. Savannah Nguyen", role: "Pediatrician", department: "Pediatrics", rating: "4.92", status: "On Leave", shift: "Returns Mon", patients: 0 },
  { id: "6", name: "Dr. Darrell Steward", role: "Emergency Physician", department: "Emergency", rating: "4.84", status: "Available", shift: "09:00 – 17:00", patients: 18 },
];

const STATUS_COLORS: Record<ProviderStatus, string> = {
  Available: "#10b981",
  "In Surgery": "#2563eb",
  "On Leave": "#f59e0b",
  Absent: "#ef4444",
};

export interface CareTeamProps {
  brandName?: string;
  accentColor?: string;
}

export function CareTeamDashboard({
  brandName = "Clinova",
  accentColor = "#2563eb",
}: CareTeamProps) {
  const [department, setDepartment] = useState("All");
  const [query, setQuery] = useState("");

  const departments = ["All", "Cardiology", "Neurology", "Pediatrics", "Orthopedics", "Pathology", "Emergency"];

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROVIDERS.filter((p) => {
      if (department !== "All" && p.department !== department) return false;
      if (!q) return true;
      return p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q);
    });
  }, [department, query]);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "56px minmax(0, 1fr)",
        borderRadius: "var(--fu-radius-lg)",
        overflow: "hidden",
        border: "1px solid #dbe4f0",
        background: "linear-gradient(135deg, #f3f6fc 0%, #eef2fb 100%)",
        color: "#0f172a",
      }}
    >
      {/* Navy Icon Rail */}
      <aside
        aria-label="Clinical navigation"
        style={{
          backgroundColor: "#0f1e45",
          color: "#94a3b8",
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
            backgroundColor: "#2563eb",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
          }}
        >
          +
        </div>
        {(["home", "bell", "shield", "sliders"] as const).map((ic, idx) => (
          <button
            key={ic}
            type="button"
            aria-label={ic}
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: idx === 2 ? "#e0e7ff" : "transparent",
              color: idx === 2 ? "#1d4ed8" : "#94a3b8",
            }}
          >
            <Icon name={ic} size={16} />
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <div style={{ padding: "1.35rem 1.5rem", display: "flex", flexDirection: "column", gap: "1.15rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{brandName} · Departments</div>
            <h2 style={{ margin: "0.15rem 0 0", fontSize: "1.75rem", fontWeight: 700, letterSpacing: "-0.02em" }}>
              Care team <span style={{ fontFamily: "var(--fu-font-serif)", fontStyle: "italic", fontWeight: 400, color: accentColor }}>directory</span>
            </h2>
          </div>
          <input
            type="search"
            aria-label="Search providers"
            placeholder="Search name, role..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              height: "2.15rem",
              padding: "0 0.85rem",
              borderRadius: 9999,
              border: "1px solid #cbd5e1",
              backgroundColor: "#ffffff",
              fontSize: "0.8125rem",
            }}
          />
        </div>

        {/* Department Pills */}
        <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
          {departments.map((dept) => {
            const active = department === dept;
            return (
              <button
                key={dept}
                type="button"
                onClick={() => setDepartment(dept)}
                style={{
                  padding: "0.3rem 0.7rem",
                  borderRadius: 9999,
                  border: "1px solid",
                  borderColor: active ? "#1e293b" : "#cbd5e1",
                  backgroundColor: active ? "#1e293b" : "#ffffff",
                  color: active ? "#ffffff" : "#475569",
                  fontSize: "0.75rem",
                  cursor: "pointer",
                }}
              >
                {dept}
              </button>
            );
          })}
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr) 220px", gap: "1.25rem", alignItems: "start" }}>
          {/* Provider Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(195px, 1fr))", gap: "0.85rem" }}>
            {filtered.map((p) => (
              <div
                key={p.id}
                style={{
                  backgroundColor: "#ffffff",
                  border: "1px solid #e2e8f0",
                  borderRadius: 12,
                  padding: "0.9rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "0.5rem",
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: "50%",
                      backgroundColor: "#e2e8f0",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: "0.75rem",
                      fontWeight: 700,
                      color: "#1e293b",
                    }}
                  >
                    {p.name.split(" ").slice(1).map((n) => n[0]).join("")}
                  </div>
                  <span
                    style={{
                      fontSize: "0.6875rem",
                      fontWeight: 600,
                      color: STATUS_COLORS[p.status],
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "0.3rem",
                    }}
                  >
                    <span style={{ width: 6, height: 6, borderRadius: "50%", backgroundColor: STATUS_COLORS[p.status] }} />
                    {p.status}
                  </span>
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: "0.85rem" }}>{p.name}</div>
                  <div style={{ fontSize: "0.75rem", color: "#64748b" }}>{p.role}</div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", fontSize: "0.75rem", color: "#475569", paddingTop: "0.25rem", borderTop: "1px solid #f1f5f9" }}>
                  <span>★ {p.rating}</span>
                  <span>{p.patients} pts</span>
                </div>
                <div style={{ fontSize: "0.7rem", color: "#64748b" }}>{p.shift}</div>
              </div>
            ))}
          </div>

          {/* Shift Coverage Donut */}
          <div
            style={{
              backgroundColor: "#ffffff",
              border: "1px solid #e2e8f0",
              borderRadius: 12,
              padding: "1rem",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.85rem",
            }}
          >
            <div style={{ width: "100%", display: "flex", justifyContent: "space-between", fontSize: "0.8125rem", fontWeight: 600 }}>
              <span>Shift coverage</span>
              <span style={{ color: "#10b981", fontSize: "0.7rem" }}>● Live</span>
            </div>
            <svg width="116" height="116" viewBox="0 0 120 120" aria-label="Shift coverage chart">
              <circle cx="60" cy="60" r="44" fill="none" stroke="#e2e8f0" strokeWidth="14" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#10b981" strokeWidth="14" strokeDasharray="138 276" strokeDashoffset="0" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#2563eb" strokeWidth="14" strokeDasharray="50 276" strokeDashoffset="-138" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#f59e0b" strokeWidth="14" strokeDasharray="44 276" strokeDashoffset="-188" />
              <circle cx="60" cy="60" r="44" fill="none" stroke="#ef4444" strokeWidth="14" strokeDasharray="44 276" strokeDashoffset="-232" />
              <text x="60" y="62" textAnchor="middle" fontSize="22" fontWeight="700" fill="#0f172a">6</text>
              <text x="60" y="76" textAnchor="middle" fontSize="9" fill="#64748b">on roster</text>
            </svg>
            <div style={{ width: "100%", display: "flex", flexDirection: "column", gap: "0.4rem", fontSize: "0.75rem" }}>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}><span>● Available</span><strong>3</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}><span>● In Surgery</span><strong>1</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}><span>● On Leave</span><strong>1</strong></div>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem" }}><span>● Absent</span><strong>1</strong></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
