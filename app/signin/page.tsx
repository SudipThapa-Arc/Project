"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Suspense, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Eye, EyeOff, Lock, Mail, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/components/auth-provider";
import { presetAccounts } from "@/lib/mock-data";
import { Avatar } from "@/components/ui/avatar";
import { toast } from "@/components/ui/toast";

export default function SignInPage() {
  return (
    <Suspense fallback={<SignInSkeleton />}>
      <SignInContent />
    </Suspense>
  );
}

function SignInSkeleton() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="h-8 w-8 animate-pulse rounded-full bg-surface-2" />
    </div>
  );
}

function SignInContent() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") ?? "/app/overview";
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast("Please enter your email", "error");
      return;
    }
    setLoading(true);
    try {
      await signIn(email);
      toast("Welcome back", "success");
      router.push(next);
    } catch {
      toast("Something went wrong", "error");
    } finally {
      setLoading(false);
    }
  };

  const onPreset = async (presetEmail: string) => {
    setEmail(presetEmail);
    setPassword("••••••••");
    setLoading(true);
    await signIn(presetEmail);
    toast(`Signed in as ${presetEmail.split("@")[0]}`, "success");
    router.push(next);
  };

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-2">
      {/* Left brand panel */}
      <div className="relative hidden overflow-hidden lg:block">
        <div className="absolute inset-0 mesh-bg" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-bg/60" />
        <motion.div
          className="absolute -left-20 top-1/3 h-72 w-72 rounded-full bg-accent/30 blur-3xl"
          animate={{
            x: [0, 30, -10, 0],
            y: [0, -20, 10, 0],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div
          className="absolute -right-10 bottom-1/4 h-72 w-72 rounded-full bg-pink-500/20 blur-3xl"
          animate={{
            x: [0, -30, 20, 0],
            y: [0, 20, -10, 0],
          }}
          transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        />

        <div className="relative flex h-full flex-col justify-between p-12">
          <Link href="/" className="inline-flex items-center gap-2 font-semibold">
            <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-[17px] tracking-tight text-text-1">
              open<span className="text-text-2">code</span>
            </span>
          </Link>

          <div>
            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl font-semibold leading-tight tracking-tight text-text-1"
            >
              Every prompt.
              <br />
              <span className="gradient-text">Every model.</span>
              <br />
              One calm dashboard.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 max-w-md text-[15px] leading-relaxed text-text-2"
            >
              Track your AI coding history, manage devices, monitor token usage
              and ship faster — all from a single, beautiful interface.
            </motion.p>

            <div className="mt-10 grid grid-cols-2 gap-3 max-w-md">
              {[
                { v: "1.2M+", l: "Prompts tracked" },
                { v: "98.7%", l: "Uptime" },
                { v: "12k+", l: "Developers" },
                { v: "< 32ms", l: "Avg latency" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.l}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + i * 0.06 }}
                  className="rounded-apple-lg glass hairline p-3"
                >
                  <p className="text-2xl font-semibold tracking-tight text-text-1 tabular">
                    {stat.v}
                  </p>
                  <p className="text-[12px] text-text-2">{stat.l}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <p className="text-[12px] text-text-3">
            © 2025 opencode · Crafted with care
          </p>
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex min-h-screen items-center justify-center p-6 lg:p-12">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="w-full max-w-sm"
        >
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 lg:hidden"
          >
            <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="text-[15px] font-semibold tracking-tight">
              open<span className="text-text-2">code</span>
            </span>
          </Link>

          <h1 className="text-[28px] font-semibold tracking-tight text-text-1">
            Sign in
          </h1>
          <p className="mt-1 text-[14px] text-text-2">
            Welcome back. Choose a demo account or use your own.
          </p>

          <div className="mt-6 space-y-2">
            <p className="text-[11px] font-medium uppercase tracking-wider text-text-3">
              Demo accounts
            </p>
            {presetAccounts.map((p) => (
              <button
                key={p.email}
                onClick={() => onPreset(p.email)}
                disabled={loading}
                className="group flex w-full items-center gap-3 rounded-apple bg-surface hairline p-3 text-left transition-all hover:bg-surface-2 hover:shadow-apple disabled:opacity-50"
              >
                <Avatar
                  name={p.name}
                  colorClass={p.avatarColor}
                  size={36}
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-text-1">
                    {p.name}
                  </p>
                  <p className="truncate text-[12px] text-text-2">{p.email}</p>
                </div>
                <span className="rounded-full bg-surface-2 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-text-2 group-hover:bg-accent/10 group-hover:text-accent">
                  {p.plan}
                </span>
              </button>
            ))}
          </div>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-hairline/40" />
            <span className="text-[11px] uppercase tracking-wider text-text-3">
              or
            </span>
            <div className="h-px flex-1 bg-hairline/40" />
          </div>

          <form onSubmit={onSubmit} className="space-y-3">
            <div>
              <label className="mb-1.5 block text-[12px] font-medium text-text-2">
                Email
              </label>
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                icon={<Mail className="h-3.5 w-3.5" />}
              />
            </div>
            <div>
              <div className="mb-1.5 flex items-center justify-between">
                <label className="text-[12px] font-medium text-text-2">
                  Password
                </label>
                <button
                  type="button"
                  className="text-[11px] text-accent hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <Input
                type={showPwd ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                icon={<Lock className="h-3.5 w-3.5" />}
                iconRight={
                  <button
                    type="button"
                    onClick={() => setShowPwd((s) => !s)}
                    className="pointer-events-auto"
                  >
                    {showPwd ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                }
              />
            </div>

            <Button
              type="submit"
              size="lg"
              fullWidth
              disabled={loading}
              iconRight={<ArrowRight className="h-4 w-4" />}
            >
              {loading ? "Signing in…" : "Sign in"}
            </Button>
          </form>

          <p className="mt-6 text-center text-[12px] text-text-2">
            New to opencode?{" "}
            <Link href="/pricing" className="font-medium text-accent hover:underline">
              See plans
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
