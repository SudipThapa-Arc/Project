"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export function Switch({
  checked,
  onChange,
  disabled,
  size = "md",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
  size?: "sm" | "md";
}) {
  const dims = size === "sm" ? "h-5 w-9" : "h-6 w-11";
  const knob =
    size === "sm"
      ? "h-4 w-4"
      : "h-5 w-5";
  const offset = size === "sm" ? (checked ? 16 : 2) : checked ? 22 : 2;
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative inline-flex shrink-0 cursor-pointer items-center rounded-full transition-colors duration-200 ease-apple",
        dims,
        checked ? "bg-success" : "bg-surface-3",
        disabled && "opacity-50 cursor-not-allowed",
      )}
    >
      <motion.span
        layout
        animate={{ x: offset }}
        transition={{ type: "spring", stiffness: 700, damping: 30 }}
        className={cn(
          "absolute top-0.5 left-0 grid place-items-center rounded-full bg-white shadow-sm",
          knob,
        )}
      />
    </button>
  );
}
