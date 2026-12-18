import * as React from "react";
import "../shared/component-tokens.css";

export type DestructiveConfirmDialogVariant = "outline" | "obsidian" | "champagne" | "glass";

export interface DestructiveConfirmDialogProps {
  title?: string;
  subtitle?: string;
  value?: string | number;
  actionLabel?: string;
  onAction?: () => void;
  variant?: DestructiveConfirmDialogVariant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export function DestructiveConfirmDialog({
  title = "Destructive Confirm Dialog",
  subtitle = "FunaUI overlays module",
  value = "2026 Edition",
  actionLabel = "Inspect",
  onAction,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  error,
  ariaLabel = "Destructive Confirm Dialog",
  className = "",
  children,
}: DestructiveConfirmDialogProps) {
  const [engaged, setEngaged] = React.useState(false);

  return (
    <section
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`fu-comp-root ${className}`.trim()}
      data-variant={variant}
      data-active={active || engaged ? "true" : "false"}
      data-error={error ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{
        padding: "1.15rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
        <div>
          <div
            style={{
              fontFamily: "var(--fu-font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--fu-muted-foreground)",
            }}
          >
            {subtitle}
          </div>
          <h3 style={{ margin: "0.25rem 0 0", fontFamily: "var(--fu-font-serif)", fontWeight: 400, fontSize: "1.25rem" }}>
            {title}
          </h3>
        </div>
        {loading ? (
          <span className="fu-comp-spinner" aria-label="Loading" />
        ) : (
          <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.85rem", color: "var(--fu-accent)" }}>
            {value}
          </span>
        )}
      </div>

      {children}

      {error && (
        <div role="alert" style={{ fontSize: "0.8rem", color: "var(--fu-danger)" }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
        <button
          type="button"
          className="fu-comp-control"
          aria-pressed={engaged}
          disabled={disabled || loading}
          onClick={() => {
            setEngaged((v) => !v);
            onAction?.();
          }}
          style={{ padding: "0.4rem 0.85rem", cursor: "pointer" }}
        >
          {engaged ? "Active" : actionLabel}
        </button>
      </div>
    </section>
  );
}
