import * as React from "react";
import "./navigation.css";
import type { NavigationVariant } from "./atelier-navbar";

export interface IndexTabItem {
  id: string;
  index: string;
  label: string;
  content?: React.ReactNode;
  disabled?: boolean;
}

export interface VerticalIndexTabsProps {
  items: IndexTabItem[];
  activeId?: string;
  defaultActiveId?: string;
  onChange?: (id: string) => void;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function VerticalIndexTabs({
  items = [
    { id: "atelier", index: "01", label: "Atelier", content: "Editorial surface & typography." },
    { id: "materials", index: "02", label: "Materials", content: "Obsidian, ivory, and liquid glass." },
  ],
  activeId,
  defaultActiveId,
  onChange,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Indexed vertical tabs",
  className = "",
}: VerticalIndexTabsProps) {
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? items.find((i) => !i.disabled)?.id ?? "",
  );
  const currentId = activeId !== undefined ? activeId : internalId;
  const refs = React.useRef<Array<HTMLButtonElement | null>>([]);
  const activeItem = items.find((i) => i.id === currentId);

  const select = (id: string) => {
    if (disabled || loading) return;
    if (activeId === undefined) setInternalId(id);
    onChange?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    const enabled = items.map((t, i) => (!t.disabled ? i : -1)).filter((i) => i !== -1);
    if (!enabled.length) return;
    const pos = enabled.indexOf(idx);
    let next: number | undefined;
    if (e.key === "ArrowDown") next = enabled[(pos + 1) % enabled.length];
    if (e.key === "ArrowUp") next = enabled[(pos - 1 + enabled.length) % enabled.length];
    if (e.key === "Home") next = enabled[0];
    if (e.key === "End") next = enabled[enabled.length - 1];
    if (next !== undefined) {
      e.preventDefault();
      refs.current[next]?.focus();
      const nextItem = items[next];
      if (nextItem) select(nextItem.id);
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
        display: "grid",
        gridTemplateColumns: "minmax(12rem, 15rem) 1fr",
        gap: "1rem",
        padding: "0.85rem",
        borderRadius: "var(--fu-radius-lg)",
      }}
    >
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-label={ariaLabel}
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "0.3rem",
          borderRight: "1px solid var(--fu-border)",
          paddingRight: "0.75rem",
        }}
      >
        {items.map((item, idx) => {
          const isSelected = item.id === currentId;
          const isDisabled = disabled || loading || Boolean(item.disabled);
          return (
            <button
              key={item.id}
              ref={(el) => {
                refs.current[idx] = el;
              }}
              id={`vtab-${item.id}`}
              role="tab"
              type="button"
              className="fu-nav-item"
              aria-selected={isSelected}
              aria-controls={`vpanel-${item.id}`}
              tabIndex={isSelected ? 0 : -1}
              disabled={isDisabled}
              onClick={() => select(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ width: "100%", justifyContent: "flex-start", padding: "0.55rem 0.75rem" }}
            >
              <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.75rem", opacity: 0.75 }}>
                {item.index}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>

      <div
        id={activeItem ? `vpanel-${activeItem.id}` : undefined}
        role="tabpanel"
        aria-labelledby={activeItem ? `vtab-${activeItem.id}` : undefined}
        style={{ padding: "0.35rem 0.5rem" }}
      >
        {loading ? <span className="fu-nav-spinner" aria-label="Loading panel" /> : activeItem?.content}
      </div>
    </div>
  );
}
