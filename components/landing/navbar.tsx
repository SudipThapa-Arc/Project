"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Github, Twitter, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-3 z-40 px-4">
      <div className="glass-strong mx-auto flex h-12 max-w-6xl items-center rounded-full px-4 hairline shadow-apple">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <div className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="text-[14px] tracking-tight">
            open<span className="text-text-2">code</span>
          </span>
        </Link>

        <nav className="ml-8 hidden items-center gap-1 md:flex">
          {[
            { href: "/features", label: "Features" },
            { href: "/pricing", label: "Pricing" },
            { href: "/app/overview", label: "Dashboard" },
            { href: "#", label: "Docs" },
            { href: "#", label: "Changelog" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[13px] font-medium text-text-2 transition-colors hover:bg-surface-2 hover:text-text-1"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <Link
            href="/signin"
            className="hidden text-[13px] font-medium text-text-1 hover:text-accent sm:block"
          >
            Sign in
          </Link>
          <Link
            href="/signin"
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-text-1 px-3.5 text-[13px] font-medium text-bg transition-transform hover:scale-[1.02] active:scale-95"
          >
            Get started
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            className="grid h-8 w-8 place-items-center rounded-full bg-surface-2 md:hidden"
            aria-label="Menu"
          >
            {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>
      {open && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-strong mx-auto mt-2 max-w-6xl rounded-apple p-3 hairline shadow-apple md:hidden"
        >
          <div className="flex flex-col">
            {["Features", "Pricing", "Dashboard", "Docs"].map((l) => (
              <Link
                key={l}
                href={l === "Features" ? "/features" : l === "Pricing" ? "/pricing" : l === "Dashboard" ? "/app/overview" : "#"}
                onClick={() => setOpen(false)}
                className="rounded-[10px] px-3 py-2 text-[14px] font-medium text-text-1 hover:bg-surface-2"
              >
                {l}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </header>
  );
}
