"use client";

import React, { useRef, useState } from "react";
import { clamp, cn, prefersReducedMotion } from "@funaui/core";

export interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Pull strength in pixels (default: 12) */
  strength?: number;
}

export function MagneticButton({
  strength = 12,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerMove?.(e);
    if (prefersReducedMotion() || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({
      x: clamp(relX * strength * 2, -strength, strength),
      y: clamp(relY * strength * 2, -strength, strength),
    });
  };

  const handleLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    onPointerLeave?.(e);
    setOffset({ x: 0, y: 0 });
  };

  return (
    <button
      ref={ref}
      type="button"
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={cn("fu-btn fu-btn--primary fu-btn--md", className)}
      style={{
        transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)`,
        transition:
          offset.x === 0 && offset.y === 0
            ? "transform 320ms cubic-bezier(0.34, 1.56, 0.64, 1)"
            : "transform 80ms linear",
        ...style,
      }}
      {...props}
    >
      {children}
    </button>
  );
}
