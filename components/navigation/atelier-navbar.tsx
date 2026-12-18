import * as React from "react";
import "./navigation.css";

export type NavigationVariant = "outline" | "obsidian" | "champagne" | "glass";

export interface AtelierNavbarItem {
  id: string;
  label: string;
  href?: string;
  disabled?: boolean;
}

export interface AtelierNavbarProps {
  brand?: React.ReactNode;
  items: AtelierNavbarItem[];
  activeId?: string;
  defaultActiveId?: string;
  onSelect?: (id: string) => void;
  action?: React.ReactNode;
  variant?: NavigationVariant;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function AtelierNavbar({
  brand = "FunaUI",
  items = [
    { id: "collections", label: "Collections" },
    { id: "atelier", label: "Atelier" },
    { id: "journal", label: "Journal" },
  ],
  activeId,
  defaultActiveId,
  onSelect,
  action,
  variant = "outline",
  disabled = false,
  loading = false,
  ariaLabel = "Primary navigation",
  className = "",
}: AtelierNavbarProps) {
  const [internalId, setInternalId] = React.useState(
    defaultActiveId ?? items.find((i) => !i.disabled)?.id ?? "",
  );
  const currentId = activeId !== undefined ? activeId : internalId;
  const itemRefs = React.useRef<Array<HTMLButtonElement | null>>([]);

  const selectItem = (id: string) => {
    if (disabled || loading) return;
    if (activeId === undefined) setInternalId(id);
    onSelect?.(id);
  };

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    const enabledIndices = items
      .map((item, idx) => (!item.disabled ? idx : -1))
      .filter((idx) => idx !== -1);
    if (enabledIndices.length === 0) return;

    const pos = enabledIndices.indexOf(index);
    let nextIndex: number | undefined;
    if (e.key === "ArrowRight") {
      nextIndex = enabledIndices[(pos + 1) % enabledIndices.length];
    } else if (e.key === "ArrowLeft") {
      nextIndex =
        enabledIndices[(pos - 1 + enabledIndices.length) % enabledIndices.length];
    } else if (e.key === "Home") {
      nextIndex = enabledIndices[0];
    } else if (e.key === "End") {
      nextIndex = enabledIndices[enabledIndices.length - 1];
    }

    if (nextIndex !== undefined) {
      e.preventDefault();
      itemRefs.current[nextIndex]?.focus();
    }
  };

  return (
    <header
      className={`fu-nav-root ${className}`.trim()}
      data-variant={variant}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      aria-busy={loading}
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
        padding: "0.75rem 1.25rem",
        borderRadius: "var(--fu-radius-lg)",
      }}
    >
      <div
        style={{
          fontFamily: "var(--fu-font-serif)",
          fontSize: "1.125rem",
          letterSpacing: "-0.02em",
          display: "flex",
          alignItems: "center",
          gap: "0.625rem",
        }}
      >
        {brand}
        {loading && <span className="fu-nav-spinner" aria-label="Loading navigation" />}
      </div>

      <nav aria-label={ariaLabel} style={{ display: "flex", alignItems: "center", gap: "0.25rem", flexWrap: "wrap" }}>
        {items.map((item, idx) => {
          const isActive = item.id === currentId;
          const isDisabled = disabled || Boolean(item.disabled);
          return (
            <button
              key={item.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              className="fu-nav-item"
              data-active={isActive ? "true" : "false"}
              aria-current={isActive ? "page" : undefined}
              aria-disabled={isDisabled || loading}
              disabled={isDisabled || loading}
              onClick={() => selectItem(item.id)}
              onKeyDown={(e) => handleKeyDown(e, idx)}
              style={{ padding: "0.45rem 0.85rem" }}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {action && <div>{action}</div>}
    </header>
  );
}
