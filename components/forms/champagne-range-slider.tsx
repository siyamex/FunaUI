import * as React from "react";
import "../shared/component-tokens.css";

export type ChampagneRangeSliderVariant = "outline" | "obsidian" | "champagne" | "glass";

export interface ChampagneRangeSliderProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  variant?: ChampagneRangeSliderVariant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ChampagneRangeSlider({
  label = "Champagne Range Slider",
  value,
  defaultValue = "",
  placeholder = "Enter details...",
  error,
  helperText = "Verified FunaUI forms control",
  onChange,
  onSubmit,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  ariaLabel = "Champagne Range Slider",
  className = "",
}: ChampagneRangeSliderProps) {
  const inputId = React.useId();
  const [internal, setInternal] = React.useState(defaultValue);
  const [checked, setChecked] = React.useState(false);
  const [showSecret, setShowSecret] = React.useState(false);
  const current = value !== undefined ? value : internal;

  const update = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <form
      aria-label={ariaLabel}
      aria-busy={loading}
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled && !loading) onSubmit?.(current);
      }}
      className={`fu-comp-root ${className}`.trim()}
      data-variant={variant}
      data-active={active ? "true" : "false"}
      data-error={error ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label htmlFor={inputId} style={{ fontSize: "0.85rem", fontWeight: 600 }}>
          {label}
        </label>
        {loading && <span className="fu-comp-spinner" aria-label="Processing" />}
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <button
          id={inputId}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled || loading}
          className="fu-comp-control"
          onClick={() => setChecked((v) => !v)}
          style={{
            padding: "0.4rem 0.85rem",
            cursor: "pointer",
            background: checked ? "var(--fu-accent)" : "transparent",
            color: checked ? "var(--fu-accent-foreground)" : "inherit",
          }}
        >
          {checked ? "Enabled" : "Disabled"}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          aria-label={`${label} range`}
          disabled={disabled || loading}
          value={Number(current) || 50}
          onChange={(e) => update(e.target.value)}
          style={{ flex: 1, accentColor: "var(--fu-accent)" }}
        />
      </div>

      {error ? (
        <div role="alert" style={{ fontSize: "0.78rem", color: "var(--fu-danger)" }}>
          {error}
        </div>
      ) : (
        <div style={{ fontSize: "0.78rem", color: "var(--fu-muted-foreground)" }}>{helperText}</div>
      )}
    </form>
  );
}

function nameIsPassword(n: string) {
  return n.includes("password");
}
