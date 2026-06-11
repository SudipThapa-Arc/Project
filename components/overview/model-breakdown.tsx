"use client";

import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { Card } from "@/components/ui/card";
import { formatCompact } from "@/lib/format";
import { motion } from "framer-motion";
import type { ModelUsage } from "@/types";

export function ModelBreakdown({ data }: { data: ModelUsage[] }) {
  const total = data.reduce((s, d) => s + d.tokens, 0);
  return (
    <Card className="flex h-full flex-col p-5">
      <div>
        <p className="text-[12px] font-medium text-text-2">Model breakdown</p>
        <p className="mt-1 text-[24px] font-semibold leading-none tracking-tight text-text-1 tabular">
          {formatCompact(total)}
        </p>
        <p className="mt-1 text-[11px] text-text-2">tokens · this month</p>
      </div>

      <div className="relative mt-2 h-44">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="tokens"
              innerRadius={50}
              outerRadius={75}
              paddingAngle={2}
              stroke="none"
              startAngle={90}
              endAngle={-270}
            >
              {data.map((d, i) => (
                <Cell key={i} fill={d.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 grid place-items-center">
          <div className="text-center">
            <p className="text-[10px] uppercase tracking-wider text-text-3">
              Models
            </p>
            <p className="text-[20px] font-semibold tabular text-text-1">
              {data.length}
            </p>
          </div>
        </div>
      </div>

      <ul className="mt-3 space-y-1.5">
        {data.slice(0, 5).map((d, i) => (
          <motion.li
            key={d.model}
            initial={{ opacity: 0, x: -4 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 + i * 0.05 }}
            className="flex items-center gap-2 text-[12px]"
          >
            <span
              className="h-2 w-2 shrink-0 rounded-full"
              style={{ background: d.color }}
            />
            <span className="flex-1 truncate text-text-2">{d.model}</span>
            <span className="font-mono tabular text-text-1">
              {(d.share * 100).toFixed(0)}%
            </span>
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}
