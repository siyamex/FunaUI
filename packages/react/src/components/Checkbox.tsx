"use client";

import React, { useId, useState } from "react";
import { cn } from "@funaui/core";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "type" | "onChange"> {
  label?: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}

export const Checkbox = React.forwardRef<HTMLInputElement, CheckboxProps>(
  function Checkbox(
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
    const inputId = id ?? generatedId;
    const [internalChecked, setInternalChecked] = useState(defaultChecked);
    const isControlled = checked !== undefined;
    const currentChecked = isControlled ? checked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      const next = e.target.checked;
      if (!isControlled) setInternalChecked(next);
      onCheckedChange?.(next);
    };

    return (
      <label
        htmlFor={inputId}
        className={cn(
          "fu-checkbox-label",
          disabled && "fu-checkbox-label--disabled",
          className,
        )}
      >
        <input
          ref={ref}
          id={inputId}
          type="checkbox"
          checked={currentChecked}
          disabled={disabled}
          onChange={handleChange}
          className="fu-sr-only fu-checkbox-input"
          {...props}
        />
        <span className="fu-checkbox-box" data-checked={currentChecked} aria-hidden="true">
          {currentChecked ? (
            <svg
              width="12"
              height="12"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12.5l4.5 4.5L19 7.5" />
            </svg>
          ) : null}
        </span>
        {label ? <span>{label}</span> : null}
      </label>
    );
  },
);
