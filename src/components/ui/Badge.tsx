import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "primary" | "secondary" | "accent" | "success" | "outline";
}

export const Badge: React.FC<BadgeProps> = ({
  className,
  variant = "primary",
  ...props
}) => {
  const variantStyles = {
    primary: "bg-[var(--color-primary)]/10 text-[var(--color-primary)] border-[var(--color-primary)]/20",
    secondary: "bg-[var(--color-secondary)]/10 text-[var(--color-secondary)] border-[var(--color-secondary)]/20",
    accent: "bg-[var(--color-accent)]/10 text-[var(--color-accent)] border-[var(--color-accent)]/20",
    success: "bg-[var(--color-success)]/10 text-[var(--color-success)] border-[var(--color-success)]/20",
    outline: "bg-transparent text-[var(--color-muted)] border-[var(--color-border)]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 text-xs font-bold rounded-full border tracking-wide uppercase",
        variantStyles[variant],
        className
      )}
      {...props}
    />
  );
};
