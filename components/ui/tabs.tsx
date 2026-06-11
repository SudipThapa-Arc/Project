"use client";

import { cn } from "@/lib/utils";

export function Tabs({
  tabs,
  active,
  onChange,
  className,
}: {
  tabs: { id: string; label: string; count?: number }[];
  active: string;
  onChange: (id: string) => void;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "inline-flex items-center gap-1 rounded-full bg-surface-2 p-1 hairline",
        className,
      )}
    >
      {tabs.map((t) => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          className={cn(
            "relative rounded-full px-3 h-7 text-[12px] font-medium transition-colors",
            active === t.id ? "text-text-1" : "text-text-2 hover:text-text-1",
          )}
        >
          {active === t.id && (
            <span className="absolute inset-0 rounded-full bg-surface shadow-sm hairline" />
          )}
          <span className="relative inline-flex items-center gap-1.5">
            {t.label}
            {typeof t.count === "number" && (
              <span
                className={cn(
                  "tabular rounded-full px-1.5 text-[10px] font-semibold",
                  active === t.id
                    ? "bg-accent/15 text-accent"
                    : "bg-surface-3 text-text-2",
                )}
              >
                {t.count}
              </span>
            )}
          </span>
        </button>
      ))}
    </div>
  );
}
