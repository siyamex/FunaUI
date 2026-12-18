import React from "react";
import { cn } from "@funaui/core";

export type BadgeVariant = "default" | "primary" | "success" | "warning" | "danger";
export type BadgeSize = "sm" | "md";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
}

export function Badge({
  variant = "default",
  size = "sm",
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={cn("fu-badge", `fu-badge--${variant}`, `fu-badge--${size}`, className)}
      {...props}
    >
      {children}
    </span>
  );
}
