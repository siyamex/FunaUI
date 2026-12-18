"use client";

import React, { useState } from "react";
import { cn } from "@funaui/core";

/* 1. Tactile Pill Switch (Deep Inset Track + Glowing Gradient Thumb) */
export interface TactilePillSwitchProps {
  checked?: boolean;
  defaultChecked?: boolean;
  label?: string;
  onCheckedChange?: (checked: boolean) => void;
}

export function TactilePillSwitch({
  checked,
  defaultChecked = true,
  label = "Ambient mode",
  onCheckedChange,
}: TactilePillSwitchProps) {
  const [internal, setInternal] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const current = isControlled ? checked : internal;

  const toggle = () => {
    const next = !current;
    if (!isControlled) setInternal(next);
    onCheckedChange?.(next);
  };

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.65rem" }}>
      <button
        type="button"
        role="switch"
        aria-checked={current}
        aria-label={label}
        onClick={toggle}
        className="fu-focus-ring"
        style={{
          width: "3.25rem",
          height: "1.75rem",
          padding: "3px",
          borderRadius: "9999px",
          backgroundColor: "#0d1025",
          border: "1px solid rgba(255, 255, 255, 0.14)",
          boxShadow: "inset 0 2px 6px rgba(0, 0, 0, 0.75)",
          display: "inline-flex",
          alignItems: "center",
          cursor: "pointer",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            width: "1.3rem",
            height: "1.3rem",
            borderRadius: "50%",
            background: current
              ? "linear-gradient(135deg, #00f5a0 0%, #00d9f5 100%)"
              : "#3f3f46",
            boxShadow: current ? "0 0 12px rgba(0, 245, 160, 0.65)" : "none",
            transform: current ? "translateX(1.45rem)" : "translateX(0)",
            transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      </button>
      {label ? <span style={{ fontSize: "0.8125rem" }}>{label}</span> : null}
    </div>
  );
}

/* 2. Radial Gauge Ring */
export function RadialGaugeRing({
  value = 78,
  label = "Efficiency",
  size = 96,
}: {
  value?: number;
  label?: string;
  size?: number;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const r = 38;
  const c = 2 * Math.PI * r;
  const offset = c - (clamped / 100) * c;

  return (
    <div style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "0.35rem" }}>
      <svg width={size} height={size} viewBox="0 0 96 96" aria-label={`${label}: ${clamped}%`}>
        <defs>
          <linearGradient id="fu-gauge-grad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00d9f5" />
            <stop offset="100%" stopColor="#00f5a0" />
          </linearGradient>
        </defs>
        <circle cx="48" cy="48" r={r} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
        <circle
          cx="48"
          cy="48"
          r={r}
          fill="none"
          stroke="url(#fu-gauge-grad)"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={offset}
          transform="rotate(-90 48 48)"
        />
        <text x="48" y="52" textAnchor="middle" fontSize="16" fontWeight="700" fill="currentColor">
          {clamped}%
        </text>
      </svg>
      <span style={{ fontSize: "0.72rem", opacity: 0.75 }}>{label}</span>
    </div>
  );
}

/* 3. Fintech Wallet Transfer Card */
export function FintechWalletCard({ className }: { className?: string }) {
  const [tab, setTab] = useState<"Income" | "Expense" | "Saving">("Income");
  const [currency, setCurrency] = useState("USD");
  const [amount, setAmount] = useState("400");

  return (
    <div
      className={cn("fu-fintech-wallet", className)}
      style={{
        width: "100%",
        maxWidth: "22rem",
        borderRadius: "18px",
        padding: "1.15rem",
        background: "linear-gradient(155deg, #181a33 0%, #0f1123 100%)",
        border: "1px solid rgba(255, 255, 255, 0.12)",
        color: "#f8fafc",
        display: "flex",
        flexDirection: "column",
        gap: "0.9rem",
        boxShadow: "0 20px 44px rgba(5, 8, 25, 0.55)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ fontSize: "0.6875rem", color: "#94a3b8" }}>Available Balance</div>
          <div style={{ fontSize: "1.45rem", fontWeight: 700, fontVariantNumeric: "tabular-nums" }}>
            $365.78
          </div>
        </div>
        <span
          style={{
            padding: "0.25rem 0.6rem",
            borderRadius: "9999px",
            fontSize: "0.7rem",
            fontWeight: 600,
            background: "linear-gradient(90deg, #2f55ff, #00b4ff)",
          }}
        >
          + Top up
        </span>
      </div>

      <div style={{ display: "flex", gap: "0.3rem", backgroundColor: "rgba(255,255,255,0.06)", padding: "3px", borderRadius: "9999px" }}>
        {(["Income", "Expense", "Saving"] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            style={{
              flex: 1,
              padding: "0.3rem 0",
              borderRadius: "9999px",
              border: "none",
              cursor: "pointer",
              fontSize: "0.72rem",
              fontWeight: 600,
              backgroundColor: tab === t ? "#ffffff" : "transparent",
              color: tab === t ? "#0f1123" : "#cbd5e1",
            }}
          >
            {t}
          </button>
        ))}
      </div>

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          type="number"
          aria-label="Amount to pay"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          style={{
            flex: 1,
            height: "2.15rem",
            padding: "0 0.7rem",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.14)",
            backgroundColor: "rgba(0,0,0,0.28)",
            color: "#ffffff",
            fontSize: "0.8125rem",
          }}
        />
        <select
          aria-label="Currency"
          value={currency}
          onChange={(e) => setCurrency(e.target.value)}
          style={{
            height: "2.15rem",
            padding: "0 0.5rem",
            borderRadius: "10px",
            border: "1px solid rgba(255,255,255,0.14)",
            backgroundColor: "rgba(0,0,0,0.28)",
            color: "#ffffff",
            fontSize: "0.78rem",
          }}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
        </select>
      </div>
    </div>
  );
}

/* 4. Split-Screen Frosted Glass Auth */
export function SplitGlassAuth({
  onSubmit,
}: {
  onSubmit?: (email: string) => void;
}) {
  const [email, setEmail] = useState("atelier@funaui.dev");
  const [submitted, setSubmitted] = useState(false);

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        width: "100%",
        maxWidth: "36rem",
        borderRadius: "18px",
        overflow: "hidden",
        background: "linear-gradient(135deg, #241710 0%, #3a2214 50%, #1a0f0a 100%)",
        border: "1px solid rgba(230, 184, 125, 0.25)",
        color: "#f8f4ed",
      }}
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          setSubmitted(true);
          onSubmit?.(email);
        }}
        style={{
          padding: "1.35rem",
          backgroundColor: "rgba(18, 12, 9, 0.65)",
          backdropFilter: "blur(18px)",
          display: "flex",
          flexDirection: "column",
          gap: "0.75rem",
        }}
      >
        <div style={{ fontWeight: 600, fontSize: "1rem" }}>Welcome back</div>
        <input
          type="email"
          aria-label="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          style={{
            height: "2.1rem",
            padding: "0 0.7rem",
            borderRadius: "8px",
            border: "1px solid rgba(255,255,255,0.14)",
            backgroundColor: "rgba(0,0,0,0.35)",
            color: "#ffffff",
            fontSize: "0.78rem",
          }}
        />
        <button
          type="submit"
          style={{
            height: "2.15rem",
            borderRadius: "9999px",
            border: "none",
            backgroundColor: "#e6b87d",
            color: "#1a0f0a",
            fontWeight: 700,
            fontSize: "0.78rem",
            cursor: "pointer",
          }}
        >
          {submitted ? "Signed in ✓" : "Sign in"}
        </button>
      </form>

      <div
        style={{
          padding: "1.35rem",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "linear-gradient(180deg, rgba(255,255,255,0.06), rgba(255,255,255,0.01))",
        }}
      >
        <div style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.45rem", fontStyle: "italic" }}>
          Settle in.
        </div>
        <div style={{ fontSize: "0.72rem", opacity: 0.75 }}>Atelier Workspace</div>
      </div>
    </div>
  );
}
