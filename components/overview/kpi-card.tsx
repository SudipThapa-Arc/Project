"use client";

import { motion } from "framer-motion";
import { useCountUp } from "@/lib/use-count-up";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ArrowDownRight, ArrowUpRight, type LucideIcon } from "lucide-react";

export function KpiCard({
  label,
  value,
  format = "number",
  unit,
  delta,
  spark,
  icon: Icon,
  delay = 0,
}: {
  label: string;
  value: number;
  format?: "number" | "compact" | "duration";
  unit?: string;
  delta?: { value: number; positive: boolean };
  spark: number[];
  icon: LucideIcon;
  delay?: number;
}) {
  const animated = useCountUp(value, 1100);

  const formatted = (() => {
    if (format === "compact")
      return new Intl.NumberFormat("en-US", {
        notation: "compact",
        maximumFractionDigits: 1,
      }).format(animated);
    if (format === "duration") {
      if (animated < 1) return `${(animated * 1000).toFixed(0)}ms`;
      return `${animated.toFixed(1)}s`;
    }
    return new Intl.NumberFormat("en-US").format(Math.round(animated));
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ y: -2 }}
    >
      <Card className="p-5">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-[12px] font-medium text-text-2">{label}</p>
            <p className="mt-1.5 text-[28px] font-semibold leading-none tracking-tight text-text-1 tabular">
              {formatted}
              {unit && (
                <span className="ml-1 text-[14px] font-medium text-text-2">
                  {unit}
                </span>
              )}
            </p>
            {delta && (
              <p
                className={cn(
                  "mt-1.5 inline-flex items-center gap-0.5 text-[11px] font-medium",
                  delta.positive ? "text-success" : "text-danger",
                )}
              >
                {delta.positive ? (
                  <ArrowUpRight className="h-3 w-3" />
                ) : (
                  <ArrowDownRight className="h-3 w-3" />
                )}
                {Math.abs(delta.value)}% vs last week
              </p>
            )}
          </div>
          <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-surface-2 text-text-2">
            <Icon className="h-4 w-4" />
          </div>
        </div>
        <Sparkline data={spark} />
      </Card>
    </motion.div>
  );
}

function Sparkline({ data }: { data: number[] }) {
  const w = 100;
  const h = 28;
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const step = w / (data.length - 1);
  const points = data
    .map((v, i) => `${i * step},${h - ((v - min) / range) * h}`)
    .join(" ");
  const linePath = `M ${data
    .map((v, i) => `${i === 0 ? "" : "L "}${i * step},${h - ((v - min) / range) * h}`)
    .join(" ")}`;
  const areaPath = `${linePath} L ${w},${h} L 0,${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      className="mt-3 h-7 w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="spark-grad" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity="0.25" />
          <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity="0" />
        </linearGradient>
      </defs>
      <motion.path
        d={areaPath}
        fill="url(#spark-grad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.4 }}
      />
      <motion.path
        d={linePath}
        fill="none"
        stroke="rgb(var(--accent))"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
      />
    </svg>
  );
}
