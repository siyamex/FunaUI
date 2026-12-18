import React from "react";
import { cn } from "@funaui/core";

export interface SpinnerProps extends React.HTMLAttributes<HTMLSpanElement> {
  size?: number | string;
  label?: string;
}

export function Spinner({
  size = 20,
  label = "Loading",
  className,
  style,
  ...props
}: SpinnerProps) {
  return (
    <span
      role="status"
      aria-label={label}
      className={cn("fu-spinner", className)}
      style={{ width: size, height: size, ...style }}
      {...props}
    />
  );
}

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  width?: number | string;
  height?: number | string;
}

export function Skeleton({
  width = "100%",
  height = "1rem",
  className,
  style,
  ...props
}: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={cn("fu-skeleton", className)}
      style={{ width, height, ...style }}
      {...props}
    />
  );
}

export interface DividerProps extends React.HTMLAttributes<HTMLHRElement> {
  orientation?: "horizontal" | "vertical";
}

export function Divider({
  orientation = "horizontal",
  className,
  ...props
}: DividerProps) {
  return (
    <hr
      aria-orientation={orientation}
      className={cn("fu-divider", `fu-divider--${orientation}`, className)}
      {...props}
    />
  );
}

export interface StackProps extends React.HTMLAttributes<HTMLDivElement> {
  direction?: "row" | "column";
  gap?: number | string;
  align?: React.CSSProperties["alignItems"];
  justify?: React.CSSProperties["justifyContent"];
  wrap?: boolean;
}

export function Stack({
  direction = "column",
  gap = "0.75rem",
  align,
  justify,
  wrap = false,
  style,
  className,
  ...props
}: StackProps) {
  return (
    <div
      className={cn("fu-stack", className)}
      style={{
        display: "flex",
        flexDirection: direction,
        gap,
        alignItems: align,
        justifyContent: justify,
        flexWrap: wrap ? "wrap" : undefined,
        ...style,
      }}
      {...props}
    />
  );
}

export interface ContainerProps extends React.HTMLAttributes<HTMLDivElement> {
  maxWidth?: number | string;
}

export function Container({
  maxWidth = "76rem",
  style,
  className,
  ...props
}: ContainerProps) {
  return (
    <div
      className={cn("fu-container", className)}
      style={{ maxWidth, ...style }}
      {...props}
    />
  );
}
