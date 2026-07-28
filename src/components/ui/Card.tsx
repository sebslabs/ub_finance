import * as React from "react";
import { cn } from "@/lib/utils";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: "flat" | "bordered" | "elevated" | "interactive";
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
  ({ className, variant = "bordered", ...props }, ref) => {
    const variantStyles = {
      flat: "bg-[var(--color-surface)] border-none",
      bordered: "bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)]",
      elevated: "bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-elevated)]",
      interactive: "bg-[var(--color-surface)] border border-[var(--color-border)] shadow-[var(--shadow-card)] hover:shadow-[var(--shadow-elevated)] hover:-translate-y-1 transition-all duration-200 cursor-pointer",
    };

    return (
      <div
        ref={ref}
        className={cn(
          "rounded-[var(--radius-card)] p-6 transition-all",
          variantStyles[variant],
          className
        )}
        {...props}
      />
    );
  }
);
Card.displayName = "Card";
