"use client";

import React, { useState } from "react";
import { clamp, cn, prefersReducedMotion } from "@funaui/core";

/* 1. Glowing Frosted Liquid-Glass Bubble + Detached Pill CTA */
export type LiquidGlassGlow = "ember" | "emerald" | "sapphire" | "lavender";

const GLOW_PALETTES: Record<LiquidGlassGlow, { bloom: string; rim: string }> = {
  ember: {
    bloom: "rgba(255, 77, 0, 0.55)",
    rim: "rgba(255, 140, 60, 0.5)",
  },
  emerald: {
    bloom: "rgba(16, 185, 129, 0.52)",
    rim: "rgba(52, 211, 153, 0.48)",
  },
  sapphire: {
    bloom: "rgba(37, 99, 235, 0.58)",
    rim: "rgba(56, 189, 248, 0.5)",
  },
  lavender: {
    bloom: "rgba(167, 139, 250, 0.48)",
    rim: "rgba(196, 181, 253, 0.45)",
  },
};

export interface LiquidGlassBubbleProps extends React.HTMLAttributes<HTMLDivElement> {
  glow?: LiquidGlassGlow;
  ctaLabel?: string;
  onCtaClick?: () => void;
}

export function LiquidGlassBubble({
  glow = "ember",
  ctaLabel = "Explore",
  onCtaClick,
  children,
  className,
  style,
  ...props
}: LiquidGlassBubbleProps) {
  const palette = GLOW_PALETTES[glow];

  return (
    <div
      className={cn("fu-liquid-bubble-wrap", className)}
      style={{
        position: "relative",
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.9rem",
        padding: "1.25rem",
        ...style,
      }}
      {...props}
    >
      {/* Subsurface Volumetric Glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "2.1rem",
          width: "65%",
          height: "3.2rem",
          background: palette.bloom,
          filter: "blur(26px)",
          borderRadius: "9999px",
          pointerEvents: "none",
        }}
      />

      {/* Frosted Speech-Bubble Body */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          minWidth: "15rem",
          padding: "1.15rem 1.35rem",
          borderRadius: "20px",
          background: "rgba(18, 16, 18, 0.58)",
          backdropFilter: "blur(24px) saturate(165%)",
          WebkitBackdropFilter: "blur(24px) saturate(165%)",
          border: `1px solid ${palette.rim}`,
          boxShadow:
            "inset 0 1.5px 1px rgba(255, 255, 255, 0.65), inset 0 -1px 2px rgba(255, 255, 255, 0.14), 0 18px 40px rgba(0, 0, 0, 0.45)",
          color: "#ffffff",
        }}
      >
        {children}
        {/* Bottom Pointer Tip */}
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "50%",
            bottom: "-7px",
            width: "12px",
            height: "12px",
            transform: "translateX(-50%) rotate(45deg)",
            background: "rgba(18, 16, 18, 0.72)",
            borderRight: `1px solid ${palette.rim}`,
            borderBottom: `1px solid ${palette.rim}`,
          }}
        />
      </div>

      {/* Detached Pill CTA */}
      <button
        type="button"
        onClick={onCtaClick}
        className="fu-focus-ring"
        style={{
          position: "relative",
          zIndex: 1,
          height: "2.15rem",
          padding: "0 1.25rem",
          borderRadius: "9999px",
          background: "rgba(255, 255, 255, 0.12)",
          backdropFilter: "blur(16px)",
          WebkitBackdropFilter: "blur(16px)",
          border: `1px solid ${palette.rim}`,
          boxShadow: "inset 0 1px 0 rgba(255, 255, 255, 0.5), 0 8px 20px rgba(0, 0, 0, 0.35)",
          color: "#ffffff",
          fontSize: "0.78rem",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {ctaLabel}
      </button>
    </div>
  );
}

/* 2. Metallic VIP Tier Card */
export type MetallicFinish = "gold" | "silver" | "obsidian" | "crimson";

const METALLIC_FINISHES: Record<
  MetallicFinish,
  { bg: string; border: string; text: string; strip: string }
> = {
  gold: {
    bg: "linear-gradient(135deg, #e7c578 0%, #b48532 48%, #593e12 100%)",
    border: "rgba(255, 243, 176, 0.55)",
    text: "#1a1409",
    strip: "#f59e0b",
  },
  silver: {
    bg: "linear-gradient(135deg, #e5e7eb 0%, #9ca3af 52%, #4b5563 100%)",
    border: "rgba(255, 255, 255, 0.6)",
    text: "#111827",
    strip: "#10b981",
  },
  obsidian: {
    bg: "linear-gradient(135deg, #3f3f46 0%, #18181b 55%, #09090b 100%)",
    border: "rgba(255, 255, 255, 0.22)",
    text: "#fafafa",
    strip: "#a855f7",
  },
  crimson: {
    bg: "linear-gradient(135deg, #dc2626 0%, #7f1d1d 55%, #450a0a 100%)",
    border: "rgba(254, 202, 202, 0.35)",
    text: "#fef2f2",
    strip: "#fb923c",
  },
};

export interface MetallicVipCardProps extends React.HTMLAttributes<HTMLDivElement> {
  finish?: MetallicFinish;
  tier?: string;
  holder?: string;
  cardNumber?: string;
}

export function MetallicVipCard({
  finish = "gold",
  tier = "ATELIER VIP",
  holder = "S. ALVAREZ",
  cardNumber = "4092 · ···· · ···· 8814",
  className,
  style,
  ...props
}: MetallicVipCardProps) {
  const f = METALLIC_FINISHES[finish];
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  return (
    <div
      onPointerMove={(e) => {
        if (prefersReducedMotion()) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        setTilt({ rx: -py * 14, ry: px * 14 });
      }}
      onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
      className={cn("fu-metallic-card", className)}
      style={{
        position: "relative",
        width: "16.5rem",
        height: "10.25rem",
        borderRadius: "16px",
        padding: "1.1rem 1.2rem",
        background: f.bg,
        border: `1px solid ${f.border}`,
        color: f.text,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        overflow: "hidden",
        boxShadow:
          "inset 0 1px 0 rgba(255, 255, 255, 0.45), inset 0 -2px 4px rgba(0, 0, 0, 0.35), 0 18px 36px rgba(0, 0, 0, 0.35)",
        transform: `perspective(700px) rotateX(${tilt.rx.toFixed(1)}deg) rotateY(${tilt.ry.toFixed(1)}deg)`,
        transition: "transform 160ms ease-out",
        ...style,
      }}
      {...props}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: "0.6875rem", fontWeight: 700, letterSpacing: "0.1em" }}>{tier}</span>
        <span
          aria-hidden="true"
          style={{
            width: "1.75rem",
            height: "1.2rem",
            borderRadius: "4px",
            background: "rgba(0, 0, 0, 0.25)",
            border: "1px solid rgba(255, 255, 255, 0.3)",
          }}
        />
      </div>
      <div style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.85rem", letterSpacing: "0.08em" }}>
        {cardNumber}
      </div>
      <div style={{ fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.06em" }}>{holder}</div>
      {/* Bottom Neon Edge Strip */}
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "1.2rem",
          right: "1.2rem",
          bottom: 0,
          height: "3px",
          borderRadius: "3px 3px 0 0",
          backgroundColor: f.strip,
          boxShadow: `0 0 12px ${f.strip}`,
        }}
      />
    </div>
  );
}

/* 3. Luxury Gold-Highlighted Leaderboard */
export interface LeaderboardEntry {
  rank: number;
  name: string;
  score: string;
}

const DEFAULT_LEADERS: LeaderboardEntry[] = [
  { rank: 1, name: "Luca", score: "+1,000 EZ" },
  { rank: 2, name: "Sam", score: "+840 EZ" },
  { rank: 3, name: "Oliver", score: "+710 EZ" },
  { rank: 4, name: "Isabelle", score: "+620 EZ" },
];

export function LuxuryLeaderboard({
  entries = DEFAULT_LEADERS,
  className,
}: {
  entries?: LeaderboardEntry[];
  className?: string;
}) {
  const [activeRank, setActiveRank] = useState(1);

  return (
    <div
      className={cn("fu-leaderboard", className)}
      style={{ display: "flex", flexDirection: "column", gap: "0.45rem", width: "100%", maxWidth: "18rem" }}
    >
      {entries.map((entry) => {
        const isFirst = entry.rank === activeRank;
        return (
          <button
            key={entry.rank}
            type="button"
            onClick={() => setActiveRank(entry.rank)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "0.55rem 0.85rem",
              borderRadius: "9999px",
              border: "1px solid",
              borderColor: isFirst ? "rgba(255, 226, 122, 0.7)" : "rgba(255, 255, 255, 0.1)",
              background: isFirst
                ? "linear-gradient(90deg, #ffe27a 0%, #e59a1a 100%)"
                : "rgba(35, 36, 40, 0.85)",
              color: isFirst ? "#1a1306" : "#f4f4f5",
              boxShadow: isFirst ? "0 8px 24px rgba(229, 154, 26, 0.35)" : "none",
              fontSize: "0.78rem",
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <span>
              {entry.rank} · {entry.name}
            </span>
            <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.72rem" }}>
              {entry.score}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/* 4. Glowing Range Slider (Recessed Pill Track) */
export interface GlowingSliderProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  label?: string;
  onValueChange?: (value: number) => void;
}

export function GlowingSlider({
  value,
  defaultValue = 68,
  min = 0,
  max = 100,
  label = "Intensity",
  onValueChange,
}: GlowingSliderProps) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const pct = clamp(((current - min) / (max - min || 1)) * 100, 0, 100);

  const update = (next: number) => {
    const clamped = Math.round(clamp(next, min, max));
    if (!isControlled) setInternal(clamped);
    onValueChange?.(clamped);
  };

  return (
    <div style={{ width: "100%", maxWidth: "16rem", display: "flex", flexDirection: "column", gap: "0.45rem" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.75rem" }}>
        <span>{label}</span>
        <span style={{ fontFamily: "var(--fu-font-mono)" }}>{current}%</span>
      </div>
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = (e.clientX - rect.left) / rect.width;
          update(min + ratio * (max - min));
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight" || e.key === "ArrowUp") {
            e.preventDefault();
            update(current + 5);
          } else if (e.key === "ArrowLeft" || e.key === "ArrowDown") {
            e.preventDefault();
            update(current - 5);
          }
        }}
        className="fu-focus-ring"
        style={{
          position: "relative",
          height: "0.75rem",
          borderRadius: "9999px",
          backgroundColor: "#0d1025",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          padding: "2px",
          cursor: "pointer",
        }}
      >
        <div
          style={{
            width: `${pct}%`,
            height: "100%",
            borderRadius: "9999px",
            background: "linear-gradient(90deg, #00d9f5 0%, #00f5a0 100%)",
            boxShadow: "0 0 12px rgba(0, 245, 160, 0.55)",
          }}
        />
      </div>
    </div>
  );
}

/* 5. Glassmorphism Pricing Comparison Grid */
export function GlassPricingGrid() {
  const [annual, setAnnual] = useState(true);
  const tiers = [
    { name: "Basic", monthly: 19, annual: 15, accent: "#38bdf8", featured: false, features: ["Core primitives", "MIT license", "CSS tokens"] },
    { name: "Atelier", monthly: 29, annual: 24, accent: "#b49a70", featured: true, features: ["Everything in Basic", "Apple Liquid Glass", "6 App Templates"] },
    { name: "Enterprise", monthly: 49, annual: 39, accent: "#10b981", featured: false, features: ["Priority support", "Custom themes", "Design audit"] },
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem", width: "100%" }}>
      <div style={{ display: "flex", justifyContent: "center", gap: "0.5rem", alignItems: "center", fontSize: "0.78rem" }}>
        <span>Monthly</span>
        <button
          type="button"
          role="switch"
          aria-checked={annual}
          aria-label="Toggle annual billing"
          onClick={() => setAnnual((a) => !a)}
          className="fu-switch"
        >
          <span className="fu-switch__thumb" />
        </button>
        <span>Annual (-20%)</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "0.85rem", alignItems: "stretch" }}>
        {tiers.map((tier) => (
          <div
            key={tier.name}
            style={{
              borderRadius: "16px",
              padding: "1.1rem",
              background: tier.featured ? "rgba(255, 255, 255, 0.1)" : "rgba(255, 255, 255, 0.04)",
              border: `1px solid ${tier.featured ? tier.accent : "rgba(255, 255, 255, 0.14)"}`,
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              gap: "0.85rem",
            }}
          >
            <div>
              <div style={{ fontSize: "0.75rem", fontWeight: 700, color: tier.accent }}>{tier.name}</div>
              <div style={{ fontSize: "1.65rem", fontWeight: 800, margin: "0.35rem 0" }}>
                ${annual ? tier.annual : tier.monthly}
                <span style={{ fontSize: "0.72rem", fontWeight: 400, opacity: 0.7 }}>/mo</span>
              </div>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.35rem", fontSize: "0.75rem", opacity: 0.85 }}>
                {tier.features.map((f) => (
                  <li key={f}>✓ {f}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              style={{
                height: "2.1rem",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: tier.featured ? tier.accent : "rgba(255, 255, 255, 0.14)",
                color: tier.featured ? "#111110" : "#ffffff",
                fontWeight: 600,
                fontSize: "0.75rem",
                cursor: "pointer",
              }}
            >
              Select {tier.name}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* 6. Gold-Ringed Circular Process Stepper */
export function GoldStepper({
  steps = ["Design", "Build", "Ship"],
}: {
  steps?: string[];
}) {
  const [active, setActive] = useState(0);

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "1rem", flexWrap: "wrap", justifyContent: "center" }}>
      {steps.map((label, idx) => {
        const isCurrent = idx === active;
        return (
          <button
            key={label}
            type="button"
            aria-current={isCurrent ? "step" : undefined}
            onClick={() => setActive(idx)}
            style={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: "0.4rem",
              border: "none",
              background: "transparent",
              cursor: "pointer",
              color: "inherit",
            }}
          >
            <span
              style={{
                width: "3.25rem",
                height: "3.25rem",
                borderRadius: "50%",
                backgroundColor: "#0f172a",
                color: isCurrent ? "#ffe27a" : "#cbd5e1",
                border: `1.5px solid ${isCurrent ? "#d49b35" : "rgba(212, 155, 53, 0.35)"}`,
                boxShadow: isCurrent ? "0 0 20px rgba(212, 155, 53, 0.4)" : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--fu-font-serif)",
                fontSize: "1.15rem",
              }}
            >
              0{idx + 1}
            </span>
            <span style={{ fontSize: "0.75rem", fontWeight: isCurrent ? 600 : 400 }}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
