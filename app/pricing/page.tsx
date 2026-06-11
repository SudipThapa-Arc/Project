"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Check, ArrowRight, Sparkles } from "lucide-react";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";
import { Reveal } from "@/components/landing/reveal";
import { plans } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { useState } from "react";

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  return (
    <div className="min-h-screen">
      <Navbar />
      <section className="relative pt-16 pb-12">
        <div className="absolute inset-0 -z-10 mesh-bg" />
        <div className="mx-auto max-w-4xl px-6 text-center">
          <Reveal>
            <p className="text-[12px] font-semibold uppercase tracking-widest text-accent">
              Pricing
            </p>
            <h1 className="mt-2 text-[44px] font-semibold leading-tight tracking-tight text-text-1 sm:text-[56px]">
              Simple plans.
              <br />
              <span className="gradient-text">No surprises.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-[16px] text-text-2">
              Start free, upgrade when you outgrow it. Cancel any time, no
              questions asked.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="mt-8 inline-flex items-center gap-1 rounded-full bg-surface hairline p-1 shadow-apple">
              <button
                onClick={() => setAnnual(false)}
                className={cn(
                  "h-8 rounded-full px-4 text-[12px] font-medium transition-colors",
                  !annual ? "bg-text-1 text-bg" : "text-text-2 hover:text-text-1",
                )}
              >
                Monthly
              </button>
              <button
                onClick={() => setAnnual(true)}
                className={cn(
                  "h-8 rounded-full px-4 text-[12px] font-medium transition-colors",
                  annual ? "bg-text-1 text-bg" : "text-text-2 hover:text-text-1",
                )}
              >
                Annual <span className="text-success">−20%</span>
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="pb-24">
        <div className="mx-auto grid max-w-6xl gap-4 px-6 md:grid-cols-3">
          {plans.map((p, i) => {
            const price = annual ? Math.round(p.price * 0.8) : p.price;
            return (
              <Reveal key={p.id} delay={i * 0.07}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  className={cn(
                    "relative h-full rounded-apple-xl p-7 hairline shadow-apple transition-shadow hover:shadow-apple-lg",
                    p.highlight
                      ? "bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white"
                      : "bg-surface",
                  )}
                >
                  {p.highlight && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-purple-600 shadow-md">
                      Most popular
                    </span>
                  )}
                  <p
                    className={cn(
                      "text-[14px] font-semibold",
                      p.highlight ? "text-white/90" : "text-text-1",
                    )}
                  >
                    {p.name}
                  </p>
                  <p
                    className={cn(
                      "mt-1 text-[13px]",
                      p.highlight ? "text-white/75" : "text-text-2",
                    )}
                  >
                    {p.description}
                  </p>
                  <div className="mt-5 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-[44px] font-semibold tracking-tight tabular",
                        p.highlight ? "text-white" : "text-text-1",
                      )}
                    >
                      ${price}
                    </span>
                    <span
                      className={cn(
                        "text-[13px]",
                        p.highlight ? "text-white/70" : "text-text-2",
                      )}
                    >
                      / {annual ? "mo, billed annually" : "month"}
                    </span>
                  </div>
                  <Link
                    href="/signin"
                    className={cn(
                      "mt-6 inline-flex h-10 w-full items-center justify-center gap-2 rounded-[10px] text-[13px] font-medium transition-transform hover:scale-[1.02] active:scale-95",
                      p.highlight
                        ? "bg-white text-purple-600"
                        : "bg-text-1 text-bg",
                    )}
                  >
                    {p.cta}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <ul className="mt-6 space-y-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className={cn(
                          "flex items-start gap-2 text-[13px]",
                          p.highlight ? "text-white/90" : "text-text-2",
                        )}
                      >
                        <Check
                          className={cn(
                            "mt-0.5 h-3.5 w-3.5 shrink-0",
                            p.highlight ? "text-white" : "text-success",
                          )}
                        />
                        {f}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <Reveal>
            <h2 className="text-[28px] font-semibold tracking-tight text-text-1">
              Frequently asked
            </h2>
          </Reveal>
          <div className="mt-8 space-y-3 text-left">
            {faqs.map((f, i) => (
              <Reveal key={f.q} delay={i * 0.05}>
                <details className="group rounded-apple-lg bg-surface hairline p-5 shadow-apple">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-[14px] font-semibold text-text-1">
                    {f.q}
                    <span className="text-text-3 transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2 text-[13px] leading-relaxed text-text-2">
                    {f.a}
                  </p>
                </details>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

const faqs = [
  {
    q: "Can I switch plans later?",
    a: "Yes — upgrade, downgrade, or cancel any time from your billing settings. Changes take effect immediately.",
  },
  {
    q: "Do you offer student or non-profit discounts?",
    a: "We offer 50% off the Pro plan for verified students and registered non-profits. Reach out via support.",
  },
  {
    q: "What payment methods do you accept?",
    a: "All major credit cards, Apple Pay, Google Pay, and ACH for annual plans over $500.",
  },
  {
    q: "Is my code private?",
    a: "Always. Your code is end-to-end encrypted and never used to train models. SOC 2 Type II compliant.",
  },
];
