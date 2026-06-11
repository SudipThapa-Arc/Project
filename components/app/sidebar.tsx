"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Activity,
  ChevronLeft,
  ChevronRight,
  CreditCard,
  History,
  Home,
  Laptop,
  Settings as SettingsIcon,
  Sparkles,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useMediaQuery } from "@/lib/use-media-query";
import { useState } from "react";

const items = [
  { href: "/app/overview", label: "Overview", icon: Home },
  { href: "/app/history", label: "Code History", icon: History },
  { href: "/app/devices", label: "Devices", icon: Laptop },
  { href: "/app/billing", label: "Billing", icon: CreditCard },
  { href: "/app/settings", label: "Settings", icon: SettingsIcon },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const isLarge = useMediaQuery("(min-width: 1024px)");
  const [collapsed, setCollapsed] = useState(false);

  if (!isLarge) return null;

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 248 }}
      transition={{ type: "spring", stiffness: 400, damping: 36 }}
      className="sticky top-0 z-30 hidden h-screen shrink-0 lg:flex"
    >
      <div className="m-3 mr-0 flex w-full flex-col rounded-apple-xl bg-surface hairline shadow-apple">
        <div className="flex items-center justify-between px-4 pt-4 pb-2">
          <Link
            href="/app/overview"
            className={cn(
              "flex items-center gap-2 font-semibold tracking-tight text-text-1",
              collapsed && "justify-center w-full",
            )}
          >
            <div className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            {!collapsed && (
              <span className="text-[15px]">
                open<span className="text-text-2">code</span>
              </span>
            )}
          </Link>
        </div>

        <nav className="flex-1 px-2 py-2">
          <ul className="space-y-0.5">
            {items.map((item) => {
              const active =
                pathname === item.href || pathname.startsWith(item.href + "/");
              const Icon = item.icon;
              return (
                <li key={item.href} className="relative">
                  {active && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-[10px] bg-accent/10"
                      transition={{ type: "spring", stiffness: 500, damping: 36 }}
                    />
                  )}
                  <button
                    onClick={() => router.push(item.href)}
                    className={cn(
                      "relative flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[13px] font-medium transition-colors",
                      active
                        ? "text-accent"
                        : "text-text-2 hover:bg-surface-2 hover:text-text-1",
                      collapsed && "justify-center px-0",
                    )}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {!collapsed && <span>{item.label}</span>}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="px-2 pb-2">
          <button
            onClick={() => setCollapsed((c) => !c)}
            className="flex w-full items-center gap-2.5 rounded-[10px] px-3 py-2 text-[12px] font-medium text-text-2 hover:bg-surface-2 hover:text-text-1 transition-colors"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4 mx-auto" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </div>
    </motion.aside>
  );
}

export function MobileTabBar() {
  const pathname = usePathname();
  const router = useRouter();
  const isLarge = useMediaQuery("(min-width: 1024px)");
  if (isLarge) return null;
  return (
    <nav className="fixed bottom-3 left-3 right-3 z-30 lg:hidden">
      <div className="glass-strong rounded-apple-xl hairline shadow-apple-lg px-2 py-2">
        <div className="flex items-center justify-around">
          {items.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(item.href + "/");
            const Icon = item.icon;
            return (
              <button
                key={item.href}
                onClick={() => router.push(item.href)}
                className={cn(
                  "relative flex flex-col items-center gap-0.5 rounded-[10px] px-3 py-1.5 text-[10px] font-medium transition-colors",
                  active ? "text-accent" : "text-text-2",
                )}
              >
                {active && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    className="absolute inset-0 rounded-[10px] bg-accent/10"
                  />
                )}
                <Icon className="relative h-4 w-4" />
                <span className="relative">{item.label.split(" ")[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
