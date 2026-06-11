"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card } from "@/components/ui/card";
import { formatCompact, formatDate } from "@/lib/format";
import { Tabs } from "@/components/ui/tabs";
import { useState } from "react";
import { motion } from "framer-motion";
import type { UsagePoint } from "@/types";

export function UsageChart({ data }: { data: UsagePoint[] }) {
  const [range, setRange] = useState("30d");

  const filtered = (() => {
    if (range === "7d") return data.slice(-7);
    if (range === "90d") return data;
    return data.slice(-30);
  })();

  const total = filtered.reduce(
    (s, p) => s + p.inputTokens + p.outputTokens,
    0,
  );
  const totalIn = filtered.reduce((s, p) => s + p.inputTokens, 0);
  const totalOut = filtered.reduce((s, p) => s + p.outputTokens, 0);

  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-[12px] font-medium text-text-2">Token usage</p>
          <p className="mt-1 text-[28px] font-semibold leading-none tracking-tight text-text-1 tabular">
            {formatCompact(total)}
          </p>
          <div className="mt-2 flex items-center gap-3 text-[11px] text-text-2">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-accent" />
              Input {formatCompact(totalIn)}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-purple-500" />
              Output {formatCompact(totalOut)}
            </span>
          </div>
        </div>
        <Tabs
          tabs={[
            { id: "7d", label: "7d" },
            { id: "30d", label: "30d" },
            { id: "90d", label: "90d" },
          ]}
          active={range}
          onChange={setRange}
        />
      </div>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-4 h-56"
      >
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={filtered} margin={{ top: 6, right: 0, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="in-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="rgb(var(--accent))" stopOpacity={0.35} />
                <stop offset="100%" stopColor="rgb(var(--accent))" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="out-grad" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#AF52DE" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#AF52DE" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="rgb(var(--hairline-rgb) / 0.08)"
              vertical={false}
            />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              fontSize={10}
              tickFormatter={(v) => formatDate(v)}
              stroke="rgb(var(--text-3))"
              minTickGap={24}
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              fontSize={10}
              tickFormatter={(v) => formatCompact(v)}
              stroke="rgb(var(--text-3))"
              width={40}
            />
            <Tooltip
              cursor={{ stroke: "rgb(var(--text-3))", strokeDasharray: "3 3" }}
              content={({ active, payload, label }) => {
                if (!active || !payload?.length) return null;
                return (
                  <div className="rounded-apple bg-surface hairline shadow-apple-lg p-2.5 text-[12px]">
                    <p className="font-medium text-text-1">
                      {new Date(label).toLocaleDateString("en-US", {
                        weekday: "short",
                        month: "short",
                        day: "numeric",
                      })}
                    </p>
                    {payload.map((p) => (
                      <p
                        key={p.dataKey}
                        className="mt-1 flex items-center gap-2 text-text-2"
                      >
                        <span
                          className="h-2 w-2 rounded-full"
                          style={{ background: p.color }}
                        />
                        <span className="capitalize">
                          {String(p.dataKey).replace("Tokens", "")}
                        </span>
                        <span className="ml-auto font-mono tabular text-text-1">
                          {formatCompact(Number(p.value))}
                        </span>
                      </p>
                    ))}
                  </div>
                );
              }}
            />
            <Area
              type="monotone"
              dataKey="inputTokens"
              stroke="rgb(var(--accent))"
              strokeWidth={2}
              fill="url(#in-grad)"
              animationDuration={1100}
            />
            <Area
              type="monotone"
              dataKey="outputTokens"
              stroke="#AF52DE"
              strokeWidth={2}
              fill="url(#out-grad)"
              animationDuration={1100}
            />
          </AreaChart>
        </ResponsiveContainer>
      </motion.div>
    </Card>
  );
}
