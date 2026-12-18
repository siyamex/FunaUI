"use client";

import React, { useCallback, useContext, useState } from "react";
import { cn, createId } from "@funaui/core";

export type ToastVariant = "info" | "success" | "warning" | "danger";

export interface ToastItem {
  id: string;
  title: string;
  description?: string;
  variant?: ToastVariant;
}

interface ToastContextValue {
  toast: (item: Omit<ToastItem, "id"> & { durationMs?: number }) => void;
  dismiss: (id: string) => void;
}

const ToastContext = React.createContext<ToastContextValue | null>(null);

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);

  const dismiss = useCallback((id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const toast = useCallback(
    ({ durationMs = 3800, ...item }: Omit<ToastItem, "id"> & { durationMs?: number }) => {
      const id = createId("toast");
      setItems((prev) => [...prev, { ...item, id }]);
      if (durationMs > 0) {
        window.setTimeout(() => dismiss(id), durationMs);
      }
    },
    [dismiss],
  );

  return (
    <ToastContext.Provider value={{ toast, dismiss }}>
      {children}
      <div className="fu-toast-viewport" aria-live="polite" aria-atomic="true">
        {items.map((item) => (
          <div
            key={item.id}
            role="status"
            className={cn("fu-toast", `fu-toast--${item.variant ?? "info"}`)}
          >
            <div>
              <div style={{ fontWeight: 600, fontSize: "0.875rem" }}>{item.title}</div>
              {item.description ? (
                <div
                  style={{
                    fontSize: "0.8125rem",
                    color: "var(--fu-muted-foreground)",
                    marginTop: "0.2rem",
                  }}
                >
                  {item.description}
                </div>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dismiss(item.id)}
              aria-label="Dismiss notification"
              style={{
                background: "transparent",
                border: "none",
                color: "var(--fu-muted-foreground)",
                cursor: "pointer",
                padding: "0.2rem",
                lineHeight: 1,
              }}
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return ctx;
}
