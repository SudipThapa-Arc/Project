"use client";

import { forwardRef, type InputHTMLAttributes, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, icon, iconRight, ...rest }, ref) => (
    <div className="relative w-full">
      {icon && (
        <div className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-text-3">
          {icon}
        </div>
      )}
      <input
        ref={ref}
        className={cn(
          "h-9 w-full rounded-[10px] bg-surface-2 hairline px-3 text-[13px] text-text-1 placeholder:text-text-3 transition-all",
          "focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15",
          icon && "pl-9",
          iconRight && "pr-9",
          className,
        )}
        {...rest}
      />
      {iconRight && (
        <div className="absolute right-3 top-1/2 -translate-y-1/2 text-text-3">
          {iconRight}
        </div>
      )}
    </div>
  ),
);
Input.displayName = "Input";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, ...rest }, ref) => (
    <textarea
      ref={ref}
      className={cn(
        "min-h-[80px] w-full rounded-[10px] bg-surface-2 hairline px-3 py-2 text-[13px] text-text-1 placeholder:text-text-3 transition-all",
        "focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15",
        className,
      )}
      {...rest}
    />
  ),
);
Textarea.displayName = "Textarea";
