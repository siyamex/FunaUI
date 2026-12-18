import React from "react";
import { cn } from "@funaui/core";

export type CardTreatment = "default" | "editorial" | "monochrome" | "precision" | "luxury" | "glass";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  interactive?: boolean;
  treatment?: CardTreatment;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(function Card(
  { interactive = false, treatment = "default", className, ...props },
  ref,
) {
  return (
    <div
      ref={ref}
      className={cn(
        "fu-card",
        interactive && "fu-card--interactive",
        treatment !== "default" && `fu-card--treatment-${treatment}`,
        className,
      )}
      {...props}
    />
  );
});

export function CardHeader({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("fu-card__header", className)} {...props} />;
}

export function CardTitle({
  className,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return <h3 className={cn("fu-card__title", className)} {...props} />;
}

export function CardDescription({
  className,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return <p className={cn("fu-card__description", className)} {...props} />;
}

export function CardContent({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("fu-card__content", className)} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("fu-card__footer", className)} {...props} />;
}
