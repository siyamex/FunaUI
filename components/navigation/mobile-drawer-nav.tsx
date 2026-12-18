import * as React from "react";
import "../shared/component-tokens.css";

export type MobileDrawerNavVariant = "outline" | "obsidian" | "champagne" | "glass";

export interface MobileDrawerNavProps {
  items?: { id: string; label: string; description?: string; disabled?: boolean }[];
  activeId?: string;
  onSelect?: (id: string) => void;
  variant?: MobileDrawerNavVariant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

const DEFAULT_ITEMS = [
  { id: "collections", label: "Collections", description: "Seasonal architectural editions" },
  { id: "atelier", label: "Atelier", description: "Bespoke studio commissions" },
  { id: "journal", label: "Journal", description: "Editorial essays and craft notes" },
];

export function MobileDrawerNav({
  items = DEFAULT_ITEMS,
  activeId,
  onSelect,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  ariaLabel = "Mobile Drawer Nav",
  className = "",
}: MobileDrawerNavProps) {
  const [selected, setSelected] = React.useState(activeId ?? items[0]?.id ?? "");
  const [open, setOpen] = React.useState(true);
  const current = activeId !== undefined ? activeId : selected;

  return (
    <nav
      aria-label={ariaLabel}
      aria-busy={loading}
      className={`fu-comp-root ${className}`.trim()}
      data-variant={variant}
      data-active={active ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.1rem" }}>Mobile Drawer Nav</span>
        <button
          type="button"
          className="fu-comp-control"
          aria-expanded={open}
          disabled={disabled || loading}
          onClick={() => setOpen((v) => !v)}
          style={{ padding: "0.3rem 0.65rem", cursor: "pointer" }}
        >
          {loading ? <span className="fu-comp-spinner" aria-label="Loading" /> : open ? "Close" : "Open"}
        </button>
      </div>
      {open && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(11rem, 1fr))", gap: "0.5rem" }}>
          {items.map((item) => {
            const isSel = item.id === current;
            return (
              <button
                key={item.id}
                type="button"
                className="fu-comp-control"
                aria-current={isSel ? "page" : undefined}
                disabled={disabled || loading || item.disabled}
                onClick={() => {
                  if (activeId === undefined) setSelected(item.id);
                  onSelect?.(item.id);
                }}
                style={{
                  textAlign: "left",
                  padding: "0.65rem 0.8rem",
                  cursor: "pointer",
                  borderColor: isSel ? "var(--fu-accent)" : undefined,
                  background: isSel ? "var(--fu-primary-soft)" : undefined,
                }}
              >
                <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.label}</div>
                {item.description && (
                  <div style={{ fontSize: "0.75rem", color: "var(--fu-muted-foreground)", marginTop: "0.2rem" }}>
                    {item.description}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      )}
    </nav>
  );
}
