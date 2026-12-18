import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface SegmentedOption {
  id: string;
  label: string;
  disabled?: boolean;
}

export interface SegmentedPillBarProps {
  options: SegmentedOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function SegmentedPillBar({
  options = [
    { id: "monthly", label: "Monthly" },
    { id: "annual", label: "Annual" },
    { id: "private", label: "Private" },
  ],
  value,
  defaultValue,
  onChange,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Segmented options",
  className = "",
}: SegmentedPillBarProps) {
  const [internalVal, setInternalVal] = React.useState(
    defaultValue ?? options.find((o) => !o.disabled)?.id ?? "",
  );
  const currentVal = value !== undefined ? value : internalVal;
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const select = (id: string) => {
    if (disabled || loading) return;
    if (value === undefined) setInternalVal(id);
    onChange?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabled = options.map((o, i) => (!o.disabled ? i : -1)).filter((i) => i !== -1);
    if (!enabled.length) return;
    const pos = enabled.indexOf(idx);
    let next: number | undefined;
    if (e.key === "ArrowRight") next = enabled[(pos + 1) % enabled.length];
    if (e.key === "ArrowLeft") next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (next !== undefined) {
      e.preventDefault();
      refs.current[next]?.focus();
      const nextOpt = options[next];
      if (nextOpt) select(nextOpt.id);
    }
  };

  return (
    <div
      role="radiogroup"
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
        padding: "0.25rem",
        borderRadius: "var(--fu-radius-full)",
      }}
    >
      {options.map((opt, idx) => {
        const isChecked = opt.id === currentVal;
        const isDisabled = disabled || loading || Boolean(opt.disabled);
        return (
          <button
            key={opt.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            role="radio"
            aria-checked={isChecked}
            data-active={isChecked ? "true" : "false"}
            className="fu-nav-item"
            disabled={isDisabled}
            onClick={() => select(opt.id)}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            style={{
              padding: "0.4rem 0.9rem",
              borderRadius: "var(--fu-radius-full)",
            }}
          >
            {opt.label}
          </button>
        );
      })}
      {loading && <span className="fu-nav-spinner" aria-label="Updating selection" />}
    </div>
  );
}
