"use client";

import { PageTransition } from "@/components/ui/page-transition";
import { KpiCard } from "@/components/overview/kpi-card";
import { UsageChart } from "@/components/overview/usage-chart";
import { ModelBreakdown } from "@/components/overview/model-breakdown";
import { RecentActivity } from "@/components/overview/recent-activity";
import { Card } from "@/components/ui/card";
import { mockModelUsage, mockSessions, mockUsage } from "@/lib/mock-data";
import {
  Activity,
  Clock,
  Cpu,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useAuth } from "@/components/auth-provider";
import { useMemo } from "react";

export default function OverviewPage() {
  const { user } = useAuth();
  const recent = useMemo(() => mockSessions.slice(0, 6), []);
  const week = useMemo(() => mockSessions.slice(0, 7).length, []);
  const lastWeek = useMemo(() => mockSessions.slice(7, 14).length, []);

  return (
    <PageTransition>
      <div className="mx-auto max-w-6xl space-y-6">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[28px] font-semibold tracking-tight text-text-1">
              Good {greet()}, {user?.name?.split(" ")[0] ?? "there"}.
            </h1>
            <p className="text-[14px] text-text-2">
              Here's what you shipped this week.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-success/15 px-2.5 py-1 text-[11px] font-semibold text-success">
              ● All systems normal
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <KpiCard
            label="Sessions (7d)"
            value={week}
            delta={{ value: Math.round(((week - lastWeek) / lastWeek) * 100), positive: week >= lastWeek }}
            spark={mockUsage.slice(-7).map((u) => u.requests)}
            icon={Activity}
            delay={0}
          />
          <KpiCard
            label="Tokens used"
            value={mockUsage.reduce((s, u) => s + u.inputTokens + u.outputTokens, 0)}
            format="compact"
            delta={{ value: 12, positive: false }}
            spark={mockUsage.slice(-7).map((u) => u.inputTokens + u.outputTokens)}
            icon={Zap}
            delay={0.05}
          />
          <KpiCard
            label="Avg response time"
            value={3.4}
            format="duration"
            delta={{ value: 5, positive: true }}
            spark={[3.8, 3.6, 3.4, 3.2, 3.5, 3.1, 3.0]}
            icon={Clock}
            delay={0.1}
          />
          <KpiCard
            label="Active devices"
            value={4}
            spark={[2, 3, 3, 4, 4, 4, 4]}
            icon={Cpu}
            delay={0.15}
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <UsageChart data={mockUsage} />
          </div>
          <ModelBreakdown data={mockModelUsage} />
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentActivity sessions={recent} />
          </div>
          <Card className="flex flex-col p-5">
            <div className="flex items-center gap-2">
              <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-blue-500 to-purple-500 text-white">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[15px] font-semibold tracking-tight text-text-1">
                  Daily tip
                </p>
                <p className="text-[12px] text-text-2">
                  Make opencode yours
                </p>
              </div>
            </div>
            <div className="mt-4 space-y-3">
              {[
                {
                  icon: TrendingUp,
                  title: "Try a new model",
                  body: "Gemini 1.5 Pro is 38% cheaper this week.",
                },
                {
                  icon: Activity,
                  title: "Set up an API key",
                  body: "Use opencode in your CI for instant reviews.",
                },
                {
                  icon: Sparkles,
                  title: "Customize your dashboard",
                  body: "Drag widgets to make this space truly yours.",
                },
              ].map((t) => (
                <div
                  key={t.title}
                  className="rounded-[10px] bg-surface-2/50 p-3"
                >
                  <p className="text-[13px] font-medium text-text-1">{t.title}</p>
                  <p className="mt-0.5 text-[12px] text-text-2">{t.body}</p>
                </div>
              ))}
            </div>
            <div className="mt-auto pt-4">
              <button className="w-full rounded-[10px] bg-text-1 py-2 text-[13px] font-medium text-bg">
                Explore all tips
              </button>
            </div>
          </Card>
        </div>
      </div>
    </PageTransition>
  );
}

function greet() {
  const h = new Date().getHours();
  if (h < 5) return "evening";
  if (h < 12) return "morning";
  if (h < 18) return "afternoon";
  return "evening";
}
