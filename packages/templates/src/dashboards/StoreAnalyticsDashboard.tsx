"use client";

import React, { useState } from "react";

type TimeRange = "7d" | "30d" | "90d";

const KPI_DATA: Record<
  TimeRange,
  Array<{ label: string; value: string; delta: string; positive: boolean }>
> = {
  "7d": [
    { label: "Revenue", value: "$4,290", delta: "+4.2%", positive: true },
    { label: "Paid orders", value: "58", delta: "+2.1%", positive: true },
    { label: "Average order", value: "$73.96", delta: "-0.8%", positive: false },
    { label: "Conversion", value: "2.48%", delta: "+0.3%", positive: true },
    { label: "Sessions", value: "2,340", delta: "+6.4%", positive: true },
  ],
  "30d": [
    { label: "Revenue", value: "$16,477", delta: "+2.7%", positive: true },
    { label: "Paid orders", value: "213", delta: "+3.1%", positive: true },
    { label: "Average order", value: "$77.36", delta: "-3.0%", positive: false },
    { label: "Conversion", value: "2.32%", delta: "-0.7%", positive: false },
    { label: "Sessions", value: "9,180", delta: "+14.5%", positive: true },
  ],
  "90d": [
    { label: "Revenue", value: "$48,910", delta: "+11.4%", positive: true },
    { label: "Paid orders", value: "641", delta: "+8.9%", positive: true },
    { label: "Average order", value: "$76.30", delta: "+1.2%", positive: true },
    { label: "Conversion", value: "2.41%", delta: "+0.4%", positive: true },
    { label: "Sessions", value: "26,600", delta: "+19.2%", positive: true },
  ],
};

const CHART_POINTS: Record<TimeRange, string> = {
  "7d": "0,95 45,80 90,88 135,62 180,70 225,45 270,38 315,52 360,26",
  "30d": "0,105 45,74 90,94 135,50 180,82 225,60 270,88 315,34 360,48",
  "90d": "0,110 45,92 90,78 135,72 180,58 225,64 270,42 315,30 360,18",
};

export function StoreAnalyticsDashboard() {
  const [range, setRange] = useState<TimeRange>("30d");
  const kpis = KPI_DATA[range];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "200px minmax(0, 1fr)",
        borderRadius: "var(--fu-radius-lg)",
        overflow: "hidden",
        border: "1px solid #1e293b",
        background: "linear-gradient(145deg, #172554 0%, #1e1b4b 100%)",
        color: "#0f172a",
      }}
    >
      {/* Indigo-Slate Sidebar */}
      <aside
        aria-label="Store admin navigation"
        style={{
          padding: "1.15rem 0.9rem",
          color: "#cbd5e1",
          display: "flex",
          flexDirection: "column",
          gap: "0.35rem",
        }}
      >
        <div style={{ fontWeight: 700, fontSize: "1rem", color: "#ffffff", marginBottom: "0.85rem" }}>
          Ember Admin
        </div>
        {["Overview", "Orders", "Products", "Customers", "Analytics", "Subscriptions", "Coupons", "Settings"].map((nav) => {
          const active = nav === "Analytics";
          return (
            <div
              key={nav}
              style={{
                padding: "0.45rem 0.75rem",
                borderRadius: 8,
                fontSize: "0.8125rem",
                fontWeight: active ? 600 : 400,
                backgroundColor: active ? "#2563eb" : "transparent",
                color: active ? "#ffffff" : "#cbd5e1",
              }}
            >
              {nav}
            </div>
          );
        })}
      </aside>

      {/* Main Analytics Panel */}
      <div
        style={{
          backgroundColor: "#eff3fb",
          borderTopLeftRadius: 16,
          borderBottomLeftRadius: 16,
          padding: "1.35rem 1.5rem",
          display: "flex",
          flexDirection: "column",
          gap: "1.15rem",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.75rem" }}>
          <div>
            <div style={{ fontSize: "0.6875rem", letterSpacing: "0.08em", textTransform: "uppercase", color: "#64748b" }}>
              Store · Analytics
            </div>
            <h2 style={{ margin: "0.15rem 0 0", fontSize: "1.6rem", fontWeight: 700 }}>Analytics</h2>
          </div>
          <div style={{ display: "inline-flex", backgroundColor: "#ffffff", border: "1px solid #cbd5e1", borderRadius: 8, padding: 2 }}>
            {(["7d", "30d", "90d"] as TimeRange[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRange(r)}
                style={{
                  padding: "0.3rem 0.65rem",
                  borderRadius: 6,
                  border: "none",
                  cursor: "pointer",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                  backgroundColor: range === r ? "#1e293b" : "transparent",
                  color: range === r ? "#ffffff" : "#475569",
                }}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        {/* 5 KPI Cards */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(145px, 1fr))", gap: "0.75rem" }}>
          {kpis.map((kpi) => (
            <div
              key={kpi.label}
              style={{
                backgroundColor: "#ffffff",
                border: "1px solid #dbe4f0",
                borderRadius: 12,
                padding: "0.85rem",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "0.5rem", fontSize: "0.72rem", color: "#64748b" }}>
                <span>{kpi.label}</span>
                <span style={{ color: kpi.positive ? "#059669" : "#dc2626", fontWeight: 600 }}>
                  {kpi.delta}
                </span>
              </div>
              <div style={{ fontSize: "1.25rem", fontWeight: 700, marginTop: "0.35rem" }}>{kpi.value}</div>
            </div>
          ))}
        </div>

        {/* Revenue Chart + Insights */}
        <div style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: "1rem" }}>
          <div style={{ backgroundColor: "#ffffff", border: "1px solid #dbe4f0", borderRadius: 12, padding: "1rem" }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.75rem" }}>
              Revenue per day ({range})
            </div>
            <svg viewBox="0 0 360 125" style={{ width: "100%", height: "125px" }} aria-label="Revenue per day chart">
              <polyline
                fill="none"
                stroke="#cbd5e1"
                strokeWidth="2"
                points="0,100 45,88 90,98 135,76 180,86 225,74 270,92 315,62 360,68"
              />
              <polyline
                fill="none"
                stroke="#2563eb"
                strokeWidth="2.5"
                points={CHART_POINTS[range]}
              />
            </svg>
          </div>

          <div style={{ backgroundColor: "#ffffff", border: "1px solid #dbe4f0", borderRadius: 12, padding: "1rem", display: "flex", flexDirection: "column", gap: "0.6rem" }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>What stands out</div>
            <p style={{ margin: 0, fontSize: "0.78rem", color: "#475569", lineHeight: 1.5 }}>
              Peak conversion occurred on Saturday with 11 paid orders.
            </p>
            <p style={{ margin: 0, fontSize: "0.78rem", color: "#475569", lineHeight: 1.5 }}>
              Apparel &amp; Accessories grew +22% compared to the previous {range} window.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
