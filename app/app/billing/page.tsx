"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  Download,
  CreditCard,
  Sparkles,
  ArrowUpRight,
  Calendar,
  Receipt,
  Shield,
  TrendingUp,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { PageTransition } from "@/components/ui/page-transition";
import { useAuth } from "@/components/auth-provider";
import { mockInvoices, mockUsage, plans } from "@/lib/mock-data";
import { formatCurrency, formatDate, formatNumber } from "@/lib/format";
import { useLocalStore } from "@/lib/use-local-store";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { Plan } from "@/types";

export default function BillingPage() {
  const { user, updateUser } = useAuth();
  const [plan, setPlan] = useLocalStore<Plan>("oc_plan", user?.plan ?? "pro");
  const [showPlans, setShowPlans] = useState(false);
  const totalTokens = mockUsage.reduce(
    (s, u) => s + u.inputTokens + u.outputTokens,
    0,
  );
  const limit = 2_000_000;
  const pct = Math.min(100, (totalTokens / limit) * 100);
  const activePlan = plans.find((p) => p.id === plan) ?? plans[1];

  return (
    <PageTransition>
      <div className="mx-auto max-w-5xl space-y-6">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-text-1">
            Billing
          </h1>
          <p className="text-[14px] text-text-2">
            Plan, payment method and invoices.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          <Card className="relative overflow-hidden p-5 lg:col-span-2">
            <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-accent/15 blur-3xl" />
            <div className="relative flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div>
                <p className="text-[12px] font-medium text-text-2">Current plan</p>
                <h2 className="mt-1 text-[32px] font-semibold leading-none tracking-tight text-text-1">
                  {activePlan.name}
                </h2>
                <p className="mt-2 text-[14px] text-text-2">
                  {activePlan.description}
                </p>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-[28px] font-semibold tabular text-text-1">
                    {formatCurrency(activePlan.price)}
                  </span>
                  <span className="text-[13px] text-text-2">/ month</span>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:items-end">
                <Button
                  variant="primary"
                  iconRight={<ArrowUpRight className="h-3.5 w-3.5" />}
                  onClick={() => setShowPlans((v) => !v)}
                >
                  {showPlans ? "Hide plans" : "Change plan"}
                </Button>
                <p className="text-[11px] text-text-3">
                  Next charge on Dec 1, 2025
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="mb-2 flex items-center justify-between text-[12px]">
                <span className="text-text-2">Token usage this month</span>
                <span className="font-mono tabular text-text-1">
                  {formatNumber(totalTokens)} / {formatNumber(limit)}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                <motion.div
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
                />
              </div>
              <p className="mt-2 text-[11px] text-text-3">
                {pct.toFixed(0)}% used · Resets in 18 days
              </p>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-center gap-2">
              <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-gray-700 to-gray-900 text-white">
                <CreditCard className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[13px] font-semibold text-text-1">
                  Payment method
                </p>
                <p className="text-[11px] text-text-2">Visa ending in 4242</p>
              </div>
            </div>
            <div className="mt-4 rounded-[12px] bg-gradient-to-br from-gray-900 to-gray-700 p-4 text-white shadow-apple-lg">
              <p className="text-[10px] uppercase tracking-wider text-white/60">
                Avery Chen
              </p>
              <p className="mt-6 font-mono text-[15px] tracking-wider">
                •••• •••• •••• 4242
              </p>
              <div className="mt-4 flex items-center justify-between text-[10px] text-white/60">
                <span>EXP 09/27</span>
                <span>VISA</span>
              </div>
            </div>
            <Button
              variant="secondary"
              fullWidth
              className="mt-3"
              icon={<Sparkles className="h-3.5 w-3.5" />}
            >
              Update card
            </Button>
          </Card>
        </div>

        {showPlans && (
          <motion.div
            initial={{ opacity: 0, y: 8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: 8, height: 0 }}
            className="grid gap-3 md:grid-cols-3"
          >
            {plans.map((p) => {
              const active = p.id === plan;
              return (
                <Card
                  key={p.id}
                  className={cn(
                    "p-5 transition-all",
                    active && "ring-2 ring-accent",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[15px] font-semibold tracking-tight text-text-1">
                      {p.name}
                    </p>
                    {active && <Badge variant="accent">Current</Badge>}
                  </div>
                  <p className="mt-1 text-[12px] text-text-2">{p.description}</p>
                  <div className="mt-4 flex items-baseline gap-1">
                    <span className="text-[28px] font-semibold tabular text-text-1">
                      {formatCurrency(p.price)}
                    </span>
                    <span className="text-[12px] text-text-2">/ month</span>
                  </div>
                  <ul className="mt-4 space-y-1.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-[12px] text-text-2"
                      >
                        <Check className="mt-0.5 h-3 w-3 shrink-0 text-success" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Button
                    variant={active ? "ghost" : "primary"}
                    fullWidth
                    className="mt-4"
                    disabled={active}
                    onClick={() => {
                      setPlan(p.id);
                      updateUser({ plan: p.id });
                      toast(`Switched to ${p.name}`, "success");
                    }}
                  >
                    {active ? "Current plan" : `Switch to ${p.name}`}
                  </Button>
                </Card>
              );
            })}
          </motion.div>
        )}

        <Card>
          <div className="flex items-center justify-between p-5 pb-3">
            <div>
              <p className="text-[15px] font-semibold tracking-tight text-text-1">
                Invoice history
              </p>
              <p className="mt-0.5 text-[12px] text-text-2">
                {mockInvoices.length} invoices · {formatCurrency(mockInvoices.reduce((s, i) => s + i.amount, 0))} total
              </p>
            </div>
            <Button variant="ghost" size="sm" icon={<Download className="h-3.5 w-3.5" />}>
              Export all
            </Button>
          </div>
          <div className="overflow-x-auto px-5 pb-5">
            <table className="w-full text-left text-[13px]">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-text-3">
                  <th className="pb-2 font-medium">Invoice</th>
                  <th className="pb-2 font-medium">Date</th>
                  <th className="pb-2 font-medium">Plan</th>
                  <th className="pb-2 font-medium">Amount</th>
                  <th className="pb-2 font-medium">Status</th>
                  <th className="pb-2 text-right font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {mockInvoices.map((inv) => (
                  <tr
                    key={inv.id}
                    className="border-t border-hairline/30 transition-colors hover:bg-surface-2/50"
                  >
                    <td className="py-2.5 font-mono text-[12px] text-text-1">
                      {inv.number}
                    </td>
                    <td className="py-2.5 text-text-2">
                      {formatDate(inv.issuedAt)}
                    </td>
                    <td className="py-2.5 capitalize text-text-2">{inv.plan}</td>
                    <td className="py-2.5 tabular text-text-1">
                      {inv.amount === 0 ? "Free" : formatCurrency(inv.amount)}
                    </td>
                    <td className="py-2.5">
                      <Badge
                        variant={
                          inv.status === "paid"
                            ? "success"
                            : inv.status === "pending"
                              ? "warning"
                              : "danger"
                        }
                        size="sm"
                      >
                        {inv.status}
                      </Badge>
                    </td>
                    <td className="py-2.5 text-right">
                      <button
                        onClick={() => toast(`Downloading ${inv.number}.pdf`, "success")}
                        className="inline-flex h-7 items-center gap-1 rounded-[8px] px-2 text-[12px] font-medium text-accent hover:bg-accent/10"
                      >
                        <Download className="h-3 w-3" />
                        PDF
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>

        <Card className="p-5">
          <p className="text-[13px] font-semibold text-text-1">Billing details</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-2">
            {[
              { icon: Receipt, label: "Tax ID", value: "Not set" },
              { icon: Calendar, label: "Billing cycle", value: "Monthly" },
              { icon: TrendingUp, label: "Currency", value: "USD ($)" },
              { icon: Shield, label: "Receipts to", value: user?.email },
            ].map((it) => (
              <div
                key={it.label}
                className="flex items-center gap-3 rounded-[10px] bg-surface-2/40 p-3"
              >
                <div className="grid h-8 w-8 place-items-center rounded-[8px] bg-surface-2 text-text-2">
                  <it.icon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-text-3">
                    {it.label}
                  </p>
                  <p className="text-[13px] font-medium text-text-1">
                    {it.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PageTransition>
  );
}
