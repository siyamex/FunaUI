"use client";

import React, { useState } from "react";
import { Icon } from "@funaui/icons";

const WEEK_DAYS = [
  { day: "Mon", date: 15 },
  { day: "Tue", date: 16 },
  { day: "Wed", date: 17 },
  { day: "Thu", date: 18 },
  { day: "Fri", date: 19 },
  { day: "Sat", date: 20 },
];

export interface TeamBentoProps {
  brandName?: string;
  accentGradient?: string;
}

export function TeamWorkspaceBentoDashboard({
  brandName = "Work's always better together",
  accentGradient = "linear-gradient(120deg, #e9d5ff 0%, #c4b5fd 100%)",
}: TeamBentoProps) {
  const [selectedDay, setSelectedDay] = useState(17);
  const [notifTab, setNotifTab] = useState<"Overview" | "Shared" | "Comments">("Overview");

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "56px minmax(0, 1fr)",
        borderRadius: "var(--fu-radius-lg)",
        overflow: "hidden",
        border: "1px solid var(--fu-border)",
        backgroundColor: "#f4f3f6",
        color: "#18181b",
      }}
    >
      {/* Slim Dark Rail */}
      <aside
        aria-label="Team rail"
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
        <div style={{ fontWeight: 800, fontSize: "0.95rem", color: "#ffffff" }}>//</div>
        {(["home", "layers", "bell", "sliders"] as const).map((ic, idx) => (
          <button
            key={ic}
            type="button"
            aria-label={ic}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              backgroundColor: idx === 1 ? "#e9d5ff" : "transparent",
              color: idx === 1 ? "#18181b" : "#a1a1aa",
            }}
          >
            <Icon name={ic} size={16} />
          </button>
        ))}
      </aside>

      {/* Bento Grid */}
      <div style={{ padding: "1.25rem 1.4rem", display: "grid", gridTemplateColumns: "1.55fr 1fr", gap: "1rem" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          {/* Banner */}
          <div
            style={{
              borderRadius: 14,
              padding: "1.1rem 1.25rem",
              background: accentGradient,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ fontWeight: 700, fontSize: "1.1rem" }}>{brandName}</div>
              <div style={{ fontSize: "0.78rem", color: "#3f3f46", marginTop: "0.2rem" }}>
                Collaborate across sessions, shared notes, and team reviews.
              </div>
            </div>
            <button
              type="button"
              style={{
                padding: "0.45rem 0.9rem",
                borderRadius: 9999,
                border: "none",
                backgroundColor: "#18181b",
                color: "#ffffff",
                fontSize: "0.75rem",
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              + Add member
            </button>
          </div>

          {/* Middle Row: Members, Data, Impact */}
          <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 0.8fr", gap: "0.85rem" }}>
            <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.9rem", border: "1px solid #e4e4e7" }}>
              <div style={{ fontWeight: 600, fontSize: "0.8125rem", marginBottom: "0.65rem" }}>Members</div>
              <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                {["Sophia B.", "Alex J.", "Daniel T."].map((m) => (
                  <div key={m} style={{ fontSize: "0.72rem", padding: "0.3rem 0.55rem", borderRadius: 8, backgroundColor: "#f4f4f5" }}>
                    {m}
                  </div>
                ))}
              </div>
            </div>

            <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.9rem", border: "1px solid #e4e4e7" }}>
              <div style={{ fontSize: "0.75rem", color: "#71717a" }}>Data</div>
              <div style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0.2rem 0" }}>10.3h</div>
              <div style={{ display: "flex", gap: "0.25rem", height: 6 }}>
                <span style={{ flex: 5, backgroundColor: "#18181b", borderRadius: 4 }} />
                <span style={{ flex: 3, backgroundColor: "#c4b5fd", borderRadius: 4 }} />
                <span style={{ flex: 2, backgroundColor: "#e4e4e7", borderRadius: 4 }} />
              </div>
            </div>

            <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.9rem", border: "1px solid #e4e4e7" }}>
              <div style={{ fontSize: "0.75rem", color: "#71717a" }}>Impact</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "0.35rem", height: "3.2rem", marginTop: "0.5rem" }}>
                <span style={{ flex: 1, height: "45%", backgroundColor: "#f3e8ff", borderRadius: 4 }} />
                <span style={{ flex: 1, height: "85%", backgroundColor: "#a855f7", borderRadius: 4 }} />
                <span style={{ flex: 1, height: "60%", backgroundColor: "#e9d5ff", borderRadius: 4 }} />
              </div>
            </div>
          </div>

          {/* Bottom Row: Statistics + Session */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.85rem" }}>
            <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.95rem", border: "1px solid #e4e4e7" }}>
              <div style={{ fontWeight: 600, fontSize: "0.8125rem" }}>Statistics</div>
              <div style={{ fontSize: "1.65rem", fontWeight: 700, marginTop: "0.35rem" }}>
                48 <span style={{ color: "#a1a1aa", fontWeight: 400 }}>| 79</span>
              </div>
              <div style={{ fontSize: "0.72rem", color: "#71717a" }}>Projects completed / in progress</div>
            </div>

            <div style={{ backgroundColor: "#141416", color: "#ffffff", borderRadius: 14, padding: "0.95rem", display: "flex", flexDirection: "column", justifyContent: "center" }}>
              <div style={{ fontSize: "0.7rem", opacity: 0.7 }}>NEXT SESSION</div>
              <div style={{ fontWeight: 600, fontSize: "0.9rem", marginTop: "0.2rem" }}>Breakthrough Brainstorm</div>
              <div style={{ fontSize: "0.72rem", opacity: 0.75, marginTop: "0.15rem" }}>12:45 PM · Wed {selectedDay}</div>
            </div>
          </div>
        </div>

        {/* Right Column: Calendar + Notifications */}
        <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.95rem", border: "1px solid #e4e4e7" }}>
            <div style={{ fontWeight: 600, fontSize: "0.9375rem", marginBottom: "0.65rem" }}>May, 2023</div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: "0.25rem", textAlign: "center" }}>
              {WEEK_DAYS.map((d) => {
                const active = selectedDay === d.date;
                return (
                  <button
                    key={d.date}
                    type="button"
                    onClick={() => setSelectedDay(d.date)}
                    style={{
                      padding: "0.4rem 0.2rem",
                      borderRadius: 10,
                      border: "none",
                      cursor: "pointer",
                      backgroundColor: active ? "#18181b" : "transparent",
                      color: active ? "#ffffff" : "#18181b",
                    }}
                  >
                    <div style={{ fontSize: "0.65rem", opacity: 0.7 }}>{d.day}</div>
                    <div style={{ fontSize: "0.8125rem", fontWeight: 600 }}>{d.date}</div>
                  </button>
                );
              })}
            </div>
          </div>

          <div style={{ backgroundColor: "#ffffff", borderRadius: 14, padding: "0.95rem", border: "1px solid #e4e4e7", flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: "0.875rem", marginBottom: "0.5rem" }}>Notifications</div>
            <div style={{ display: "flex", gap: "0.65rem", fontSize: "0.75rem", marginBottom: "0.75rem" }}>
              {(["Overview", "Shared", "Comments"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setNotifTab(tab)}
                  style={{
                    border: "none",
                    background: "transparent",
                    padding: 0,
                    cursor: "pointer",
                    fontWeight: notifTab === tab ? 700 : 400,
                    color: notifTab === tab ? "#18181b" : "#71717a",
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem", fontSize: "0.75rem" }}>
              <div style={{ padding: "0.55rem", borderRadius: 8, backgroundColor: "#f4f4f5" }}>
                <strong>Jennifer Campbell</strong> invited you to a call ({notifTab})
              </div>
              <div style={{ padding: "0.55rem", borderRadius: 8, backgroundColor: "#f4f4f5" }}>
                <strong>Sarah Thompson</strong> left a comment on your video
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
