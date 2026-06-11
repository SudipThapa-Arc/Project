"use client";

import { cn } from "@/lib/utils";

export function Avatar({
  name,
  colorClass = "from-blue-500 to-purple-500",
  size = 32,
  className,
}: {
  name: string;
  colorClass?: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
  return (
    <div
      style={{ width: size, height: size, fontSize: size * 0.4 }}
      className={cn(
        "grid place-items-center rounded-full font-semibold text-white bg-gradient-to-br shadow-sm",
        colorClass,
        className,
      )}
    >
      {initials}
    </div>
  );
}
