import React from "react";
import { cn } from "@funaui/core";

export interface LogoTraceLoaderProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  label?: string;
}

export function LogoTraceLoader({
  size = 44,
  label = "Loading FunaUI",
  className,
  ...props
}: LogoTraceLoaderProps) {
  return (
    <svg
      role="status"
      aria-label={label}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      className={cn("fu-logo-trace-loader", className)}
      {...props}
    >
      <style>{`
        @keyframes fu-trace {
          0% { stroke-dashoffset: 140; opacity: 0.35; }
          50% { stroke-dashoffset: 0; opacity: 1; }
          100% { stroke-dashoffset: -140; opacity: 0.35; }
        }
        .fu-trace-path {
          stroke-dasharray: 140;
          animation: fu-trace 1.8s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }
      `}</style>
      <rect
        x="6"
        y="6"
        width="36"
        height="36"
        rx="10"
        stroke="var(--fu-border-strong)"
        strokeWidth="2.5"
      />
      <path
        className="fu-trace-path"
        d="M16 32V16h16M16 24h11"
        stroke="var(--fu-primary)"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
