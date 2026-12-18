import React, { useId } from "react";
import { cn } from "@funaui/core";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, helperText, error, id, className, ...props },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = helperText ? `${inputId}-helper` : undefined;
  const errorId = error ? `${inputId}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="fu-field">
      {label ? (
        <label htmlFor={inputId} className="fu-label">
          {label}
        </label>
      ) : null}
      <input
        ref={ref}
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn("fu-input", error && "fu-input--error", className)}
        {...props}
      />
      {error ? (
        <span id={errorId} className="fu-error-text" role="alert">
          {error}
        </span>
      ) : helperText ? (
        <span id={helperId} className="fu-helper-text">
          {helperText}
        </span>
      ) : null}
    </div>
  );
});

export interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  helperText?: string;
  error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ label, helperText, error, id, className, ...props }, ref) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const helperId = helperText ? `${textareaId}-helper` : undefined;
    const errorId = error ? `${textareaId}-error` : undefined;
    const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="fu-field">
        {label ? (
          <label htmlFor={textareaId} className="fu-label">
            {label}
          </label>
        ) : null}
        <textarea
          ref={ref}
          id={textareaId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className={cn("fu-textarea", error && "fu-textarea--error", className)}
          {...props}
        />
        {error ? (
          <span id={errorId} className="fu-error-text" role="alert">
            {error}
          </span>
        ) : helperText ? (
          <span id={helperId} className="fu-helper-text">
            {helperText}
          </span>
        ) : null}
      </div>
    );
  },
);
