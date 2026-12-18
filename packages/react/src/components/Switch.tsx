"use client";

import React, { useId, useState } from "react";
import { cn } from "@funaui/core";

export interface SwitchProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "onChange"> {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(function Switch(
  {
    label,
    checked,
    defaultChecked = false,
    onCheckedChange,
    disabled,
    id,
    className,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const switchId = id ?? generatedId;
  const [internalChecked, setInternalChecked] = useState(defaultChecked);
  const isControlled = checked !== undefined;
  const currentChecked = isControlled ? checked : internalChecked;

  const toggle = () => {
    if (disabled) return;
    const next = !currentChecked;
    if (!isControlled) setInternalChecked(next);
    onCheckedChange?.(next);
  };

  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: "0.55rem" }}>
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={currentChecked}
        aria-label={!label ? props["aria-label"] ?? "Toggle" : undefined}
        disabled={disabled}
        onClick={toggle}
        className={cn("fu-switch", className)}
        {...props}
      >
        <span className="fu-switch__thumb" aria-hidden="true" />
      </button>
      {label ? (
        <label
          htmlFor={switchId}
          className="fu-label"
          style={{ cursor: disabled ? "not-allowed" : "pointer", fontWeight: 400 }}
        >
          {label}
        </label>
      ) : null}
    </div>
  );
});
