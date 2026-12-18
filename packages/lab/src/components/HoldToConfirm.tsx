"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@funaui/core";

export interface HoldToConfirmProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  /** Hold duration in milliseconds (default: 1200) */
  durationMs?: number;
  onConfirm: () => void;
  confirmedLabel?: string;
}

export function HoldToConfirm({
  durationMs = 1200,
  onConfirm,
  confirmedLabel = "Confirmed",
  children = "Hold to confirm",
  className,
  style,
  disabled,
  ...props
}: HoldToConfirmProps) {
  const [progress, setProgress] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);

  const stopHold = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    setProgress(0);
  };

  const startHold = () => {
    if (disabled || confirmed) return;
    startRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startRef.current;
      const pct = Math.min(1, elapsed / durationMs);
      setProgress(pct);
      if (pct >= 1) {
        rafRef.current = null;
        setConfirmed(true);
        onConfirm();
        window.setTimeout(() => {
          setConfirmed(false);
          setProgress(0);
        }, 1600);
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <button
      type="button"
      disabled={disabled}
      onPointerDown={startHold}
      onPointerUp={stopHold}
      onPointerLeave={stopHold}
      onKeyDown={(e) => {
        if ((e.key === " " || e.key === "Enter") && !e.repeat) {
          e.preventDefault();
          startHold();
        }
      }}
      onKeyUp={(e) => {
        if (e.key === " " || e.key === "Enter") {
          stopHold();
        }
      }}
      className={cn("fu-btn fu-btn--outline fu-btn--md", className)}
      style={{
        position: "relative",
        overflow: "hidden",
        borderColor: confirmed ? "var(--fu-success)" : "var(--fu-danger)",
        color: confirmed ? "var(--fu-success)" : "var(--fu-danger)",
        ...style,
      }}
      {...props}
    >
      <span
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          width: `${(confirmed ? 1 : progress) * 100}%`,
          backgroundColor: confirmed ? "var(--fu-success-soft)" : "var(--fu-danger-soft)",
          transition: progress === 0 ? "width 180ms ease" : "none",
          pointerEvents: "none",
        }}
      />
      <span style={{ position: "relative", zIndex: 1 }}>
        {confirmed ? confirmedLabel : children}
      </span>
    </button>
  );
}
