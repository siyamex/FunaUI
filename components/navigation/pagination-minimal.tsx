import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface PaginationMinimalProps {
  totalPages: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function PaginationMinimal({
  totalPages = 4,
  page,
  defaultPage = 1,
  onPageChange,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Pagination",
  className = "",
}: PaginationMinimalProps) {
  const [internalPage, setInternalPage] = React.useState(defaultPage);
  const currentPage = page !== undefined ? page : internalPage;
  const pages = Array.from({ length: Math.max(1, totalPages) }, (_, i) => i + 1);

  const goTo = (p: number) => {
    if (disabled || loading) return;
    const clamped = Math.min(Math.max(1, p), totalPages);
    if (page === undefined) setInternalPage(clamped);
    onPageChange?.(clamped);
  };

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
        gap: "0.25rem",
        padding: "0.35rem 0.5rem",
        borderRadius: "var(--fu-radius-full)",
      }}
    >
      <button
        type="button"
        className="fu-nav-item"
        aria-label="Previous page"
        disabled={disabled || loading || currentPage <= 1}
        onClick={() => goTo(currentPage - 1)}
        style={{ padding: "0.35rem 0.65rem", borderRadius: "var(--fu-radius-full)" }}
      >
        ←
      </button>

      {pages.map((p) => {
        const isCurrent = p === currentPage;
        return (
          <button
            key={p}
            type="button"
            className="fu-nav-item"
            aria-label={`Page ${p}`}
            aria-current={isCurrent ? "page" : undefined}
            data-active={isCurrent ? "true" : "false"}
            disabled={disabled || loading}
            onClick={() => goTo(p)}
            style={{
              minWidth: "2rem",
              justifyContent: "center",
              padding: "0.35rem 0.5rem",
              borderRadius: "var(--fu-radius-full)",
              fontFamily: "var(--fu-font-mono)",
              fontSize: "0.8rem",
            }}
          >
            {p}
          </button>
        );
      })}

      <button
        type="button"
        className="fu-nav-item"
        aria-label="Next page"
        disabled={disabled || loading || currentPage >= totalPages}
        onClick={() => goTo(currentPage + 1)}
        style={{ padding: "0.35rem 0.65rem", borderRadius: "var(--fu-radius-full)" }}
      >
        →
      </button>

      {loading && <span className="fu-nav-spinner" aria-label="Loading page" />}
    </nav>
  );
}
