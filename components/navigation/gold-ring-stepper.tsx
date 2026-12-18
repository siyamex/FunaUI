import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface StepItem {
  id: string;
  title: string;
  subtitle?: string;
  disabled?: boolean;
}

export interface GoldRingStepperProps {
  steps: StepItem[];
  currentStep?: number;
  defaultStep?: number;
  onStepChange?: (index: number) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function GoldRingStepper({
  steps = [
    { id: "consult", title: "Consultation", subtitle: "Complete" },
    { id: "fitting", title: "Fitting", subtitle: "In Progress" },
    { id: "delivery", title: "Delivery", subtitle: "Scheduled" },
  ],
  currentStep,
  defaultStep = 0,
  onStepChange,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Progress steps",
  className = "",
}: GoldRingStepperProps) {
  const [internalStep, setInternalStep] = React.useState(defaultStep);
  const activeIndex = currentStep !== undefined ? currentStep : internalStep;

  const selectStep = (idx: number) => {
    if (disabled || loading || steps[idx]?.disabled) return;
    if (currentStep === undefined) setInternalStep(idx);
    onStepChange?.(idx);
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
        display: "flex",
        alignItems: "center",
        gap: "0.75rem",
        padding: "0.85rem 1.15rem",
        borderRadius: "var(--fu-radius-lg)",
        flexWrap: "wrap",
      }}
    >
      {steps.map((step, idx) => {
        const isCurrent = idx === activeIndex;
        const isComplete = idx < activeIndex;
        const isDisabled = disabled || loading || Boolean(step.disabled);
        return (
          <React.Fragment key={step.id}>
            <button
              type="button"
              className="fu-nav-item"
              aria-current={isCurrent ? "step" : undefined}
              disabled={isDisabled}
              onClick={() => selectStep(idx)}
              style={{
                padding: "0.35rem 0.65rem",
                background: "transparent",
                borderColor: "transparent",
                color: "inherit",
              }}
            >
              <span
                style={{
                  width: "1.75rem",
                  height: "1.75rem",
                  borderRadius: "var(--fu-radius-full)",
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "var(--fu-font-mono)",
                  fontSize: "0.75rem",
                  border: isCurrent || isComplete ? "1.5px solid var(--fu-accent)" : "1px solid var(--fu-border)",
                  background: isComplete ? "var(--fu-accent)" : "transparent",
                  color: isComplete ? "var(--fu-accent-foreground)" : "inherit",
                  boxShadow: isCurrent ? "0 0 0 3px var(--fu-primary-soft)" : "none",
                }}
              >
                {isComplete ? "✓" : idx + 1}
              </span>
              <span style={{ display: "flex", flexDirection: "column", textAlign: "left" }}>
                <span style={{ fontSize: "0.85rem", fontWeight: isCurrent ? 600 : 500 }}>{step.title}</span>
                {step.subtitle && (
                  <span style={{ fontSize: "0.72rem", color: "var(--fu-muted-foreground)" }}>{step.subtitle}</span>
                )}
              </span>
            </button>
            {idx < steps.length - 1 && (
              <span
                aria-hidden="true"
                style={{
                  flex: "1 1 1.5rem",
                  height: "1px",
                  minWidth: "1rem",
                  background: idx < activeIndex ? "var(--fu-accent)" : "var(--fu-border)",
                }}
              />
            )}
          </React.Fragment>
        );
      })}
      {loading && <span className="fu-nav-spinner" aria-label="Updating step" />}
    </nav>
  );
}
