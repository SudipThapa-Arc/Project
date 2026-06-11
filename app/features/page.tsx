"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { Reveal } from "@/components/landing/reveal";

const deepFeatures = [
  {
    title: "Code History",
    body: "Every prompt, every response, every file you ever touched — indexed, searchable, and one click away. Filter by model, status, project, or date range. Click any session to see the full diff and token breakdown.",
    points: [
      "Full-text search across prompts and responses",
      "Group by day, week, or project",
      "Filter by model, status, file, or date",
      "Inspect token usage per session",
    ],
    icon: "📚",
  },
  {
    title: "Token Analytics",
    body: "Real-time charts that turn your AI usage into a story. See when you spike, which models dominate, and how close you are to your monthly cap.",
    points: [
      "30-day rolling area chart",
      "Per-model donut breakdown",
      "Input vs output split",
      "Cost estimates in USD",
    ],
    icon: "📊",
  },
  {
    title: "Device Management",
    body: "Every place you've ever signed in, with city-level location and last-active timestamps. See something suspicious? Revoke it in one tap.",
    points: [
      "Active session list with device icons",
      "City, IP, OS and browser",
      "One-click revoke",
      "Trust badges for known devices",
    ],
    icon: "📱",
  },
  {
    title: "Billing & Invoices",
    body: "One plan, one price, no surprise charges. View, download, and email every invoice. Upgrade or cancel any time, right from settings.",
    points: [
      "Plan usage meter",
      "Full invoice history",
      "Downloadable PDF receipts",
      "Apple Pay and ACH support",
    ],
    icon: "💳",
  },
  {
    title: "API Keys",
    body: "Create scoped keys for your CLI, CI, and integrations. Set granular permissions and rotate any time. We never log key contents.",
    points: [
      "Granular scopes (read, chat, completions)",
      "Show-once key reveal",
      "Per-key usage tracking",
      "One-click rotate",
    ],
    icon: "🔑",
  },
  {
    title: "Privacy & Security",
    body: "Your code is yours. End-to-end encrypted in transit and at rest. SOC 2 Type II. GDPR & CCPA compliant. Zero training on your data.",
    points: [
      "End-to-end encryption",
      "SOC 2 Type II",
      "GDPR & CCPA compliant",
      "Zero data retention for inference",
    ],
    icon: "🔒",
  },
];

export default function FeaturesPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="relative pt-16 pb-12">
        <div className="absolute inset-0 -z-10 mesh-bg" />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-accent">
              Features
            </p>
            <h1 className="mt-2 text-[44px] font-semibold leading-tight tracking-tight text-text-1 sm:text-[56px]">
              The whole toolkit.
              <br />
              <span className="gradient-text">Beautifully focused.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[16px] text-text-2">
              Six pillars. One calm interface. Built for developers who'd
              rather ship than fiddle with dashboards.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-12">
        <div className="mx-auto max-w-6xl px-6">
          {deepFeatures.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.05}>
              <div
                className={`mb-12 grid items-center gap-12 ${
                  i % 2 === 1 ? "md:grid-flow-col-dense" : ""
                } md:grid-cols-2`}
              >
                <div className={i % 2 === 1 ? "md:col-start-2" : ""}>
                  <p className="text-5xl">{f.icon}</p>
                  <h2 className="mt-4 text-[32px] font-semibold tracking-tight text-text-1 sm:text-[40px]">
                    {f.title}
                  </h2>
                  <p className="mt-3 text-[15px] leading-relaxed text-text-2">
                    {f.body}
                  </p>
                  <ul className="mt-6 space-y-2">
                    {f.points.map((p) => (
                      <li
                        key={p}
                        className="flex items-start gap-2 text-[14px] text-text-1"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div
                  className={`${i % 2 === 1 ? "md:col-start-1 md:row-start-1" : ""} relative`}
                >
                  <div className="absolute -inset-2 rounded-apple-xl bg-gradient-to-br from-accent/15 to-purple-500/15 blur-2xl" />
                  <div className="relative rounded-apple-xl bg-surface hairline p-6 shadow-apple-lg">
                    <div className="flex items-center gap-1.5 border-b border-hairline/40 pb-3">
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
                      <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
                      <span className="ml-3 text-[11px] font-medium text-text-3">
                        {f.title.toLowerCase().replace(/\s+/g, "-")}.app
                      </span>
                    </div>
                    <FeatureMock variant={i} />
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <Reveal>
            <Link
              href="/signin"
              className="inline-flex h-12 items-center gap-2 rounded-full bg-text-1 px-6 text-[15px] font-medium text-bg shadow-apple-lg hover:scale-[1.02] transition-transform"
            >
              Try opencode free
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

function FeatureMock({ variant }: { variant: number }) {
  if (variant === 0) {
    return (
      <div className="space-y-2 pt-4">
        {[
          { f: "Button.tsx", m: "Claude 3.5", t: "12m ago" },
          { f: "auth.ts", m: "GPT-4o", t: "34m ago" },
          { f: "route.ts", m: "Claude 3.5", t: "1h ago" },
          { f: "format.ts", m: "GPT-4o mini", t: "2h ago" },
        ].map((r) => (
          <div
            key={r.f}
            className="flex items-center gap-2 rounded-[8px] bg-surface-2/60 px-3 py-2 text-[12px]"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success" />
            <span className="flex-1 font-mono text-text-1">{r.f}</span>
            <span className="text-text-3">{r.m}</span>
            <span className="text-text-3">{r.t}</span>
          </div>
        ))}
      </div>
    );
  }
  if (variant === 1) {
    return (
      <div className="pt-4">
        <svg viewBox="0 0 320 100" className="h-28 w-full">
          <defs>
            <linearGradient id="fm1" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#007AFF" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#007AFF" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0,80 C40,50 80,70 120,55 C160,40 200,60 240,30 C280,10 320,25 320,25 L320,100 L0,100 Z"
            fill="url(#fm1)"
          />
          <path
            d="M0,80 C40,50 80,70 120,55 C160,40 200,60 240,30 C280,10 320,25 320,25"
            stroke="#007AFF"
            strokeWidth="2"
            fill="none"
          />
        </svg>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            { l: "Claude", v: "42%" },
            { l: "GPT-4o", v: "28%" },
            { l: "Gemini", v: "9%" },
          ].map((k) => (
            <div
              key={k.l}
              className="rounded-[8px] bg-surface-2/60 p-2 text-center"
            >
              <p className="text-[10px] uppercase tracking-wider text-text-3">
                {k.l}
              </p>
              <p className="text-[14px] font-semibold tabular text-text-1">
                {k.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (variant === 2) {
    return (
      <div className="space-y-2 pt-4">
        {["MacBook Pro", "iPhone 15 Pro", "ThinkPad X1"].map((d, i) => (
          <div
            key={d}
            className="flex items-center gap-3 rounded-[8px] bg-surface-2/60 p-2.5"
          >
            <div className="grid h-8 w-8 place-items-center rounded-[8px] bg-gradient-to-br from-blue-500 to-purple-500 text-white">
              💻
            </div>
            <div className="flex-1">
              <p className="text-[12px] font-semibold text-text-1">{d}</p>
              <p className="text-[10px] text-text-2">
                {i === 0 ? "San Francisco · 3m ago" : i === 1 ? "San Francisco · 6h ago" : "Austin · 2d ago"}
              </p>
            </div>
            {i === 0 && (
              <span className="rounded-full bg-success/15 px-2 py-0.5 text-[9px] font-semibold text-success">
                THIS
              </span>
            )}
          </div>
        ))}
      </div>
    );
  }
  if (variant === 3) {
    return (
      <div className="pt-4">
        <div className="rounded-[10px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 p-4 hairline">
          <p className="text-[11px] uppercase tracking-wider text-text-3">
            Current plan
          </p>
          <p className="mt-1 text-[20px] font-semibold text-text-1">Pro</p>
          <p className="text-[11px] text-text-2">$20/month</p>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full w-[62%] rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />
          </div>
          <p className="mt-2 text-[10px] text-text-3">62% of monthly limit used</p>
        </div>
      </div>
    );
  }
  if (variant === 4) {
    return (
      <div className="space-y-2 pt-4">
        {[
          { n: "Local CLI", p: "sk-oc-a8f2…" },
          { n: "CI Pipeline", p: "sk-oc-19bc…" },
          { n: "Zapier", p: "sk-oc-4e7d…" },
        ].map((k) => (
          <div
            key={k.n}
            className="flex items-center gap-2 rounded-[8px] bg-surface-2/60 px-3 py-2"
          >
            <span className="flex-1 text-[12px] font-medium text-text-1">
              {k.n}
            </span>
            <span className="font-mono text-[11px] text-text-2">{k.p}</span>
            <span className="text-[10px] text-success">● active</span>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="pt-4">
      <div className="grid grid-cols-2 gap-3">
        {[
          { l: "End-to-end", v: "AES-256" },
          { l: "Compliance", v: "SOC 2 II" },
          { l: "Privacy", v: "GDPR ✓" },
          { l: "Training", v: "Opt-out" },
        ].map((k) => (
          <div
            key={k.l}
            className="rounded-[10px] bg-surface-2/60 p-3"
          >
            <p className="text-[10px] uppercase tracking-wider text-text-3">
              {k.l}
            </p>
            <p className="mt-1 text-[16px] font-semibold tabular text-text-1">
              {k.v}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
