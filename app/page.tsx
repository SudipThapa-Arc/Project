"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Zap, Shield, Code2, History, BarChart3, Cpu, Lock, Activity, Smartphone, CreditCard } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { Reveal } from "@/components/landing/reveal";

export default function LandingPage() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      <Navbar />

      {/* Hero */}
      <section className="relative pt-12 pb-24">
        <div className="absolute inset-0 -z-10 mesh-bg" />
        <motion.div
          aria-hidden
          className="absolute -top-32 left-1/2 -z-10 h-[480px] w-[800px] -translate-x-1/2 rounded-full bg-accent/15 blur-3xl"
          animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          aria-hidden
          className="absolute right-0 top-40 -z-10 h-72 w-72 rounded-full bg-pink-500/15 blur-3xl"
          animate={{ x: [0, -30, 0], y: [0, 20, 0] }}
          transition={{ duration: 14, repeat: Infinity }}
        />
        <motion.div
          aria-hidden
          className="absolute left-0 top-80 -z-10 h-72 w-72 rounded-full bg-cyan-500/15 blur-3xl"
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 18, repeat: Infinity }}
        />

        <div className="mx-auto max-w-5xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto inline-flex items-center gap-2 rounded-full bg-surface hairline px-3 py-1.5 text-[12px] font-medium text-text-2 shadow-apple"
          >
            <Sparkles className="h-3 w-3 text-accent" />
            v0.42 · Now with native Claude 3.5 Sonnet
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="mt-6 text-[44px] font-semibold leading-[1.05] tracking-tight text-text-1 sm:text-[64px] lg:text-[76px]"
          >
            Your code,
            <br />
            <span className="gradient-text">beautifully tracked.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mx-auto mt-5 max-w-2xl text-[18px] leading-relaxed text-text-2 sm:text-[19px]"
          >
            opencode is the calm, modern dashboard for the AI coding era.
            Track every prompt, monitor token usage, manage devices, and
            keep your entire workflow in one quiet place.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <Link
              href="/signin"
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-text-1 px-5 text-[14px] font-medium text-bg shadow-apple transition-transform hover:scale-[1.02] active:scale-95"
            >
              Start for free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <Link
              href="/features"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-surface hairline px-5 text-[14px] font-medium text-text-1 shadow-apple hover:bg-surface-2"
            >
              <Code2 className="h-4 w-4" />
              See it in action
            </Link>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
            className="mt-4 text-[12px] text-text-3"
          >
            Free forever for hobbyists · No credit card required
          </motion.p>

          {/* Hero product mock */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotateX: 12 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ delay: 0.4, duration: 0.9, ease: [0.4, 0, 0.2, 1] }}
            style={{ perspective: 1200 }}
            className="mt-16"
          >
            <HeroMock />
          </motion.div>
        </div>
      </section>

      {/* Logos strip */}
      <section className="py-10">
        <div className="mx-auto max-w-5xl px-6">
          <Reveal>
            <p className="text-center text-[12px] font-medium uppercase tracking-widest text-text-3">
              Trusted by developers at
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="mt-6 grid grid-cols-2 items-center gap-x-8 gap-y-4 opacity-60 sm:grid-cols-3 md:grid-cols-6">
              {["Stripe", "Linear", "Vercel", "Notion", "Figma", "Raycast"].map(
                (l) => (
                  <div
                    key={l}
                    className="text-center text-[15px] font-semibold tracking-tight text-text-2"
                  >
                    {l}
                  </div>
                ),
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Features grid */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-[12px] font-semibold uppercase tracking-widest text-accent">
                Features
              </p>
              <h2 className="mt-2 text-[36px] font-semibold tracking-tight text-text-1 sm:text-[44px]">
                Everything you need.
                <br />
                Nothing you don't.
              </h2>
              <p className="mt-4 text-[16px] text-text-2">
                A focused toolkit designed for engineers who'd rather ship
                than fiddle with dashboards.
              </p>
            </div>
          </Reveal>

          <div className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.05}>
                <FeatureCard {...f} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Big callout */}
      <section className="py-24">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="relative overflow-hidden rounded-apple-xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 p-12 text-white shadow-apple-lg">
              <div className="absolute inset-0 mesh-bg opacity-30" />
              <div className="relative grid items-center gap-8 md:grid-cols-2">
                <div>
                  <h3 className="text-[32px] font-semibold leading-tight tracking-tight sm:text-[40px]">
                    Built for the way you actually code.
                  </h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-white/80">
                    Local-first, blazingly fast, and beautifully designed. Works
                    offline, syncs seamlessly, and never gets in the way.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {["Local-first", "End-to-end encrypted", "Open source", "Real-time sync"].map(
                      (t) => (
                        <span
                          key={t}
                          className="rounded-full bg-white/15 px-3 py-1 text-[12px] font-medium backdrop-blur"
                        >
                          {t}
                        </span>
                      ),
                    )}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { v: "1.2M", l: "Prompts tracked" },
                    { v: "98.7%", l: "Uptime SLA" },
                    { v: "12k+", l: "Active devs" },
                    { v: "< 32ms", l: "P95 latency" },
                  ].map((s) => (
                    <div
                      key={s.l}
                      className="rounded-apple-lg bg-white/10 p-4 backdrop-blur"
                    >
                      <p className="text-3xl font-semibold tracking-tight tabular">
                        {s.v}
                      </p>
                      <p className="text-[12px] text-white/70">{s.l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Pricing teaser */}
      <section className="py-24">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-accent">
              Pricing
            </p>
            <h2 className="mt-2 text-[36px] font-semibold tracking-tight text-text-1 sm:text-[44px]">
              Simple, fair pricing.
            </h2>
            <p className="mt-4 text-[16px] text-text-2">
              Start free. Upgrade only when you need more.
            </p>
            <Link
              href="/pricing"
              className="mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-text-1 px-5 text-[14px] font-medium text-bg shadow-apple"
            >
              View plans
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="text-[40px] font-semibold leading-tight tracking-tight text-text-1 sm:text-[56px]">
              Ready to take back
              <br />
              <span className="gradient-text">your workflow?</span>
            </h2>
            <p className="mt-4 text-[16px] text-text-2">
              Join 12,000+ developers who ship with opencode.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <Link
                href="/signin"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-text-1 px-6 text-[15px] font-medium text-bg shadow-apple-lg hover:scale-[1.02] transition-transform"
              >
                Get started for free
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/features"
                className="inline-flex h-12 items-center gap-2 rounded-full bg-surface hairline px-6 text-[15px] font-medium text-text-1 shadow-apple hover:bg-surface-2"
              >
                See features
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const features = [
  {
    icon: History,
    title: "Full code history",
    body: "Browse every prompt, response, and file touched — with full-text search and smart filters.",
    accent: "from-blue-500 to-cyan-500",
  },
  {
    icon: BarChart3,
    title: "Token analytics",
    body: "Beautiful, real-time charts of token usage, costs, and model breakdown across all your projects.",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    icon: Smartphone,
    title: "Device management",
    body: "See every device signed in, where it's located, and revoke access with a single tap.",
    accent: "from-purple-500 to-pink-500",
  },
  {
    icon: CreditCard,
    title: "Simple billing",
    body: "One clean invoice list, one plan, no surprise charges. Upgrade or cancel any time.",
    accent: "from-orange-500 to-rose-500",
  },
  {
    icon: Cpu,
    title: "All frontier models",
    body: "Claude, GPT, Gemini, o1 — switch on the fly and keep a single history across all of them.",
    accent: "from-indigo-500 to-purple-500",
  },
  {
    icon: Lock,
    title: "End-to-end encrypted",
    body: "Your code never leaves your device unencrypted. SOC 2 Type II compliant.",
    accent: "from-pink-500 to-rose-500",
  },
];

function FeatureCard({
  icon: Icon,
  title,
  body,
  accent,
}: {
  icon: typeof Sparkles;
  title: string;
  body: string;
  accent: string;
}) {
  return (
    <div className="group relative h-full rounded-apple-lg bg-surface hairline p-6 shadow-apple transition-all duration-300 ease-apple hover:-translate-y-1 hover:shadow-apple-lg">
      <div
        className={`mb-4 grid h-10 w-10 place-items-center rounded-[10px] bg-gradient-to-br ${accent} text-white shadow-sm transition-transform group-hover:scale-110`}
      >
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="text-[16px] font-semibold tracking-tight text-text-1">
        {title}
      </h3>
      <p className="mt-1.5 text-[13px] leading-relaxed text-text-2">{body}</p>
    </div>
  );
}

function HeroMock() {
  return (
    <div className="relative mx-auto max-w-5xl">
      <div className="absolute -inset-1 rounded-apple-xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 opacity-60 blur-2xl" />
      <div className="relative overflow-hidden rounded-apple-xl bg-surface hairline shadow-apple-lg">
        <div className="flex items-center gap-1.5 border-b border-hairline/40 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-[#FF5F57]" />
          <span className="h-3 w-3 rounded-full bg-[#FEBC2E]" />
          <span className="h-3 w-3 rounded-full bg-[#28C840]" />
          <div className="ml-4 flex-1 text-center text-[11px] font-medium text-text-3">
            opencode.app/app/overview
          </div>
        </div>
        <div className="grid grid-cols-12 gap-0">
          <div className="col-span-3 border-r border-hairline/40 bg-surface-2/40 p-4">
            <div className="space-y-1.5">
              {["Overview", "Code History", "Devices", "Billing", "Settings"].map(
                (l, i) => (
                  <div
                    key={l}
                    className={`flex items-center gap-2 rounded-[8px] px-2.5 py-1.5 text-[12px] ${
                      i === 0
                        ? "bg-accent/10 font-semibold text-accent"
                        : "text-text-2"
                    }`}
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-current opacity-60" />
                    {l}
                  </div>
                ),
              )}
            </div>
            <div className="mt-6 rounded-[10px] bg-surface hairline p-3">
              <p className="text-[10px] uppercase tracking-wider text-text-3">
                This month
              </p>
              <p className="mt-1 text-[18px] font-semibold tabular text-text-1">
                1.18M
              </p>
              <p className="text-[10px] text-text-2">tokens used</p>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-surface-3">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: "62%" }}
                  transition={{ duration: 1.4, delay: 0.8 }}
                />
              </div>
            </div>
          </div>
          <div className="col-span-9 p-5">
            <div className="grid grid-cols-4 gap-3">
              {[
                { l: "Sessions", v: "284", d: "+12%" },
                { l: "Tokens", v: "1.18M", d: "+8%" },
                { l: "Avg time", v: "3.4s", d: "−0.2s" },
                { l: "Devices", v: "4", d: "active" },
              ].map((k, i) => (
                <motion.div
                  key={k.l}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + i * 0.05 }}
                  className="rounded-[10px] bg-surface-2/60 p-3"
                >
                  <p className="text-[10px] uppercase tracking-wider text-text-3">
                    {k.l}
                  </p>
                  <p className="mt-1 text-[20px] font-semibold tabular text-text-1">
                    {k.v}
                  </p>
                  <p className="text-[10px] text-success">{k.d}</p>
                </motion.div>
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="mt-4 rounded-[10px] bg-surface-2/60 p-4"
            >
              <div className="mb-2 flex items-center justify-between">
                <p className="text-[12px] font-semibold text-text-1">
                  Token usage · last 30 days
                </p>
                <p className="text-[10px] text-text-2">Input / Output</p>
              </div>
              <svg viewBox="0 0 400 80" className="h-20 w-full">
                <defs>
                  <linearGradient id="g1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#007AFF" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#007AFF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient id="g2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#AF52DE" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#AF52DE" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <motion.path
                  d="M0,60 C40,40 80,55 120,45 C160,35 200,50 240,30 C280,15 320,30 360,20 L400,25 L400,80 L0,80 Z"
                  fill="url(#g1)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.2 }}
                />
                <motion.path
                  d="M0,60 C40,40 80,55 120,45 C160,35 200,50 240,30 C280,15 320,30 360,20 L400,25"
                  stroke="#007AFF"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 1.2 }}
                />
                <motion.path
                  d="M0,70 C40,55 80,65 120,60 C160,50 200,60 240,50 C280,40 320,55 360,45 L400,50 L400,80 L0,80 Z"
                  fill="url(#g2)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1, delay: 1.4 }}
                />
                <motion.path
                  d="M0,70 C40,55 80,65 120,60 C160,50 200,60 240,50 C280,40 320,55 360,45 L400,50"
                  stroke="#AF52DE"
                  strokeWidth="2"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.4, delay: 1.4 }}
                />
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
