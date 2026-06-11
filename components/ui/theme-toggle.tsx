"use client";

import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const current = mounted ? resolvedTheme : "light";
  const isDark = current === "dark";

  return (
    <button
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label="Toggle theme"
      className="relative grid h-9 w-9 place-items-center rounded-full bg-surface-2 hairline hover:bg-surface-3 transition-colors"
    >
      <motion.span
        key={current}
        initial={{ scale: 0.5, opacity: 0, rotate: -90 }}
        animate={{ scale: 1, opacity: 1, rotate: 0 }}
        exit={{ scale: 0.5, opacity: 0, rotate: 90 }}
        transition={{ type: "spring", stiffness: 500, damping: 24 }}
        className="absolute"
      >
        {isDark ? (
          <Moon className="h-4 w-4 text-text-1" />
        ) : (
          <Sun className="h-4 w-4 text-text-1" />
        )}
      </motion.span>
    </button>
  );
}
