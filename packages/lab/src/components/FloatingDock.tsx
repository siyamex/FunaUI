"use client";

import React, { useState } from "react";
import { cn, prefersReducedMotion } from "@funaui/core";

export interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
}

export interface FloatingDockProps extends React.HTMLAttributes<HTMLElement> {
  items: DockItem[];
}

/**
 * Apple-inspired Liquid Glass floating dock with proximity magnification
 * and full keyboard accessibility.
 */
export function FloatingDock({ items, className, style, ...props }: FloatingDockProps) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const reduced = prefersReducedMotion();

  return (
    <nav
      aria-label="Floating dock"
      className={cn("fu-glass", className)}
      style={{
        display: "inline-flex",
        alignItems: "flex-end",
        gap: "0.5rem",
        padding: "0.55rem 0.75rem",
        borderRadius: "var(--fu-radius-full)",
        ...style,
      }}
      onPointerLeave={() => setHoveredIndex(null)}
      {...props}
    >
      {items.map((item, idx) => {
        const dist = hoveredIndex === null ? 99 : Math.abs(hoveredIndex - idx);
        const scale = reduced ? 1 : dist === 0 ? 1.28 : dist === 1 ? 1.12 : 1;

        return (
          <button
            key={item.id}
            type="button"
            aria-label={item.label}
            title={item.label}
            onPointerEnter={() => setHoveredIndex(idx)}
            onClick={item.onClick}
            className="fu-focus-ring"
            style={{
              width: "2.5rem",
              height: "2.5rem",
              borderRadius: "var(--fu-radius-lg)",
              border: "1px solid var(--fu-glass-border)",
              background: "var(--fu-glass-bg)",
              color: "var(--fu-foreground)",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              transformOrigin: "bottom center",
              transform: `scale(${scale}) translateY(${scale > 1 ? -(scale - 1) * 14 : 0}px)`,
              transition: "transform 180ms cubic-bezier(0.22, 1, 0.36, 1)",
              position: "relative",
              zIndex: dist === 0 ? 2 : 1,
            }}
          >
            {item.icon}
          </button>
        );
      })}
    </nav>
  );
}
