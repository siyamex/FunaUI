"use client";

import React, { useId, useState } from "react";
import { clamp, cn } from "@funaui/core";

/* Avatar & AvatarGroup */
export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  src?: string;
  alt?: string;
  fallback?: string;
  size?: "sm" | "md" | "lg";
}

const AVATAR_SIZES = { sm: 28, md: 36, lg: 48 } as const;

export function Avatar({
  src,
  alt = "",
  fallback,
  size = "md",
  className,
  style,
  ...props
}: AvatarProps) {
  const [imgError, setImgError] = useState(false);
  const px = AVATAR_SIZES[size];
  const initials =
    fallback ??
    (alt
      ? alt
          .split(" ")
          .filter(Boolean)
          .slice(0, 2)
          .map((w) => w[0]?.toUpperCase())
          .join("")
      : "?");

  return (
    <span
      className={cn("fu-avatar", className)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        width: px,
        height: px,
        borderRadius: "50%",
        overflow: "hidden",
        backgroundColor: "var(--fu-secondary)",
        color: "var(--fu-foreground)",
        border: "1px solid var(--fu-border-strong)",
        fontSize: Math.round(px * 0.36),
        fontWeight: 600,
        flexShrink: 0,
        ...style,
      }}
      {...props}
    >
      {src && !imgError ? (
        <img
          src={src}
          alt={alt}
          onError={() => setImgError(true)}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <span aria-hidden={alt ? true : undefined}>{initials}</span>
      )}
    </span>
  );
}

export function AvatarGroup({
  className,
  style,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("fu-avatar-group", className)}
      style={{ display: "inline-flex", alignItems: "center", ...style }}
      {...props}
    >
      {React.Children.map(children, (child, idx) => (
        <span style={{ marginLeft: idx === 0 ? 0 : "-0.5rem" }}>{child}</span>
      ))}
    </div>
  );
}

/* Progress */
export interface ProgressProps extends React.HTMLAttributes<HTMLDivElement> {
  value: number;
  max?: number;
  label?: string;
}

export function Progress({
  value,
  max = 100,
  label = "Progress",
  className,
  style,
  ...props
}: ProgressProps) {
  const pct = clamp((value / (max || 100)) * 100, 0, 100);
  return (
    <div
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={max}
      aria-valuenow={Math.round(value)}
      className={cn("fu-progress", className)}
      style={{
        width: "100%",
        height: "0.4rem",
        borderRadius: "var(--fu-radius-full)",
        backgroundColor: "var(--fu-secondary)",
        overflow: "hidden",
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          width: `${pct}%`,
          height: "100%",
          backgroundColor: "var(--fu-accent)",
          transition: "width var(--fu-duration-normal) var(--fu-ease-standard)",
        }}
      />
    </div>
  );
}

/* Kbd */
export function Kbd({
  className,
  style,
  ...props
}: React.HTMLAttributes<HTMLElement>) {
  return (
    <kbd
      className={cn("fu-kbd", className)}
      style={{
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "0.12rem 0.42rem",
        fontFamily: "var(--fu-font-mono)",
        fontSize: "0.72rem",
        fontWeight: 500,
        lineHeight: 1.3,
        color: "var(--fu-foreground)",
        backgroundColor: "var(--fu-surface-elevated)",
        border: "1px solid var(--fu-border-strong)",
        borderBottomWidth: "2px",
        borderRadius: "var(--fu-radius-xs)",
        ...style,
      }}
      {...props}
    />
  );
}

/* Accordion */
interface AccordionContextValue {
  openValue: string | null;
  toggleValue: (v: string) => void;
}
const AccordionContext = React.createContext<AccordionContextValue | null>(null);
const AccordionItemContext = React.createContext<{ value: string; panelId: string; triggerId: string } | null>(null);

export interface AccordionProps extends React.HTMLAttributes<HTMLDivElement> {
  defaultValue?: string;
}

export function Accordion({
  defaultValue = "",
  className,
  children,
  ...props
}: AccordionProps) {
  const [openValue, setOpenValue] = useState<string | null>(defaultValue || null);
  const toggleValue = (v: string) => setOpenValue((prev) => (prev === v ? null : v));

  return (
    <AccordionContext.Provider value={{ openValue, toggleValue }}>
      <div
        className={cn("fu-accordion", className)}
        style={{ borderTop: "1px solid var(--fu-border)" }}
        {...props}
      >
        {children}
      </div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement> & { value: string }) {
  const baseId = useId();
  return (
    <AccordionItemContext.Provider
      value={{ value, panelId: `${baseId}-panel`, triggerId: `${baseId}-trigger` }}
    >
      <div
        className={cn("fu-accordion-item", className)}
        style={{ borderBottom: "1px solid var(--fu-border)" }}
        {...props}
      >
        {children}
      </div>
    </AccordionItemContext.Provider>
  );
}

export function AccordionTrigger({
  className,
  children,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const acc = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);
  if (!acc || !item) throw new Error("AccordionTrigger must be inside AccordionItem");
  const expanded = acc.openValue === item.value;

  return (
    <button
      type="button"
      id={item.triggerId}
      aria-expanded={expanded}
      aria-controls={item.panelId}
      onClick={() => acc.toggleValue(item.value)}
      className={cn("fu-focus-ring", className)}
      style={{
        width: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.95rem 0",
        border: "none",
        background: "transparent",
        color: "var(--fu-foreground)",
        fontFamily: "var(--fu-font-sans)",
        fontSize: "0.9375rem",
        fontWeight: 500,
        cursor: "pointer",
        textAlign: "left",
      }}
      {...props}
    >
      <span>{children}</span>
      <span aria-hidden="true" style={{ fontSize: "0.85rem", color: "var(--fu-muted-foreground)" }}>
        {expanded ? "−" : "+"}
      </span>
    </button>
  );
}

export function AccordionContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  const acc = React.useContext(AccordionContext);
  const item = React.useContext(AccordionItemContext);
  if (!acc || !item) throw new Error("AccordionContent must be inside AccordionItem");
  if (acc.openValue !== item.value) return null;

  return (
    <div
      id={item.panelId}
      role="region"
      aria-labelledby={item.triggerId}
      className={cn("fu-accordion-content", className)}
      style={{
        paddingBottom: "1rem",
        fontSize: "0.875rem",
        lineHeight: 1.6,
        color: "var(--fu-muted-foreground)",
      }}
      {...props}
    >
      {children}
    </div>
  );
}

/* Breadcrumb */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export function Breadcrumb({
  items,
  className,
  ...props
}: React.HTMLAttributes<HTMLElement> & { items: BreadcrumbItem[] }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("fu-breadcrumb", className)} {...props}>
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "0.4rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          fontSize: "0.8125rem",
          color: "var(--fu-muted-foreground)",
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.label} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              {item.href && !isLast ? (
                <a href={item.href} style={{ color: "var(--fu-muted-foreground)" }}>
                  {item.label}
                </a>
              ) : (
                <span
                  aria-current={isLast ? "page" : undefined}
                  style={{ color: isLast ? "var(--fu-foreground)" : undefined, fontWeight: isLast ? 500 : 400 }}
                >
                  {item.label}
                </span>
              )}
              {!isLast ? <span aria-hidden="true">/</span> : null}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
