"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Badge,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  Input,
  ToastProvider,
} from "@funaui/react";
import { Icon } from "@funaui/icons";

type ThemeMode = "light" | "dark" | "system";

const DOCK_ITEMS = [
  { label: "Home", href: "/", icon: "home" },
  { label: "Components", href: "/components", icon: "layers" },
  { label: "Lab", href: "/lab", icon: "sparkle" },
  { label: "Templates", href: "/templates", icon: "code" },
  { label: "Icons", href: "/icons", icon: "zap" },
  { label: "Studio", href: "/themes", icon: "palette" },
  { label: "Playground", href: "/playground", icon: "sliders" },
];

const SEARCH_ENTRIES = [
  { title: "Overview", href: "/", category: "Gallery" },
  { title: "Component Gallery (520+)", href: "/components", category: "Components" },
  { title: "Experimental Lab (9)", href: "/lab", category: "Lab" },
  { title: "Dashboard Templates (54)", href: "/templates", category: "Templates" },
  { title: "Icon Explorer (1,000+)", href: "/icons", category: "Icons" },
  { title: "Motion Primitives & Presets", href: "/motion", category: "Motion" },
  { title: "Interactive Playground", href: "/playground", category: "Tool" },
  { title: "Theme Studio & Tokens", href: "/themes", category: "Studio" },
  { title: "FunaUI CLI", href: "/cli", category: "Tool" },
];

export function DocsShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const [themeMode, setThemeMode] = useState<ThemeMode>("system");
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    const saved = (localStorage.getItem("fu-theme") as ThemeMode | null) ?? "system";
    setThemeMode(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) {
      localStorage.setItem("fu-theme", themeMode);
    }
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
  }, [themeMode, hydrated]);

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

  const filteredSearch = SEARCH_ENTRIES.filter(
    (entry) =>
      entry.title.toLowerCase().includes(query.toLowerCase()) ||
      entry.category.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <ToastProvider>
      <div className="docs-shell">
        <main className="docs-main-container">{children}</main>

        {/* Floating Apple Liquid Glass Bottom Dock */}
        <div className="docs-floating-dock-wrap">
          <nav
            aria-label="Primary dock navigation"
            className="fu-glass docs-dock-nav"
          >
            {DOCK_ITEMS.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-label={item.label}
                  title={item.label}
                  style={{
                    height: "2.25rem",
                    padding: "0 0.65rem",
                    borderRadius: "9999px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "0.38rem",
                    fontSize: "0.78rem",
                    fontWeight: active ? 600 : 500,
                    backgroundColor: active ? "var(--fu-primary)" : "transparent",
                    color: active ? "var(--fu-primary-foreground)" : "var(--fu-foreground)",
                    transition: "background-color 150ms ease, color 150ms ease",
                    whiteSpace: "nowrap",
                    flexShrink: 0,
                  }}
                >
                  <Icon name={item.icon} size={15} />
                  <span className="docs-dock-label">{item.label}</span>
                </Link>
              );
            })}

            <span
              aria-hidden="true"
              style={{
                width: "1px",
                height: "1.25rem",
                backgroundColor: "var(--fu-border-strong)",
                margin: "0 0.2rem",
              }}
            />

            <button
              type="button"
              aria-label="Command search"
              title="Search (⌘K)"
              onClick={() => setSearchOpen(true)}
              style={{
                width: "2.25rem",
                height: "2.25rem",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "transparent",
                color: "var(--fu-foreground)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Icon name="search" size={15} />
            </button>

            <button
              type="button"
              aria-label={`Switch theme (current: ${themeMode})`}
              title={`Theme: ${themeMode}`}
              onClick={cycleTheme}
              style={{
                width: "2.25rem",
                height: "2.25rem",
                borderRadius: "9999px",
                border: "none",
                backgroundColor: "transparent",
                color: "var(--fu-foreground)",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                flexShrink: 0,
              }}
            >
              <Icon
                name={themeMode === "dark" ? "moon" : themeMode === "light" ? "sun" : "sparkle"}
                size={15}
              />
            </button>
          </nav>
        </div>

        <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Command Search</DialogTitle>
              <DialogDescription>Jump to components, lab specimens, templates, or tools.</DialogDescription>
            </DialogHeader>
            <Input
              placeholder="Search (e.g. Lab, Templates, Icons, Studio)..."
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
