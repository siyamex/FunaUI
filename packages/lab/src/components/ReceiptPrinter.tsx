"use client";

import React, { useEffect, useState } from "react";
import { cn } from "@funaui/core";

export interface ReceiptLineItem {
  label: string;
  amount: string;
}

export interface ReceiptPrinterProps extends React.HTMLAttributes<HTMLDivElement> {
  merchant?: string;
  items?: ReceiptLineItem[];
  total?: string;
}

const DEFAULT_ITEMS: ReceiptLineItem[] = [
  { label: "@funaui/core", amount: "0.00" },
  { label: "@funaui/react", amount: "0.00" },
  { label: "@funaui/lab", amount: "0.00" },
  { label: "MIT License", amount: "FREE" },
];

export function ReceiptPrinter({
  merchant = "FUNAUI LABS",
  items = DEFAULT_ITEMS,
  total = "$0.00",
  className,
  ...props
}: ReceiptPrinterProps) {
  const [printedCount, setPrintedCount] = useState(items.length);
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    if (!printing) return;
    if (printedCount >= items.length) {
      setPrinting(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setPrintedCount((c) => c + 1);
    }, 240);
    return () => window.clearTimeout(timer);
  }, [printing, printedCount, items.length]);

  const handlePrint = () => {
    setPrintedCount(0);
    setPrinting(true);
  };

  return (
    <div
      className={cn("fu-receipt-printer", className)}
      style={{
        display: "inline-flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "0.75rem",
        width: "100%",
        maxWidth: "18rem",
      }}
      {...props}
    >
      <div
        style={{
          width: "100%",
          padding: "0.5rem 0.75rem",
          borderRadius: "var(--fu-radius)",
          backgroundColor: "var(--fu-secondary)",
          border: "1px solid var(--fu-border-strong)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span style={{ fontSize: "0.75rem", fontFamily: "var(--fu-font-mono)", fontWeight: 600 }}>
          THERMAL-01
        </span>
        <button
          type="button"
          onClick={handlePrint}
          disabled={printing}
          className="fu-btn fu-btn--primary fu-btn--sm"
        >
          {printing ? "Printing..." : "Print Receipt"}
        </button>
      </div>

      <div
        aria-live="polite"
        style={{
          width: "92%",
          backgroundColor: "#fffef8",
          color: "#18181b",
          fontFamily: "var(--fu-font-mono)",
          fontSize: "0.75rem",
          padding: "1rem 0.875rem",
          border: "1px solid #e4e4d8",
          borderRadius: "0 0 4px 4px",
          boxShadow: "var(--fu-shadow-md)",
        }}
      >
        <div style={{ textAlign: "center", fontWeight: 700, letterSpacing: "0.08em", marginBottom: "0.65rem" }}>
          {merchant}
        </div>
        <div style={{ borderTop: "1px dashed #a1a1aa", margin: "0.4rem 0" }} />
        <div style={{ display: "flex", flexDirection: "column", gap: "0.3rem", minHeight: `${items.length * 1.35}rem` }}>
          {items.slice(0, printedCount).map((item, idx) => (
            <div key={idx} style={{ display: "flex", justifyContent: "space-between" }}>
              <span>{item.label}</span>
              <span>{item.amount}</span>
            </div>
          ))}
        </div>
        <div style={{ borderTop: "1px dashed #a1a1aa", margin: "0.5rem 0" }} />
        <div style={{ display: "flex", justifyContent: "space-between", fontWeight: 700 }}>
          <span>TOTAL</span>
          <span>{total}</span>
        </div>
      </div>
    </div>
  );
}
