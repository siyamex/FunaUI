"use client";

import React, { useRef, useState } from "react";
import { cn, prefersReducedMotion } from "@funaui/core";

export interface HolographicCardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Max tilt angle in degrees (default: 10) */
  maxTilt?: number;
}

export function HolographicCard({
  maxTilt = 10,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: HolographicCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(e);
    if (prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * maxTilt * 2,
      ry: (px - 0.5) * maxTilt * 2,
      gx: px * 100,
      gy: py * 100,
      active: true,
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLDivElement>) => {
    onPointerLeave?.(e);
    setTilt({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("fu-card", className)}
      style={{
        position: "relative",
        overflow: "hidden",
        transformStyle: "preserve-3d",
        transform: `perspective(900px) rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
        transition: tilt.active
          ? "transform 60ms linear"
          : "transform 420ms cubic-bezier(0.2, 0.8, 0.2, 1)",
        ...style,
      }}
      {...props}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          opacity: tilt.active ? 0.42 : 0,
          background: `radial-gradient(circle at ${tilt.gx}% ${tilt.gy}%, rgba(197, 164, 126, 0.32), rgba(242, 239, 233, 0.16) 42%, transparent 72%)`,
          transition: "opacity 240ms ease",
        }}
      />
      <div style={{ position: "relative", zIndex: 1 }}>{children}</div>
    </div>
  );
}
