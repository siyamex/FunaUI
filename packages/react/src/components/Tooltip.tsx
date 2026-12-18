"use client";

import React, { useId, useState } from "react";
import { cn } from "@funaui/core";

export interface TooltipProps {
  content: React.ReactNode;
  children: React.ReactElement<React.HTMLAttributes<HTMLElement>>;
  className?: string;
}

export function Tooltip({ content, children, className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const tooltipId = useId();

  return (
    <span
      className="fu-tooltip-wrap"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
    >
      {React.cloneElement(children, {
        "aria-describedby": open ? tooltipId : undefined,
      })}
      {open ? (
        <span id={tooltipId} role="tooltip" className={cn("fu-tooltip", className)}>
          {content}
        </span>
      ) : null}
    </span>
  );
}
