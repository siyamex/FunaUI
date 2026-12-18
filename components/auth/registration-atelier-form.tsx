import * as React from "react";
import "../shared/component-tokens.css";

export type RegistrationAtelierFormVariant = "outline" | "obsidian" | "champagne" | "glass";

export interface RegistrationAtelierFormProps {
  label?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  variant?: RegistrationAtelierFormVariant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function RegistrationAtelierForm({
  label = "Registration Atelier Form",
  value,
  defaultValue = "",
  placeholder = "Enter details...",
  error,
  helperText = "Verified FunaUI auth control",
  onChange,
  onSubmit,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  ariaLabel = "Registration Atelier Form",
  className = "",
}: RegistrationAtelierFormProps) {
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

      <div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          id={inputId}
          type={nameIsPassword("registration-atelier-form") && !showSecret ? "password" : "text"}
          className="fu-comp-control"
          value={current}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={Boolean(error)}
          onChange={(e) => update(e.target.value)}
          style={{ padding: "0.55rem 0.75rem", flex: 1 }}
        />
        {nameIsPassword("registration-atelier-form") && (
          <button
            type="button"
            className="fu-comp-control"
            disabled={disabled || loading}
            onClick={() => setShowSecret((s) => !s)}
            style={{ padding: "0.45rem 0.75rem", cursor: "pointer" }}
          >
            {showSecret ? "Hide" : "Show"}
          </button>
        )}
        <button type="submit" className="fu-comp-btn-primary" disabled={disabled || loading}>
          Confirm
        </button>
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
