import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface RailItem {
  id: string;
  label: string;
  shortLabel: string;
  disabled?: boolean;
}

export interface CollapsibleRailProps {
  items: RailItem[];
  activeId?: string;
  defaultActiveId?: string;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  onSelect?: (id: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function CollapsibleRail({
  items = [
    { id: "overview", label: "Overview", shortLabel: "OV" },
    { id: "clients", label: "Clients", shortLabel: "CL" },
    { id: "archive", label: "Archive", shortLabel: "AR" },
  ],
  activeId,
  defaultActiveId,
  collapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  onSelect,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Collapsible navigation rail",
  className = "",
}: CollapsibleRailProps) {
  const [internalCollapsed, setInternalCollapsed] = React.useState(defaultCollapsed);
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? items.find((i) => !i.disabled)?.id ?? "",
  );
  const isCollapsed = collapsed !== undefined ? collapsed : internalCollapsed;
  const currentId = activeId !== undefined ? activeId : internalId;

  const toggleCollapse = () => {
    if (disabled || loading) return;
    const next = !isCollapsed;
    if (collapsed === undefined) setInternalCollapsed(next);
    onCollapsedChange?.(next);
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
        width: isCollapsed ? "4.25rem" : "13.5rem",
        padding: "0.75rem",
        borderRadius: "var(--fu-radius-lg)",
        display: "flex",
        flexDirection: "column",
        gap: "0.35rem",
      }}
    >
      <button
        type="button"
        className="fu-nav-item"
        aria-expanded={!isCollapsed}
        aria-label={isCollapsed ? "Expand navigation rail" : "Collapse navigation rail"}
        disabled={disabled || loading}
        onClick={toggleCollapse}
        style={{
          justifyContent: isCollapsed ? "center" : "space-between",
          padding: "0.5rem 0.65rem",
          marginBottom: "0.35rem",
          borderBottom: "1px solid var(--fu-border)",
          borderRadius: "var(--fu-radius-sm)",
        }}
      >
        {!isCollapsed && (
          <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.7rem", textTransform: "uppercase" }}>
            Rail
          </span>
        )}
        <span aria-hidden="true">{isCollapsed ? "→" : "←"}</span>
      </button>

      {items.map((item) => {
        const isActive = item.id === currentId;
        const isDisabled = disabled || loading || Boolean(item.disabled);
        return (
          <button
            key={item.id}
            type="button"
            className="fu-nav-item"
            data-active={isActive ? "true" : "false"}
            aria-current={isActive ? "page" : undefined}
            aria-label={item.label}
            title={isCollapsed ? item.label : undefined}
            disabled={isDisabled}
            onClick={() => {
              if (activeId === undefined) setInternalId(item.id);
              onSelect?.(item.id);
            }}
            style={{
              justifyContent: isCollapsed ? "center" : "flex-start",
              padding: "0.5rem 0.65rem",
            }}
          >
            <span
              style={{
                fontFamily: "var(--fu-font-mono)",
                fontSize: "0.75rem",
                minWidth: "1.5rem",
                textAlign: "center",
              }}
            >
              {item.shortLabel}
            </span>
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
}
