import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface BreadcrumbItem {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
}

export interface EditorialBreadcrumbProps {
  items: BreadcrumbItem[];
  onNavigate?: (id: string) => void;
  separator?: React.ReactNode;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function EditorialBreadcrumb({
  items = [
    { id: "maison", label: "Maison" },
    { id: "archive", label: "Archive" },
    { id: "lookbook", label: "Autumn Lookbook" },
  ],
  onNavigate,
  separator = "/",
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Breadcrumb",
  className = "",
}: EditorialBreadcrumbProps) {
  return (
    <nav
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`fu-nav-root ${className}`.trim()}
      data-variant={variant}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "0.45rem 0.85rem",
        borderRadius: "var(--fu-radius-full)",
      }}
    >
      <ol
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.4rem",
          listStyle: "none",
          margin: 0,
          padding: 0,
          flexWrap: "wrap",
        }}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          const isDisabled = disabled || loading || Boolean(item.disabled);
          return (
            <li key={item.id} style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem" }}>
              <button
                type="button"
                className="fu-nav-item"
                aria-current={isLast ? "page" : undefined}
                disabled={isDisabled}
                onClick={() => onNavigate?.(item.id)}
                style={{
                  padding: "0.2rem 0.5rem",
                  fontFamily: isLast ? "var(--fu-font-serif)" : "var(--fu-font-sans)",
                  fontStyle: isLast ? "italic" : "normal",
                }}
              >
                {item.label}
              </button>
              {!isLast && (
                <span aria-hidden="true" style={{ color: "var(--fu-muted-foreground)", fontSize: "0.75rem" }}>
                  {separator}
                </span>
              )}
            </li>
          );
        })}
        {loading && <span className="fu-nav-spinner" aria-label="Loading path" />}
      </ol>
    </nav>
  );
}
