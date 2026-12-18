import React from "react";
import { cn } from "@funaui/core";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";
export type ButtonTreatment = "default" | "editorial" | "monochrome" | "precision" | "luxury" | "glass";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  treatment?: ButtonTreatment;
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = "primary",
    size = "md",
    treatment = "default",
    loading = false,
    disabled,
    leftIcon,
    rightIcon,
    className,
    children,
    type = "button",
    ...props
  },
  ref,
) {
  const isDisabled = disabled || loading;

  return (
    <button
      ref={ref}
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={cn(
        "fu-btn",
        `fu-btn--${variant}`,
        `fu-btn--${size}`,
        treatment !== "default" && `fu-btn--treatment-${treatment}`,
        className,
      )}
      {...props}
    >
      {loading ? (
        <span
          className="fu-spinner"
          style={{ width: "0.9em", height: "0.9em" }}
          aria-hidden="true"
        />
      ) : (
        leftIcon
      )}
      {children}
      {!loading ? rightIcon : null}
    </button>
  );
});

export interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  /** Accessible label is required for icon-only buttons */
  "aria-label": string;
}

export const IconButton = React.forwardRef<HTMLButtonElement, IconButtonProps>(
  function IconButton(
    {
      variant = "ghost",
      size = "md",
      loading = false,
      disabled,
      className,
      children,
      type = "button",
      ...props
    },
    ref,
  ) {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={cn("fu-btn", `fu-btn--${variant}`, `fu-btn--icon-${size}`, className)}
        {...props}
      >
        {loading ? (
          <span
            className="fu-spinner"
            style={{ width: "0.9em", height: "0.9em" }}
            aria-hidden="true"
          />
        ) : (
          children
        )}
      </button>
    );
  },
);
