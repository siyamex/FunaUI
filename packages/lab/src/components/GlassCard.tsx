"use client";

import React, { useRef, useState } from "react";
import { cn, prefersReducedMotion } from "@funaui/core";

export interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Enables subtle pointer-tracked specular light reflection */
  interactive?: boolean;
}

/**
 * Apple Liquid Glass surface with 1px specular rim gradient,
 * calibrated backdrop saturation blur, and optional pointer reflection.
 */
export function GlassCard({
  interactive = true,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState({ x: 50, y: 0, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (!interactive || prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setSpot({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    setSpot((s) => ({ ...s, active: false }));
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("fu-glass", className)}
      style={{
        borderRadius: "var(--fu-radius-xl)",
        padding: "1.5rem",
        ...style,
      }}
      {...props}
    >
      {interactive ? (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            opacity: spot.active ? 0.55 : 0,
            background: `radial-gradient(280px circle at ${spot.x}% ${spot.y}%, rgba(255, 255, 255, 0.34), transparent 70%)`,
            transition: "opacity 220ms ease",
          }}
        />
      ) : null}
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
