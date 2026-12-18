"use client";

import React, { useRef, useState } from "react";
import { clamp, cn } from "@funaui/core";

export interface DetentKnobProps {
  value?: number;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  size?: number;
  label?: string;
  onValueChange?: (value: number) => void;
  className?: string;
}

export function DetentKnob({
  value,
  defaultValue = 50,
  min = 0,
  max = 100,
  step = 5,
  size = 76,
  label = "Rotary control",
  onValueChange,
  className,
}: DetentKnobProps) {
  const [internal, setInternal] = useState(defaultValue);
  const isControlled = value !== undefined;
  const current = isControlled ? value : internal;
  const dragStartRef = useRef<{ y: number; val: number } | null>(null);

  const updateValue = (next: number) => {
    const snapped = Math.round(clamp(next, min, max) / step) * step;
    const bounded = clamp(snapped, min, max);
    if (!isControlled) setInternal(bounded);
    onValueChange?.(bounded);
  };

  const ratio = (current - min) / (max - min || 1);
  const angle = -135 + ratio * 270;

  return (
    <div
      className={cn("fu-detent-knob", className)}
      style={{ display: "inline-flex", flexDirection: "column", alignItems: "center", gap: "0.5rem" }}
    >
      <div
        role="slider"
        tabIndex={0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={current}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragStartRef.current = { y: e.clientY, val: current };
        }}
        onPointerMove={(e) => {
          if (!dragStartRef.current) return;
          const deltaY = dragStartRef.current.y - e.clientY;
          const range = max - min;
          updateValue(dragStartRef.current.val + (deltaY / 140) * range);
        }}
        onPointerUp={() => {
          dragStartRef.current = null;
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowUp" || e.key === "ArrowRight") {
            e.preventDefault();
            updateValue(current + step);
          } else if (e.key === "ArrowDown" || e.key === "ArrowLeft") {
            e.preventDefault();
            updateValue(current - step);
          } else if (e.key === "Home") {
            e.preventDefault();
            updateValue(min);
          } else if (e.key === "End") {
            e.preventDefault();
            updateValue(max);
          }
        }}
        className="fu-focus-ring"
        style={{
          width: size,
          height: size,
          borderRadius: "50%",
          background: "radial-gradient(circle at 35% 30%, var(--fu-surface-elevated), var(--fu-secondary))",
          border: "1.5px solid var(--fu-border-strong)",
          boxShadow: "var(--fu-shadow-sm)",
          position: "relative",
          cursor: "ns-resize",
          userSelect: "none",
          transform: `rotate(${angle}deg)`,
          transition: dragStartRef.current ? "none" : "transform 120ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        }}
      >
        <span
          aria-hidden="true"
          style={{
            position: "absolute",
            top: "10%",
            left: "50%",
            width: "4px",
            height: "24%",
            marginLeft: "-2px",
            borderRadius: "2px",
            backgroundColor: "var(--fu-primary)",
          }}
        />
      </div>
      <span style={{ fontSize: "0.75rem", fontFamily: "var(--fu-font-mono)", color: "var(--fu-muted-foreground)" }}>
        {current}
      </span>
    </div>
  );
}
