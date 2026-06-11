"use client";

import { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Search, X, Calendar, Filter, FileCode, Cpu, ChevronRight, Copy, RotateCcw, Sparkles, CheckCircle2, AlertCircle, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockSessions } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { dayLabel, formatNumber, formatRelative, formatTime } from "@/lib/format";
import { useLocalStore } from "@/lib/use-local-store";
import { toast } from "@/components/ui/toast";
import type { Model, Session, SessionStatus } from "@/types";

const modelColors: Record<string, string> = {
  "claude-3.5-sonnet": "from-orange-400 to-rose-500",
  "claude-3-opus": "from-rose-400 to-pink-500",
  "gpt-4o": "from-emerald-400 to-green-500",
  "gpt-4o-mini": "from-green-400 to-emerald-500",
  "gemini-1.5-pro": "from-blue-400 to-cyan-500",
  "o1-preview": "from-purple-400 to-violet-500",
};

export default function HistoryPage() {
  return (
    <Suspense fallback={null}>
      <HistoryContent />
    </Suspense>
  );
}

function HistoryContent() {
  const router = useRouter();
  const search = useSearchParams();
  const activeId = search.get("id");
  const [query, setQuery] = useState("");
  const [modelFilter, setModelFilter] = useState<Model | "all">("all");
  const [statusFilter, setStatusFilter] = useState<SessionStatus | "all">("all");
  const [bookmarks, setBookmarks] = useLocalStore<string[]>("oc_bookmarks", []);

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return mockSessions.filter((s) => {
      if (modelFilter !== "all" && s.model !== modelFilter) return false;
      if (statusFilter !== "all" && s.status !== statusFilter) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.filePath.toLowerCase().includes(q) ||
        s.prompt.toLowerCase().includes(q) ||
        s.project.toLowerCase().includes(q)
      );
    });
  }, [query, modelFilter, statusFilter]);

  const groups = useMemo(() => {
    const map: Record<string, Session[]> = {};
    for (const s of filtered) {
      const key = dayLabel(s.createdAt);
      if (!map[key]) map[key] = [];
      map[key].push(s);
    }
    return map;
  }, [filtered]);

  const active = useMemo(
    () => mockSessions.find((s) => s.id === activeId),
    [activeId],
  );

  return (
    <div className="mx-auto max-w-6xl">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-3" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search prompts, files, projects…"
            className="h-10 pl-9 text-[14px]"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-2 top-1/2 -translate-y-1/2 grid h-6 w-6 place-items-center rounded-full bg-surface-2 text-text-3 hover:bg-surface-3"
            >
              <X className="h-3 w-3" />
            </button>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <FilterDropdown
            icon={<Cpu className="h-3.5 w-3.5" />}
            label="Model"
            value={modelFilter}
            onChange={(v) => setModelFilter(v as Model | "all")}
            options={[
              { id: "all", label: "All models" },
              { id: "claude-3.5-sonnet", label: "Claude 3.5 Sonnet" },
              { id: "gpt-4o", label: "GPT-4o" },
              { id: "claude-3-opus", label: "Claude 3 Opus" },
              { id: "gemini-1.5-pro", label: "Gemini 1.5 Pro" },
              { id: "gpt-4o-mini", label: "GPT-4o mini" },
            ]}
          />
          <FilterDropdown
            icon={<CheckCircle2 className="h-3.5 w-3.5" />}
            label="Status"
            value={statusFilter}
            onChange={(v) => setStatusFilter(v as SessionStatus | "all")}
            options={[
              { id: "all", label: "Any status" },
              { id: "success", label: "Success" },
              { id: "error", label: "Error" },
              { id: "aborted", label: "Aborted" },
            ]}
          />
        </div>
      </div>

      <div className="mb-3 flex items-center justify-between text-[12px] text-text-2">
        <p>
          {filtered.length} session{filtered.length !== 1 && "s"} ·{" "}
          {formatNumber(
            filtered.reduce((s, x) => s + x.inputTokens + x.outputTokens, 0),
          )}{" "}
          tokens
        </p>
        {(query || modelFilter !== "all" || statusFilter !== "all") && (
          <button
            onClick={() => {
              setQuery("");
              setModelFilter("all");
              setStatusFilter("all");
            }}
            className="text-accent hover:underline"
          >
            Clear filters
          </button>
        )}
      </div>

      {Object.keys(groups).length === 0 ? (
        <Card className="grid place-items-center p-12 text-center">
          <Search className="h-8 w-8 text-text-3" />
          <p className="mt-3 text-[14px] font-semibold text-text-1">
            No sessions found
          </p>
          <p className="mt-1 text-[12px] text-text-2">
            Try a different search or clear the filters.
          </p>
        </Card>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([day, items]) => (
            <div key={day}>
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-text-3">
                {day}
              </p>
              <Card className="overflow-hidden p-1">
                {items.map((s, i) => (
                  <SessionRow
                    key={s.id}
                    session={s}
                    index={i}
                    bookmarked={bookmarks.includes(s.id)}
                    onBookmark={() =>
                      setBookmarks((prev) =>
                        prev.includes(s.id)
                          ? prev.filter((id) => id !== s.id)
                          : [...prev, s.id],
                      )
                    }
                    onOpen={() => router.push(`/app/history?id=${s.id}`)}
                  />
                ))}
              </Card>
            </div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {active && <SessionDrawer session={active} onClose={() => router.push("/app/history")} />}
      </AnimatePresence>
    </div>
  );
}

function SessionRow({
  session: s,
  index,
  bookmarked,
  onBookmark,
  onOpen,
}: {
  session: Session;
  index: number;
  bookmarked: boolean;
  onBookmark: () => void;
  onOpen: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 4 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.02 }}
      onClick={onOpen}
      className="group flex w-full items-center gap-3 rounded-[12px] p-3 text-left transition-colors hover:bg-surface-2"
    >
      <div
        className={cn(
          "grid h-9 w-9 shrink-0 place-items-center rounded-[10px] bg-gradient-to-br text-white text-[10px] font-bold",
          modelColors[s.model] ?? "from-gray-400 to-gray-500",
        )}
      >
        {s.model.split("-")[0].slice(0, 3).toUpperCase()}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <p className="truncate text-[14px] font-medium text-text-1">
            {s.title}
          </p>
          {s.status === "error" && (
            <Badge variant="danger" size="sm">
              error
            </Badge>
          )}
          {s.status === "aborted" && (
            <Badge variant="warning" size="sm">
              aborted
            </Badge>
          )}
        </div>
        <p className="mt-1 flex items-center gap-2 text-[12px] text-text-2">
          <FileCode className="h-3 w-3" />
          <span className="truncate font-mono">{s.filePath}</span>
          <span className="text-text-3">·</span>
          <span className="truncate">{s.project}</span>
        </p>
      </div>
      <div className="hidden items-center gap-3 sm:flex">
        <span className="text-[11px] text-text-2 tabular">
          {formatNumber(s.inputTokens + s.outputTokens)} tok
        </span>
        <span className="text-[11px] text-text-3 tabular">
          {formatTime(s.createdAt)}
        </span>
      </div>
      <button
        onClick={(e) => {
          e.stopPropagation();
          onBookmark();
        }}
        className={cn(
          "grid h-7 w-7 place-items-center rounded-full transition-colors",
          bookmarked
            ? "bg-yellow-500/15 text-yellow-600"
            : "text-text-3 hover:bg-surface-2 hover:text-text-1",
        )}
      >
        <Sparkles className="h-3.5 w-3.5" />
      </button>
      <ChevronRight className="h-4 w-4 text-text-3 transition-transform group-hover:translate-x-0.5" />
    </motion.button>
  );
}

function SessionDrawer({
  session: s,
  onClose,
}: {
  session: Session;
  onClose: () => void;
}) {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      <motion.aside
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 400, damping: 36 }}
        className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-2xl overflow-y-auto bg-surface shadow-apple-lg"
      >
        <div className="sticky top-0 z-10 glass-strong border-b border-hairline/40">
          <div className="flex items-center gap-3 p-4">
            <div
              className={cn(
                "grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br text-white text-[11px] font-bold",
                modelColors[s.model] ?? "from-gray-400 to-gray-500",
              )}
            >
              {s.model.split("-")[0].slice(0, 3).toUpperCase()}
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-[15px] font-semibold tracking-tight">
                {s.title}
              </h2>
              <p className="text-[12px] text-text-2">
                {s.model} · {formatRelative(new Date(s.createdAt))}
              </p>
            </div>
            <button
              onClick={onClose}
              className="grid h-8 w-8 place-items-center rounded-full bg-surface-2 hover:bg-surface-3"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-5 p-5">
          <div className="grid grid-cols-3 gap-2">
            {[
              { l: "Input", v: formatNumber(s.inputTokens) },
              { l: "Output", v: formatNumber(s.outputTokens) },
              { l: "Duration", v: `${(s.durationMs / 1000).toFixed(1)}s` },
            ].map((k) => (
              <div
                key={k.l}
                className="rounded-[12px] bg-surface-2/60 p-3 text-center"
              >
                <p className="text-[10px] uppercase tracking-wider text-text-3">
                  {k.l}
                </p>
                <p className="mt-1 text-[18px] font-semibold tabular text-text-1">
                  {k.v}
                </p>
              </div>
            ))}
          </div>

          <Section title="Prompt" copy>
            <p className="text-[13px] leading-relaxed text-text-1">{s.prompt}</p>
          </Section>

          <Section title="Response" copy>
            <pre className="overflow-x-auto rounded-[10px] bg-surface-2 p-3 font-mono text-[12px] leading-relaxed text-text-1">
              {s.response}
            </pre>
          </Section>

          <Section title="Files touched" copy>
            <ul className="space-y-1.5">
              {s.filesTouched.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-2 rounded-[8px] bg-surface-2/60 px-3 py-2 font-mono text-[12px] text-text-1"
                >
                  <FileCode className="h-3 w-3 text-text-3" />
                  {f}
                </li>
              ))}
            </ul>
          </Section>

          <div className="flex flex-wrap gap-2 pt-2">
            <Button
              variant="primary"
              iconRight={<RotateCcw className="h-3.5 w-3.5" />}
              onClick={() => {
                toast("Session replayed in your editor", "success");
                onClose();
              }}
            >
              Replay
            </Button>
            <Button
              variant="secondary"
              icon={<Copy className="h-3.5 w-3.5" />}
              onClick={() => {
                navigator.clipboard.writeText(s.prompt);
                toast("Prompt copied to clipboard", "success");
              }}
            >
              Copy prompt
            </Button>
          </div>
        </div>
      </motion.aside>
    </>
  );
}

function Section({
  title,
  children,
  copy,
}: {
  title: string;
  children: React.ReactNode;
  copy?: boolean;
}) {
  return (
    <div>
      <div className="mb-2 flex items-center justify-between">
        <h3 className="text-[11px] font-semibold uppercase tracking-wider text-text-3">
          {title}
        </h3>
        {copy && (
          <button
            onClick={() => {
              navigator.clipboard.writeText(
                typeof children === "string" ? children : "",
              );
              toast("Copied", "success");
            }}
            className="text-[11px] text-text-2 hover:text-text-1"
          >
            <Copy className="h-3 w-3" />
          </button>
        )}
      </div>
      {children}
    </div>
  );
}

function FilterDropdown({
  icon,
  label,
  value,
  onChange,
  options,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  onChange: (v: string) => void;
  options: { id: string; label: string }[];
}) {
  const [open, setOpen] = useState(false);
  const active = options.find((o) => o.id === value);
  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          "inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-surface-2 hairline px-3 text-[13px] font-medium transition-colors hover:bg-surface-3",
          value !== "all" && "bg-accent/10 text-accent hairline",
        )}
      >
        {icon}
        {active?.id === "all" ? label : active?.label}
        <ChevronDown className="h-3 w-3" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-10"
              onClick={() => setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, y: -4, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.96 }}
              transition={{ duration: 0.12 }}
              className="absolute right-0 top-11 z-20 w-48 rounded-apple-lg bg-surface hairline shadow-apple-lg p-1"
            >
              {options.map((o) => (
                <button
                  key={o.id}
                  onClick={() => {
                    onChange(o.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-center rounded-[10px] px-2.5 py-1.5 text-left text-[13px] transition-colors hover:bg-surface-2",
                    value === o.id && "bg-accent/10 text-accent font-medium",
                  )}
                >
                  {o.label}
                </button>
              ))}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
