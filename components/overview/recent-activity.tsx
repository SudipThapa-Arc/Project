"use client";

import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatRelative } from "@/lib/format";
import { ChevronRight, FileCode, AlertCircle, CheckCircle2 } from "lucide-react";
import type { Session } from "@/types";
import { motion } from "framer-motion";

const modelColors: Record<string, string> = {
  "claude-3.5-sonnet": "from-orange-400 to-rose-500",
  "claude-3-opus": "from-rose-400 to-pink-500",
  "gpt-4o": "from-emerald-400 to-green-500",
  "gpt-4o-mini": "from-green-400 to-emerald-500",
  "gemini-1.5-pro": "from-blue-400 to-cyan-500",
  "o1-preview": "from-purple-400 to-violet-500",
};

export function RecentActivity({ sessions }: { sessions: Session[] }) {
  const router = useRouter();
  return (
    <Card className="p-5">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[12px] font-medium text-text-2">Recent activity</p>
          <p className="mt-0.5 text-[15px] font-semibold tracking-tight text-text-1">
            Latest sessions
          </p>
        </div>
        <button
          onClick={() => router.push("/app/history")}
          className="text-[12px] font-medium text-accent hover:underline"
        >
          View all
        </button>
      </div>
      <ul className="mt-3 divide-y divide-hairline/30">
        {sessions.map((s, i) => (
          <motion.li
            key={s.id}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <button
              onClick={() => router.push(`/app/history?id=${s.id}`)}
              className="group flex w-full items-center gap-3 py-2.5 text-left transition-colors hover:bg-surface-2/40 -mx-2 px-2 rounded-[10px]"
            >
              <div
                className={`grid h-8 w-8 shrink-0 place-items-center rounded-[8px] bg-gradient-to-br ${
                  modelColors[s.model] ?? "from-gray-400 to-gray-500"
                } text-white text-[10px] font-semibold`}
              >
                {s.model.split("-")[0].slice(0, 3).toUpperCase()}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-[13px] font-medium text-text-1">
                  {s.title}
                </p>
                <p className="mt-0.5 flex items-center gap-2 text-[11px] text-text-2">
                  <FileCode className="h-3 w-3" />
                  <span className="truncate font-mono">{s.filePath}</span>
                </p>
              </div>
              <div className="hidden items-center gap-2 sm:flex">
                <span className="text-[11px] text-text-2 tabular">
                  {(s.inputTokens + s.outputTokens).toLocaleString()} tok
                </span>
                {s.status === "success" ? (
                  <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                ) : s.status === "error" ? (
                  <AlertCircle className="h-3.5 w-3.5 text-danger" />
                ) : (
                  <Badge variant="warning" size="sm">
                    aborted
                  </Badge>
                )}
              </div>
              <span className="hidden text-[11px] tabular text-text-3 sm:block">
                {formatRelative(new Date(s.createdAt))}
              </span>
              <ChevronRight className="h-3.5 w-3.5 text-text-3 transition-transform group-hover:translate-x-0.5" />
            </button>
          </motion.li>
        ))}
      </ul>
    </Card>
  );
}
