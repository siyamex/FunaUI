"use client";

import React, { useEffect, useState } from "react";
import { cn, prefersReducedMotion } from "@funaui/core";

export type MotionPresetName =
  | "smooth"
  | "snappy"
  | "bouncy"
  | "elastic"
  | "gentle"
  | "dramatic";

export interface MotionPreset {
  durationMs: number;
  easing: string;
}

export const MOTION_PRESETS: Record<MotionPresetName, MotionPreset> = {
  smooth: { durationMs: 260, easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" },
  snappy: { durationMs: 150, easing: "cubic-bezier(0.16, 1, 0.3, 1)" },
  bouncy: { durationMs: 380, easing: "cubic-bezier(0.34, 1.56, 0.64, 1)" },
  elastic: { durationMs: 480, easing: "cubic-bezier(0.22, 1.35, 0.36, 1)" },
  gentle: { durationMs: 400, easing: "cubic-bezier(0.25, 0.1, 0.25, 1)" },
  dramatic: { durationMs: 600, easing: "cubic-bezier(0.19, 1, 0.22, 1)" },
};

export interface MotionBaseProps extends React.HTMLAttributes<HTMLDivElement> {
  preset?: MotionPresetName;
  durationMs?: number;
  delayMs?: number;
  /** When false, renders immediately without animation */
  animate?: boolean;
}

function useMountedTransition(delayMs = 0, animate = true): boolean {
  const [visible, setVisible] = useState(() => !animate || prefersReducedMotion());

  useEffect(() => {
    if (!animate || prefersReducedMotion()) {
      setVisible(true);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(true);
    }, Math.max(0, delayMs));
    return () => window.clearTimeout(timer);
  }, [delayMs, animate]);

  return visible;
}

export function FadeIn({
  preset = "smooth",
  durationMs,
  delayMs = 0,
  animate = true,
  className,
  style,
  children,
  ...props
}: MotionBaseProps) {
  const visible = useMountedTransition(delayMs, animate);
  const config = MOTION_PRESETS[preset];
  const duration = durationMs ?? config.durationMs;

  return (
    <div
      className={cn("fu-motion-fade", className)}
      style={{
        opacity: visible ? 1 : 0,
        transition: prefersReducedMotion()
          ? "none"
          : `opacity ${duration}ms ${config.easing}`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export interface SlideInProps extends MotionBaseProps {
  direction?: "up" | "down" | "left" | "right";
  distance?: number;
}

export function SlideIn({
  direction = "up",
  distance = 16,
  preset = "smooth",
  durationMs,
  delayMs = 0,
  animate = true,
  className,
  style,
  children,
  ...props
}: SlideInProps) {
  const visible = useMountedTransition(delayMs, animate);
  const config = MOTION_PRESETS[preset];
  const duration = durationMs ?? config.durationMs;

  const hiddenTransform = (() => {
    switch (direction) {
      case "up":
        return `translate3d(0, ${distance}px, 0)`;
      case "down":
        return `translate3d(0, -${distance}px, 0)`;
      case "left":
        return `translate3d(${distance}px, 0, 0)`;
      case "right":
        return `translate3d(-${distance}px, 0, 0)`;
    }
  })();

  return (
    <div
      className={cn("fu-motion-slide", className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "translate3d(0, 0, 0)" : hiddenTransform,
        transition: prefersReducedMotion()
          ? "none"
          : `opacity ${duration}ms ${config.easing}, transform ${duration}ms ${config.easing}`,
        willChange: visible ? "auto" : "transform, opacity",
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export interface ScaleInProps extends MotionBaseProps {
  from?: number;
}

export function ScaleIn({
  from = 0.94,
  preset = "bouncy",
  durationMs,
  delayMs = 0,
  animate = true,
  className,
  style,
  children,
  ...props
}: ScaleInProps) {
  const visible = useMountedTransition(delayMs, animate);
  const config = MOTION_PRESETS[preset];
  const duration = durationMs ?? config.durationMs;

  return (
    <div
      className={cn("fu-motion-scale", className)}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? "scale(1)" : `scale(${from})`,
        transition: prefersReducedMotion()
          ? "none"
          : `opacity ${duration}ms ${config.easing}, transform ${duration}ms ${config.easing}`,
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}

export interface StaggerProps extends React.HTMLAttributes<HTMLDivElement> {
  staggerMs?: number;
  baseDelayMs?: number;
  preset?: MotionPresetName;
}

export function Stagger({
  staggerMs = 60,
  baseDelayMs = 0,
  preset = "smooth",
  children,
  ...props
}: StaggerProps) {
  const items = React.Children.toArray(children);

  return (
    <div {...props}>
      {items.map((child, index) => (
        <SlideIn
          key={index}
          preset={preset}
          delayMs={baseDelayMs + index * staggerMs}
          distance={12}
        >
          {child}
        </SlideIn>
      ))}
    </div>
  );
}
