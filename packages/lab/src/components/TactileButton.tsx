"use client";

import React, { useState } from "react";
import { cn } from "@funaui/core";

export interface TactileButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Opt-in Web Audio mechanical click sound */
  sound?: boolean;
  depth?: number;
}

function playMechanicalClick() {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return;
  try {
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(220, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(90, ctx.currentTime + 0.045);
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.045);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.05);
  } catch {
    // Ignore audio context restrictions
  }
}

export function TactileButton({
  sound = false,
  depth = 5,
  className,
  style,
  children,
  onPointerDown,
  onPointerUp,
  onPointerLeave,
  ...props
}: TactileButtonProps) {
  const [pressed, setPressed] = useState(false);

  return (
    <button
      type="button"
      onPointerDown={(e) => {
        setPressed(true);
        if (sound) playMechanicalClick();
        onPointerDown?.(e);
      }}
      onPointerUp={(e) => {
        setPressed(false);
        onPointerUp?.(e);
      }}
      onPointerLeave={(e) => {
        setPressed(false);
        onPointerLeave?.(e);
      }}
      className={cn("fu-focus-ring", className)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "0.5rem",
        height: "2.75rem",
        padding: "0 1.25rem",
        fontFamily: "var(--fu-font-sans)",
        fontWeight: 600,
        fontSize: "0.875rem",
        color: "var(--fu-primary-foreground)",
        backgroundColor: "var(--fu-primary)",
        border: "1px solid rgba(0, 0, 0, 0.15)",
        borderRadius: "var(--fu-radius)",
        cursor: "pointer",
        userSelect: "none",
        transform: pressed ? `translateY(${depth - 1}px)` : "translateY(0)",
        boxShadow: pressed
          ? `0 1px 0 var(--fu-primary-active)`
          : `0 ${depth}px 0 var(--fu-primary-active), 0 ${depth + 4}px 14px rgba(20, 19, 18, 0.18)`,
        transition: "transform 70ms ease, box-shadow 70ms ease",
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
