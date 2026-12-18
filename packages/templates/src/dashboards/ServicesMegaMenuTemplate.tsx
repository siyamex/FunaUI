"use client";

import React, { useState } from "react";
import { Icon } from "@funaui/icons";

const SERVICES = [
  { title: "Web Design", desc: "Fast, responsive sites", icon: "layers" },
  { title: "App Development", desc: "iOS & Android apps", icon: "code" },
  { title: "UI/UX Design", desc: "Research-led interfaces", icon: "palette" },
  { title: "Branding", desc: "Logos & visual systems", icon: "sparkle" },
  { title: "E-commerce", desc: "Stores that convert", icon: "download" },
  { title: "SEO & Growth", desc: "Rank higher, grow faster", icon: "zap" },
  { title: "Cloud & DevOps", desc: "Scalable infrastructure", icon: "terminal" },
  { title: "AI Integration", desc: "Workflows & automation", icon: "sliders" },
  { title: "Motion Design", desc: "Refined micro-interactions", icon: "play" },
];

export interface MegaMenuProps {
  brandName?: string;
}

export function ServicesMegaMenuTemplate({
  brandName = "Our Services",
}: MegaMenuProps) {
  const [activeNav, setActiveNav] = useState("Services");
  const [selectedService, setSelectedService] = useState("Branding");

  return (
    <div
      style={{
        padding: "2rem",
        borderRadius: "var(--fu-radius-lg)",
        background: "linear-gradient(135deg, #d8cfc4 0%, #bfb3a4 45%, #8f7e6c 100%)",
        border: "1px solid var(--fu-border)",
      }}
    >
      <div
        style={{
          maxWidth: "56rem",
          margin: "0 auto",
          backgroundColor: "rgba(255, 253, 249, 0.78)",
          backdropFilter: "blur(18px)",
          border: "1px solid rgba(255, 255, 255, 0.55)",
          borderRadius: 18,
          padding: "1.1rem 1.35rem 1.5rem",
          color: "#1c1917",
          boxShadow: "0 20px 50px rgba(28, 25, 23, 0.16)",
        }}
      >
        {/* Top Frosted Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "0.75rem",
            flexWrap: "wrap",
            paddingBottom: "1rem",
            borderBottom: "1px solid rgba(28, 25, 23, 0.08)",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" }}>
            <div
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                backgroundColor: "#1c1917",
                color: "#fafaf9",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Icon name="sparkle" size={15} />
            </div>
            {["Home", "About", "Services", "Projects", "Contact"].map((item) => {
              const active = activeNav === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setActiveNav(item)}
                  style={{
                    padding: "0.42rem 0.85rem",
                    borderRadius: 10,
                    border: "none",
                    cursor: "pointer",
                    fontSize: "0.8125rem",
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? "#ffffff" : "transparent",
                    color: active ? "#1c1917" : "#44403c",
                    boxShadow: active ? "0 2px 8px rgba(0,0,0,0.06)" : "none",
                  }}
                >
                  {item}
                </button>
              );
            })}
          </div>
          <button
            type="button"
            style={{
              padding: "0.5rem 1rem",
              borderRadius: 10,
              border: "none",
              backgroundColor: "#1c1917",
              color: "#fafaf9",
              fontSize: "0.8125rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            Get Started →
          </button>
        </div>

        {/* Mega Menu Grid */}
        <div style={{ paddingTop: "1rem" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.6875rem", letterSpacing: "0.1em", textTransform: "uppercase", color: "#78716c", marginBottom: "0.85rem" }}>
            <span>{brandName} · {activeNav}</span>
            <span>Selected: {selectedService}</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(210px, 1fr))", gap: "0.65rem" }}>
            {SERVICES.map((svc) => {
              const selected = selectedService === svc.title;
              return (
                <button
                  key={svc.title}
                  type="button"
                  onClick={() => setSelectedService(svc.title)}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "0.75rem",
                    padding: "0.65rem 0.75rem",
                    borderRadius: 12,
                    border: "1px solid",
                    borderColor: selected ? "rgba(28, 25, 23, 0.22)" : "transparent",
                    backgroundColor: selected ? "rgba(255, 255, 255, 0.65)" : "transparent",
                    textAlign: "left",
                    cursor: "pointer",
                  }}
                >
                  <div
                    style={{
                      width: 34,
                      height: 34,
                      borderRadius: 9,
                      backgroundColor: selected ? "#d97706" : "rgba(255, 255, 255, 0.7)",
                      color: selected ? "#ffffff" : "#44403c",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <Icon name={svc.icon} size={16} />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: "0.8125rem", color: "#1c1917" }}>{svc.title}</div>
                    <div style={{ fontSize: "0.72rem", color: "#78716c" }}>{svc.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
