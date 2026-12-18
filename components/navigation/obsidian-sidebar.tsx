import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface SidebarSection {
  title: string;
  items: {
    id: string;
    label: string;
    badge?: string;
    disabled?: boolean;
  }[];
}

export interface ObsidianSidebarProps {
  header?: React.ReactNode;
  sections: SidebarSection[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ObsidianSidebar({
  header = "Atelier",
  sections = [
    {
      title: "Workspace",
      items: [
        { id: "dashboard", label: "Dashboard", badge: "01" },
        { id: "vault", label: "Private Vault", badge: "02" },
      ],
    },
  ],
  activeId,
  defaultActiveId,
  onSelect,
  variant = "obsidian",
  disabled = false,
  loading = false,
  ariaLabel = "Sidebar navigation",
  className = "",
}: ObsidianSidebarProps) {
  const flatItems = React.useMemo(() => sections.flatMap((s) => s.items), [sections]);
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? flatItems.find((i) => !i.disabled)?.id ?? "",
  );
  const currentId = activeId !== undefined ? activeId : internalId;
  const refs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const handleKeyDown = (e: React.KeyboardEvent, id: string) => {
    const enabled = flatItems.filter((i) => !i.disabled).map((i) => i.id);
    const pos = enabled.indexOf(id);
    if (pos === -1) return;
    let nextId: string | undefined;
    if (e.key === "ArrowDown") nextId = enabled[(pos + 1) % enabled.length];
    if (e.key === "ArrowUp") nextId = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === "Home") nextId = enabled[0];
    if (e.key === "End") nextId = enabled[enabled.length - 1];
    if (nextId) {
      e.preventDefault();
      refs.current[nextId]?.focus();
    }
  };

  return (
    <aside
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`fu-nav-root ${className}`.trim()}
      data-variant={variant}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{
        width: "16rem",
        padding: "1.25rem 0.9rem",
        borderRadius: "var(--fu-radius-lg)",
        display: "flex",
        flexDirection: "column",
        gap: "1.25rem",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 0.5rem",
          fontFamily: "var(--fu-font-serif)",
          fontSize: "1.125rem",
        }}
      >
        <span>{header}</span>
        {loading && <span className="fu-nav-spinner" aria-label="Loading sidebar" />}
      </div>

      {sections.map((section) => (
        <div key={section.title} style={{ display: "flex", flexDirection: "column", gap: "0.25rem" }}>
          <div
            style={{
              fontFamily: "var(--fu-font-mono)",
              fontSize: "0.6875rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--fu-muted-foreground)",
              padding: "0 0.65rem 0.25rem",
            }}
          >
            {section.title}
          </div>
          {section.items.map((item) => {
            const isActive = item.id === currentId;
            const isDisabled = disabled || loading || Boolean(item.disabled);
            return (
              <button
                key={item.id}
                ref={(el) => {
                  refs.current[item.id] = el;
                }}
                type="button"
                className="fu-nav-item"
                data-active={isActive ? "true" : "false"}
                aria-current={isActive ? "page" : undefined}
                disabled={isDisabled}
                onClick={() => {
                  if (activeId === undefined) setInternalId(item.id);
                  onSelect?.(item.id);
                }}
                onKeyDown={(e) => handleKeyDown(e, item.id)}
                style={{
                  width: "100%",
                  justifyContent: "space-between",
                  padding: "0.55rem 0.75rem",
                }}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    style={{
                      fontFamily: "var(--fu-font-mono)",
                      fontSize: "0.6875rem",
                      opacity: 0.8,
                    }}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ))}
    </aside>
  );
}
