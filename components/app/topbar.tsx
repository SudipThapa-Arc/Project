"use client";

import { Search, Bell, Sparkles, ChevronDown, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import { Avatar } from "@/components/ui/avatar";
import { useAuth } from "@/components/auth-provider";
import { usePathname } from "next/navigation";

const titles: Record<string, { title: string; sub: string }> = {
  "/app/overview": { title: "Overview", sub: "Your coding activity at a glance" },
  "/app/history": { title: "Code History", sub: "Browse, search and revisit every session" },
  "/app/devices": { title: "Devices", sub: "Manage where you're signed in" },
  "/app/billing": { title: "Billing", sub: "Plan, payment and invoices" },
  "/app/settings": { title: "Settings", sub: "Profile, preferences and API keys" },
};

export function Topbar() {
  const { user, signOut } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [menu, setMenu] = useState(false);
  const [notif, setNotif] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setMenu(false);
        setNotif(false);
      }
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const header = titles[pathname] ?? titles["/app/overview"];

  return (
    <header className="sticky top-0 z-20 px-4 pt-3 lg:px-6 lg:pt-4">
      <div className="glass-strong rounded-apple-xl hairline shadow-apple">
        <div className="flex h-14 items-center gap-3 px-3 lg:px-4">
          <div className="flex items-center gap-2 lg:hidden">
            <div className="grid h-7 w-7 place-items-center rounded-[8px] bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 text-white shadow-sm">
              <Sparkles className="h-3.5 w-3.5" />
            </div>
            <span className="text-[14px] font-semibold tracking-tight">
              open<span className="text-text-2">code</span>
            </span>
          </div>

          <div className="hidden lg:block">
            <h1 className="text-[17px] font-semibold tracking-tight text-text-1">
              {header.title}
            </h1>
            <p className="-mt-0.5 text-[12px] text-text-2">{header.sub}</p>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <div className="relative hidden md:block">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-text-3" />
              <input
                placeholder="Search sessions, files…"
                className="h-9 w-64 rounded-full bg-surface-2 pl-9 pr-12 text-[13px] text-text-1 placeholder:text-text-3 hairline transition-all focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15"
              />
              <kbd className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md bg-surface-3 px-1.5 py-0.5 text-[10px] font-semibold text-text-2">
                ⌘K
              </kbd>
            </div>

            <ThemeToggle />

            <div className="relative" ref={ref}>
              <button
                onClick={() => {
                  setNotif((v) => !v);
                  setMenu(false);
                }}
                className="relative grid h-9 w-9 place-items-center rounded-full bg-surface-2 hairline hover:bg-surface-3 transition-colors"
              >
                <Bell className="h-4 w-4 text-text-1" />
                <span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-danger" />
              </button>
              <AnimatePresence>
                {notif && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-11 w-80 rounded-apple-lg bg-surface hairline shadow-apple-lg overflow-hidden"
                  >
                    <div className="flex items-center justify-between p-3 pb-2">
                      <span className="text-[13px] font-semibold">Notifications</span>
                      <button className="text-[11px] text-accent hover:underline">
                        Mark all read
                      </button>
                    </div>
                    <div className="px-2 pb-2 space-y-0.5">
                      {[
                        {
                          t: "New device signed in",
                          d: "Chrome on iMac · Brooklyn",
                          time: "11d ago",
                        },
                        {
                          t: "Invoice OC-2025-0007 paid",
                          d: "$20.00 · Pro plan",
                          time: "2w ago",
                        },
                        {
                          t: "Token usage at 62% of monthly limit",
                          d: "Resets on Dec 1",
                          time: "3w ago",
                        },
                      ].map((n, i) => (
                        <div
                          key={i}
                          className="rounded-[10px] p-2.5 hover:bg-surface-2 transition-colors cursor-pointer"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-[13px] font-medium text-text-1">
                              {n.t}
                            </p>
                            <span className="shrink-0 text-[10px] text-text-3">
                              {n.time}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[12px] text-text-2">{n.d}</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative" ref={ref}>
              <button
                onClick={() => {
                  setMenu((v) => !v);
                  setNotif(false);
                }}
                className="flex items-center gap-2 rounded-full bg-surface-2 hairline pl-1 pr-2 h-9 hover:bg-surface-3 transition-colors"
              >
                <Avatar
                  name={user?.name ?? "User"}
                  colorClass={user?.avatarColor}
                  size={26}
                />
                <span className="hidden text-[12px] font-medium text-text-1 md:block">
                  {user?.name?.split(" ")[0]}
                </span>
                <ChevronDown className="h-3.5 w-3.5 text-text-3" />
              </button>
              <AnimatePresence>
                {menu && (
                  <motion.div
                    initial={{ opacity: 0, y: -4, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -4, scale: 0.96 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 top-11 w-56 rounded-apple-lg bg-surface hairline shadow-apple-lg overflow-hidden"
                  >
                    <div className="p-3">
                      <p className="text-[13px] font-semibold text-text-1">
                        {user?.name}
                      </p>
                      <p className="text-[11px] text-text-2">{user?.email}</p>
                    </div>
                    <div className="border-t border-hairline/40 p-1">
                      {[
                        {
                          label: "Settings",
                          action: () => router.push("/app/settings"),
                        },
                        {
                          label: "Billing",
                          action: () => router.push("/app/billing"),
                        },
                        {
                          label: "View profile",
                          action: () => router.push("/app/settings"),
                        },
                      ].map((item) => (
                        <button
                          key={item.label}
                          onClick={() => {
                            item.action();
                            setMenu(false);
                          }}
                          className="flex w-full items-center rounded-[10px] px-3 py-1.5 text-left text-[13px] text-text-1 hover:bg-surface-2 transition-colors"
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                    <div className="border-t border-hairline/40 p-1">
                      <button
                        onClick={() => {
                          signOut();
                          router.push("/signin");
                        }}
                        className="flex w-full items-center gap-2 rounded-[10px] px-3 py-1.5 text-left text-[13px] text-danger hover:bg-danger/8 transition-colors"
                      >
                        <LogOut className="h-3.5 w-3.5" />
                        Sign out
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
