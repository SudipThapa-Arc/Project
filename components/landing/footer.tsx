"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

export function Footer() {
  return (
    <footer className="mx-auto max-w-6xl px-6 pb-12 pt-20">
      <div className="rounded-apple-xl glass hairline p-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2 font-semibold">
              <div className="grid h-8 w-8 place-items-center rounded-[10px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </div>
              <span className="text-[15px] tracking-tight">
                open<span className="text-text-2">code</span>
              </span>
            </Link>
            <p className="mt-3 max-w-xs text-[13px] leading-relaxed text-text-2">
              The calm, modern way to track every prompt, model, and device
              in your AI coding workflow.
            </p>
          </div>
          {[
            {
              title: "Product",
              items: ["Features", "Pricing", "Changelog", "Roadmap"],
            },
            {
              title: "Resources",
              items: ["Docs", "API", "Status", "Security"],
            },
          ].map((col) => (
            <div key={col.title}>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-text-3">
                {col.title}
              </p>
              <ul className="mt-3 space-y-2">
                {col.items.map((item) => (
                  <li key={item}>
                    <Link
                      href="#"
                      className="text-[13px] text-text-2 hover:text-text-1"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-hairline/40 pt-6 sm:flex-row">
          <p className="text-[12px] text-text-3">
            © 2025 opencode. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-[12px] text-text-2">
            <Link href="#" className="hover:text-text-1">
              Privacy
            </Link>
            <Link href="#" className="hover:text-text-1">
              Terms
            </Link>
            <Link href="#" className="hover:text-text-1">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
