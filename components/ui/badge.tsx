import { cn } from "@/lib/utils";
import { type HTMLAttributes } from "react";

type Variant = "default" | "accent" | "success" | "warning" | "danger" | "outline";
type Size = "sm" | "md";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: Variant;
  size?: Size;
}

const variants: Record<Variant, string> = {
  default: "bg-surface-2 text-text-2",
  accent: "bg-accent/12 text-accent",
  success: "bg-success/12 text-success",
  warning: "bg-warning/15 text-warning",
  danger: "bg-danger/12 text-danger",
  outline: "bg-transparent text-text-2 hairline",
};

const sizes: Record<Size, string> = {
  sm: "h-5 px-1.5 text-[10px]",
  md: "h-6 px-2 text-[11px]",
};

export function Badge({
  variant = "default",
  size = "md",
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full font-medium uppercase tracking-wide",
        variants[variant],
        sizes[size],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  );
}
