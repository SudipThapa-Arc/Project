"use client";

import { motion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";
import { cn } from "@/lib/utils";

export type ToastType = "success" | "error" | "info";

interface ToastItem {
  id: string;
  message: string;
  type: ToastType;
}

let push: ((m: string, t?: ToastType) => void) | null = null;
export function toast(message: string, type: ToastType = "info") {
  push?.(message, type);
}

export function ToastHost() {
  const [items, setItems] = useState<ToastItem[]>([]);

  useEffect(() => {
    push = (message, type = "info") => {
      const id = Math.random().toString(36).slice(2);
      setItems((prev) => [...prev, { id, message, type }]);
      setTimeout(() => {
        setItems((prev) => prev.filter((i) => i.id !== id));
      }, 3200);
    };
    return () => {
      push = null;
    };
  }, []);

  return (
    <div className="pointer-events-none fixed bottom-6 left-1/2 z-50 -translate-x-1/2 space-y-2">
      {items.map((item) => {
        const Icon =
          item.type === "success"
            ? CheckCircle2
            : item.type === "error"
              ? AlertCircle
              : Info;
        return (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className={cn(
              "pointer-events-auto flex items-center gap-2.5 rounded-full bg-surface-1 px-4 py-2 shadow-apple-lg hairline",
              "text-[13px] font-medium",
            )}
            style={{ background: "rgb(var(--surface) / 0.96)" }}
          >
            <Icon
              className={cn(
                "h-4 w-4",
                item.type === "success" && "text-success",
                item.type === "error" && "text-danger",
                item.type === "info" && "text-accent",
              )}
            />
            <span className="text-text-1">{item.message}</span>
          </motion.div>
        );
      })}
    </div>
  );
}

export function ToastShell({ children }: { children: ReactNode }) {
  return (
    <>
      {children}
      <ToastHost />
    </>
  );
}
