import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface DockItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

export interface GlassFloatingDockProps {
  items: DockItem[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function GlassFloatingDock({
  items = [
    { id: "overview", label: "Overview" },
    { id: "tokens", label: "Tokens", badge: "12" },
    { id: "icons", label: "Icons" },
  ],
  activeId,
  defaultActiveId,
  onSelect,
  variant = "glass",
  disabled = false,
  loading = false,
  ariaLabel = "Floating dock",
  className = "",
}: GlassFloatingDockProps) {
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? items.find((i) => !i.disabled)?.id ?? "",
  );
  const currentId = activeId !== undefined ? activeId : internalId;
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabled = items
      .map((item, i) => (!item.disabled ? i : -1))
      .filter((i) => i !== -1);
    if (!enabled.length) return;
    const pos = enabled.indexOf(idx);
    let next: number | undefined;
    if (e.key === "ArrowRight") next = enabled[(pos + 1) % enabled.length];
    if (e.key === "ArrowLeft") next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === "Home") next = enabled[0];
    if (e.key === "End") next = enabled[enabled.length - 1];
    if (next !== undefined) {
      e.preventDefault();
      refs.current[next]?.focus();
    }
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
        gap: "0.35rem",
        padding: "0.4rem",
        borderRadius: "var(--fu-radius-full)",
      }}
    >
      {items.map((item, idx) => {
        const isActive = item.id === currentId;
        const isDisabled = disabled || loading || Boolean(item.disabled);
        return (
          <button
            key={item.id}
            ref={(el) => {
              refs.current[idx] = el;
            }}
            type="button"
            className="fu-nav-item"
            data-active={isActive ? "true" : "false"}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.label}
            disabled={isDisabled}
            onClick={() => {
              if (activeId === undefined) setInternalId(item.id);
              onSelect?.(item.id);
            }}
            onKeyDown={(e) => handleKeyDown(e, idx)}
            style={{
              padding: "0.5rem 0.9rem",
              borderRadius: "var(--fu-radius-full)",
            }}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.badge !== undefined && (
              <span
                style={{
                  fontFamily: "var(--fu-font-mono)",
                  fontSize: "0.6875rem",
                  padding: "0.05rem 0.4rem",
                  borderRadius: "var(--fu-radius-full)",
                  background: "var(--fu-primary-soft)",
                }}
              >
                {item.badge}
              </span>
            )}
          </button>
        );
      })}
      {loading && (
        <span
          className="fu-nav-spinner"
          aria-label="Loading dock"
          style={{ marginRight: "0.4rem" }}
        />
      )}
    </nav>
  );
}
