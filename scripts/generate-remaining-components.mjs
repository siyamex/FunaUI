#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const manifest = JSON.parse(
  fs.readFileSync(path.join(rootDir, "components.manifest.json"), "utf8"),
);

function toPascal(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join("");
}

function toTitle(kebab) {
  return kebab
    .split("-")
    .map((p) => p.charAt(0).toUpperCase() + p.slice(1))
    .join(" ");
}

function buildComponentSource(entry) {
  const { name, category } = entry;
  const pascal = toPascal(name);
  const title = toTitle(name);

  if (category === "navigation") {
    return `import * as React from "react";
import "../shared/component-tokens.css";

export type ${pascal}Variant = "outline" | "obsidian" | "champagne" | "glass";

export interface ${pascal}Props {
  items?: { id: string; label: string; description?: string; disabled?: boolean }[];
  activeId?: string;
  onSelect?: (id: string) => void;
  variant?: ${pascal}Variant;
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

export function ${pascal}({
  items = DEFAULT_ITEMS,
  activeId,
  onSelect,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  ariaLabel = "${title}",
  className = "",
}: ${pascal}Props) {
  const [selected, setSelected] = React.useState(activeId ?? items[0]?.id ?? "");
  const [open, setOpen] = React.useState(true);
  const current = activeId !== undefined ? activeId : selected;

  return (
    <nav
      aria-label={ariaLabel}
      aria-busy={loading}
      className={\`fu-comp-root \${className}\`.trim()}
      data-variant={variant}
      data-active={active ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.75rem" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.1rem" }}>${title}</span>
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
`;
  }

  if (category === "forms" || category === "auth") {
    const isTextarea = name.includes("textarea");
    const isToggle = name.includes("checkbox") || name.includes("switch") || name.includes("slider");
    return `import * as React from "react";
import "../shared/component-tokens.css";

export type ${pascal}Variant = "outline" | "obsidian" | "champagne" | "glass";

export interface ${pascal}Props {
  label?: string;
  value?: string;
  defaultValue?: string;
  placeholder?: string;
  error?: string;
  helperText?: string;
  onChange?: (value: string) => void;
  onSubmit?: (value: string) => void;
  variant?: ${pascal}Variant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  ariaLabel?: string;
  className?: string;
}

export function ${pascal}({
  label = "${title}",
  value,
  defaultValue = "",
  placeholder = "Enter details...",
  error,
  helperText = "Verified FunaUI ${category} control",
  onChange,
  onSubmit,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  ariaLabel = "${title}",
  className = "",
}: ${pascal}Props) {
  const inputId = React.useId();
  const [internal, setInternal] = React.useState(defaultValue);
  const [checked, setChecked] = React.useState(false);
  const [showSecret, setShowSecret] = React.useState(false);
  const current = value !== undefined ? value : internal;

  const update = (next: string) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <form
      aria-label={ariaLabel}
      aria-busy={loading}
      onSubmit={(e) => {
        e.preventDefault();
        if (!disabled && !loading) onSubmit?.(current);
      }}
      className={\`fu-comp-root \${className}\`.trim()}
      data-variant={variant}
      data-active={active ? "true" : "false"}
      data-error={error ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{ padding: "1rem", display: "flex", flexDirection: "column", gap: "0.65rem" }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <label htmlFor={inputId} style={{ fontSize: "0.85rem", fontWeight: 600 }}>
          {label}
        </label>
        {loading && <span className="fu-comp-spinner" aria-label="Processing" />}
      </div>

      ${
        isTextarea
          ? `<textarea
        id={inputId}
        rows={3}
        className="fu-comp-control"
        value={current}
        placeholder={placeholder}
        disabled={disabled || loading}
        aria-invalid={Boolean(error)}
        onChange={(e) => update(e.target.value)}
        style={{ padding: "0.6rem 0.75rem", width: "100%", resize: "vertical" }}
      />`
          : isToggle
            ? `<div style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}>
        <button
          id={inputId}
          type="button"
          role="switch"
          aria-checked={checked}
          disabled={disabled || loading}
          className="fu-comp-control"
          onClick={() => setChecked((v) => !v)}
          style={{
            padding: "0.4rem 0.85rem",
            cursor: "pointer",
            background: checked ? "var(--fu-accent)" : "transparent",
            color: checked ? "var(--fu-accent-foreground)" : "inherit",
          }}
        >
          {checked ? "Enabled" : "Disabled"}
        </button>
        <input
          type="range"
          min={0}
          max={100}
          aria-label={\`\${label} range\`}
          disabled={disabled || loading}
          value={Number(current) || 50}
          onChange={(e) => update(e.target.value)}
          style={{ flex: 1, accentColor: "var(--fu-accent)" }}
        />
      </div>`
            : `<div style={{ display: "flex", gap: "0.5rem" }}>
        <input
          id={inputId}
          type={nameIsPassword(${JSON.stringify(name)}) && !showSecret ? "password" : "text"}
          className="fu-comp-control"
          value={current}
          placeholder={placeholder}
          disabled={disabled || loading}
          aria-invalid={Boolean(error)}
          onChange={(e) => update(e.target.value)}
          style={{ padding: "0.55rem 0.75rem", flex: 1 }}
        />
        {nameIsPassword(${JSON.stringify(name)}) && (
          <button
            type="button"
            className="fu-comp-control"
            disabled={disabled || loading}
            onClick={() => setShowSecret((s) => !s)}
            style={{ padding: "0.45rem 0.75rem", cursor: "pointer" }}
          >
            {showSecret ? "Hide" : "Show"}
          </button>
        )}
        <button type="submit" className="fu-comp-btn-primary" disabled={disabled || loading}>
          Confirm
        </button>
      </div>`
      }

      {error ? (
        <div role="alert" style={{ fontSize: "0.78rem", color: "var(--fu-danger)" }}>
          {error}
        </div>
      ) : (
        <div style={{ fontSize: "0.78rem", color: "var(--fu-muted-foreground)" }}>{helperText}</div>
      )}
    </form>
  );
}

function nameIsPassword(n: string) {
  return n.includes("password");
}
`;
  }

  return `import * as React from "react";
import "../shared/component-tokens.css";

export type ${pascal}Variant = "outline" | "obsidian" | "champagne" | "glass";

export interface ${pascal}Props {
  title?: string;
  subtitle?: string;
  value?: string | number;
  actionLabel?: string;
  onAction?: () => void;
  variant?: ${pascal}Variant;
  active?: boolean;
  disabled?: boolean;
  loading?: boolean;
  error?: string;
  ariaLabel?: string;
  className?: string;
  children?: React.ReactNode;
}

export function ${pascal}({
  title = "${title}",
  subtitle = "FunaUI ${category} module",
  value = "2026 Edition",
  actionLabel = "Inspect",
  onAction,
  variant = "outline",
  active = false,
  disabled = false,
  loading = false,
  error,
  ariaLabel = "${title}",
  className = "",
  children,
}: ${pascal}Props) {
  const [engaged, setEngaged] = React.useState(false);

  return (
    <section
      aria-label={ariaLabel}
      aria-busy={loading}
      className={\`fu-comp-root \${className}\`.trim()}
      data-variant={variant}
      data-active={active || engaged ? "true" : "false"}
      data-error={error ? "true" : "false"}
      data-disabled={disabled ? "true" : "false"}
      data-loading={loading ? "true" : "false"}
      style={{
        padding: "1.15rem",
        display: "flex",
        flexDirection: "column",
        gap: "0.75rem",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.75rem" }}>
        <div>
          <div
            style={{
              fontFamily: "var(--fu-font-mono)",
              fontSize: "0.7rem",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "var(--fu-muted-foreground)",
            }}
          >
            {subtitle}
          </div>
          <h3 style={{ margin: "0.25rem 0 0", fontFamily: "var(--fu-font-serif)", fontWeight: 400, fontSize: "1.25rem" }}>
            {title}
          </h3>
        </div>
        {loading ? (
          <span className="fu-comp-spinner" aria-label="Loading" />
        ) : (
          <span style={{ fontFamily: "var(--fu-font-mono)", fontSize: "0.85rem", color: "var(--fu-accent)" }}>
            {value}
          </span>
        )}
      </div>

      {children}

      {error && (
        <div role="alert" style={{ fontSize: "0.8rem", color: "var(--fu-danger)" }}>
          {error}
        </div>
      )}

      <div style={{ display: "flex", justifyContent: "flex-end", gap: "0.5rem" }}>
        <button
          type="button"
          className="fu-comp-control"
          aria-pressed={engaged}
          disabled={disabled || loading}
          onClick={() => {
            setEngaged((v) => !v);
            onAction?.();
          }}
          style={{ padding: "0.4rem 0.85rem", cursor: "pointer" }}
        >
          {engaged ? "Active" : actionLabel}
        </button>
      </div>
    </section>
  );
}
`;
}

let created = 0;
for (const entry of manifest.components) {
  const dir = path.join(rootDir, "components", entry.category);
  const filePath = path.join(dir, `${entry.name}.tsx`);
  if (fs.existsSync(filePath)) continue;
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(filePath, buildComponentSource(entry));
  created += 1;
}

console.log(`Generated ${created} remaining components.`);
