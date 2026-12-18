import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface TabEntry {
  id: string;
  label: string;
  content?: React.ReactNode;
  disabled?: boolean;
}

export interface ChampagneTabsProps {
  tabs: TabEntry[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ChampagneTabs({
  tabs = [
    { id: "specs", label: "Specifications", content: "Token-driven specification panel." },
    { id: "provenance", label: "Provenance", content: "Crafted in Geneva & Paris." },
  ],
  activeId,
  defaultActiveId,
  onChange,
  variant = "champagne",
  disabled = false,
  loading = false,
  ariaLabel = "Content tabs",
  className = "",
}: ChampagneTabsProps) {
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? tabs.find((t) => !t.disabled)?.id ?? "",
  );
  const currentId = activeId !== undefined ? activeId : internalId;
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const activeTab = tabs.find((t) => t.id === currentId);

  const select = (id: string) => {
    if (disabled || loading) return;
    if (activeId === undefined) setInternalId(id);
    onChange?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabled = tabs.map((t, i) => (!t.disabled ? i : -1)).filter((i) => i !== -1);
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
      const nextTab = tabs[next];
      if (nextTab) select(nextTab.id);
    }
  };

  return (
    <div
      className={`fu-nav-root ${className}`.trim()}
      data-variant={variant}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      aria-busy={loading}
      style={{
        padding: "0.75rem",
        borderRadius: "var(--fu-radius-lg)",
      }}
    >
      <div
        role="tablist"
        aria-label={ariaLabel}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.35rem",
          borderBottom: "1px solid var(--fu-border)",
          paddingBottom: "0.5rem",
          flexWrap: "wrap",
        }}
      >
        {tabs.map((tab, idx) => {
          const isSelected = tab.id === currentId;
          const isDisabled = disabled || loading || Boolean(tab.disabled);
          return (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              className="fu-nav-item"
              aria-selected={isSelected}
              aria-controls={`panel-${tab.id}`}
              tabIndex={isSelected ? 0 : -1}
              disabled={isDisabled}
              onClick={() => select(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ padding: "0.45rem 0.9rem" }}
            >
              {tab.label}
            </button>
          );
        })}
        {loading && <span className="fu-nav-spinner" aria-label="Loading tabs" />}
      </div>

      {activeTab?.content && (
        <div
          id={`panel-${activeTab.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab.id}`}
          style={{ paddingTop: "0.85rem", fontSize: "0.9rem" }}
        >
          {activeTab.content}
        </div>
      )}
    </div>
  );
}
