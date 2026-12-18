"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Badge,
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  IconButton,
  Input,
  ToastProvider,
} from "@funaui/react";
import { Icon } from "@funaui/icons";

type ThemeMode = "light" | "dark" | "system";

const NAV_GROUPS = [
  {
    title: "Getting Started",
    items: [
      { label: "Overview", href: "/" },
      { label: "Components", href: "/components", badge: "18" },
      { label: "Experimental Lab", href: "/lab", badge: "7" },
      { label: "Templates", href: "/templates", badge: "6" },
      { label: "Playground", href: "/playground" },
    ],
  },
  {
    title: "Ecosystem",
    items: [
      { label: "Icon Explorer", href: "/icons", badge: "32" },
      { label: "Motion", href: "/motion" },
      { label: "Theme Builder", href: "/themes" },
      { label: "CLI", href: "/cli" },
    ],
  },
];

const SEARCH_ENTRIES = [
  { title: "Overview", href: "/", category: "Guide" },
  { title: "Button & IconButton", href: "/components#button", category: "Component" },
  { title: "Form Controls (Input, Select, Switch, Checkbox)", href: "/components#forms", category: "Component" },
  { title: "Dialog, Tabs, Tooltip & Toast", href: "/components#overlays", category: "Component" },
  { title: "MagneticButton", href: "/lab#magnetic", category: "Experimental Lab" },
  { title: "TactileButton", href: "/lab#tactile", category: "Experimental Lab" },
  { title: "HoldToConfirm", href: "/lab#hold", category: "Experimental Lab" },
  { title: "HolographicCard", href: "/lab#holographic", category: "Experimental Lab" },
  { title: "DetentKnob", href: "/lab#knob", category: "Experimental Lab" },
  { title: "ReceiptPrinter", href: "/lab#receipt", category: "Experimental Lab" },
  { title: "Interactive Playground", href: "/playground", category: "Tool" },
  { title: "Dashboard Templates (6)", href: "/templates", category: "Templates" },
  { title: "Icon Explorer", href: "/icons", category: "Icons" },
  { title: "Motion Primitives & Presets", href: "/motion", category: "Motion" },
  { title: "Theme Builder & Design Tokens", href: "/themes", category: "Themes" },
  { title: "FunaUI CLI", href: "/cli", category: "Tool" },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const root = document.documentElement;
    const apply = (mode: ThemeMode) => {
      const resolved =
        mode === "system"
          ? window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light"
          : mode;
      root.classList.toggle("dark", resolved === "dark");
      root.setAttribute("data-theme", resolved);
    };

    apply(themeMode);

    if (themeMode === "system") {
      const mq = window.matchMedia("(prefers-color-scheme: dark)");
      const listener = () => apply("system");
      mq.addEventListener("change", listener);
      return () => mq.removeEventListener("change", listener);
    }
  }, [themeMode]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((open) => !open);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const cycleTheme = () => {
    setThemeMode((prev) =>
      prev === "system" ? "light" : prev === "light" ? "dark" : "system",
    );
  };

  const filteredSearch = SEARCH_ENTRIES.filter((entry) =>
    entry.title.toLowerCase().includes(query.toLowerCase()) ||
    entry.category.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ToastProvider>
      <div className="docs-shell">
        <header className="docs-header">
          <div className="docs-header-inner">
            <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
              <Link
                href="/"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.65rem",
                  fontWeight: 600,
                  fontSize: "1.05rem",
                  letterSpacing: "-0.02em",
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    width: "1.75rem",
                    height: "1.75rem",
                    borderRadius: "var(--fu-radius-xs)",
                    border: "1px solid var(--fu-border-strong)",
                    backgroundColor: "var(--fu-primary)",
                    color: "var(--fu-primary-foreground)",
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--fu-font-serif)",
                    fontStyle: "italic",
                    fontSize: "1.05rem",
                    fontWeight: 500,
                  }}
                >
                  F
                </span>
                <span style={{ fontFamily: "var(--fu-font-serif)", fontSize: "1.2rem", letterSpacing: "-0.01em" }}>
                  FunaUI
                </span>
              </Link>
              <span className="fu-eyebrow" style={{ color: "var(--fu-muted-foreground)" }}>
                Atelier v0.1
              </span>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <Button
                variant="secondary"
                size="sm"
                leftIcon={<Icon name="search" size={15} />}
                onClick={() => setSearchOpen(true)}
              >
                <span>Search</span>
                <kbd
                  style={{
                    marginLeft: "0.35rem",
                    fontSize: "0.7rem",
                    opacity: 0.75,
                    fontFamily: "var(--fu-font-mono)",
                  }}
                >
                  ⌘K
                </kbd>
              </Button>
              <IconButton
                variant="outline"
                size="sm"
                aria-label={`Switch theme (current: ${themeMode})`}
                title={`Theme: ${themeMode}`}
                onClick={cycleTheme}
              >
                <Icon
                  name={themeMode === "dark" ? "moon" : themeMode === "light" ? "sun" : "sliders"}
                  size={16}
                />
              </IconButton>
            </div>
          </div>
        </header>

        <div className="docs-body">
          <aside className="docs-sidebar" aria-label="Documentation navigation">
            {NAV_GROUPS.map((group) => (
              <div key={group.title}>
                <div className="docs-nav-group-title">{group.title}</div>
                <nav style={{ display: "flex", flexDirection: "column", gap: "0.15rem" }}>
                  {group.items.map((item) => {
                    const active = pathname === item.href;
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className="docs-nav-link"
                        data-active={active}
                      >
                        <span>{item.label}</span>
                        {item.badge ? (
                          <Badge variant={active ? "primary" : "default"} size="sm">
                            {item.badge}
                          </Badge>
                        ) : null}
                      </Link>
                    );
                  })}
                </nav>
              </div>
            ))}
          </aside>

          <main style={{ minWidth: 0 }}>{children}</main>
        </div>

        <footer
          style={{
            borderTop: "1px solid var(--fu-border)",
            padding: "1.75rem 1.25rem",
            color: "var(--fu-muted-foreground)",
            fontSize: "0.8125rem",
          }}
        >
          <div
            style={{
              maxWidth: "82rem",
              margin: "0 auto",
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <span>FunaUI — Build beautifully. Interact naturally. Create without limits.</span>
            <span>MIT License · TypeScript + React + CSS Variables</span>
          </div>
        </footer>

        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Command Search</DialogTitle>
              <DialogDescription>Jump to components, lab experiments, icons, or tools.</DialogDescription>
            </DialogHeader>
            <Input
              placeholder="Type to search (e.g. Button, Magnetic, Knob, Playground)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              autoFocus
            />
            <div
              style={{
                marginTop: "0.75rem",
                maxHeight: "16rem",
                overflowY: "auto",
                display: "flex",
                flexDirection: "column",
                gap: "0.25rem",
              }}
            >
              {filteredSearch.length === 0 ? (
                <div style={{ padding: "1rem", textAlign: "center", color: "var(--fu-muted-foreground)", fontSize: "0.875rem" }}>
                  No matching pages found.
                </div>
              ) : (
                filteredSearch.map((item) => (
                  <button
                    key={item.href + item.title}
                    type="button"
                    onClick={() => {
                      setSearchOpen(false);
                      setQuery("");
                      router.push(item.href);
                    }}
                    className="fu-btn fu-btn--ghost fu-btn--sm"
                    style={{ justifyContent: "space-between", width: "100%", height: "2.35rem" }}
                  >
                    <span>{item.title}</span>
                    <Badge size="sm">{item.category}</Badge>
                  </button>
                ))
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </ToastProvider>
  );
}
