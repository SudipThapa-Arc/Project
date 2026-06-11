"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Apple,
  Laptop,
  Monitor,
  Smartphone,
  Tablet,
  Globe,
  MapPin,
  Shield,
  ShieldCheck,
  ShieldAlert,
  LogOut,
  Plus,
  Search,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Modal } from "@/components/ui/modal";
import { mockDevices } from "@/lib/mock-data";
import { cn } from "@/lib/utils";
import { formatRelative } from "@/lib/format";
import { useLocalStore } from "@/lib/use-local-store";
import { toast } from "@/components/ui/toast";
import { PageTransition } from "@/components/ui/page-transition";
import type { Device, DeviceType } from "@/types";

const deviceIcons: Record<DeviceType, typeof Laptop> = {
  mac: Laptop,
  windows: Monitor,
  linux: Monitor,
  ios: Smartphone,
  android: Smartphone,
  web: Globe,
};

const deviceColors: Record<DeviceType, string> = {
  mac: "from-gray-700 to-gray-900 dark:from-gray-200 dark:to-gray-400",
  windows: "from-blue-500 to-cyan-500",
  linux: "from-yellow-500 to-orange-500",
  ios: "from-gray-700 to-gray-900 dark:from-gray-200 dark:to-gray-400",
  android: "from-green-500 to-emerald-500",
  web: "from-purple-500 to-pink-500",
};

export default function DevicesPage() {
  const [devices, setDevices] = useLocalStore<Device[]>(
    "oc_devices",
    mockDevices,
  );
  const [revokeId, setRevokeId] = useState<string | null>(null);
  const [signOutAll, setSignOutAll] = useState(false);
  const [query, setQuery] = useState("");

  const filtered = devices.filter((d) =>
    [d.name, d.os, d.city, d.country, d.ip].some((f) =>
      f.toLowerCase().includes(query.toLowerCase()),
    ),
  );

  const target = devices.find((d) => d.id === revokeId);

  return (
    <PageTransition>
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-[28px] font-semibold tracking-tight text-text-1">
              Devices
            </h1>
            <p className="text-[14px] text-text-2">
              {devices.length} active session{devices.length !== 1 && "s"}.
              Revoke access to anything that doesn't look familiar.
            </p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="secondary"
              icon={<LogOut className="h-3.5 w-3.5" />}
              onClick={() => setSignOutAll(true)}
            >
              Sign out all
            </Button>
          </div>
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-3" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search devices, locations, IPs…"
            className="h-10 w-full rounded-[12px] bg-surface-2 pl-9 pr-3 text-[14px] text-text-1 placeholder:text-text-3 hairline transition-all focus:bg-surface focus:outline-none focus:ring-4 focus:ring-accent/15"
          />
        </div>

        <div className="space-y-3">
          <AnimatePresence>
            {filtered.map((d, i) => {
              const Icon = deviceIcons[d.type] ?? Globe;
              return (
                <motion.div
                  key={d.id}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20, height: 0, marginTop: 0 }}
                  transition={{ delay: i * 0.04 }}
                  layout
                >
                  <Card className="p-4">
                    <div className="flex items-center gap-4">
                      <div
                        className={cn(
                          "grid h-12 w-12 shrink-0 place-items-center rounded-[12px] bg-gradient-to-br text-white shadow-sm",
                          deviceColors[d.type],
                        )}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="truncate text-[15px] font-semibold tracking-tight text-text-1">
                            {d.name}
                          </h3>
                          {d.current && (
                            <Badge variant="success" size="sm">
                              ● this device
                            </Badge>
                          )}
                          {d.trusted && !d.current && (
                            <Badge variant="accent" size="sm">
                              <ShieldCheck className="h-2.5 w-2.5" />
                              trusted
                            </Badge>
                          )}
                          {!d.trusted && (
                            <Badge variant="warning" size="sm">
                              <ShieldAlert className="h-2.5 w-2.5" />
                              unverified
                            </Badge>
                          )}
                        </div>
                        <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[12px] text-text-2">
                          <span>{d.os}</span>
                          {d.browser && (
                            <>
                              <span className="text-text-3">·</span>
                              <span>{d.browser}</span>
                            </>
                          )}
                          <span className="text-text-3">·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {d.city}, {d.country}
                          </span>
                          <span className="text-text-3">·</span>
                          <span className="font-mono text-[11px]">{d.ip}</span>
                        </div>
                        <p className="mt-1 text-[11px] text-text-3">
                          Last active {formatRelative(new Date(d.lastActive))}
                        </p>
                      </div>
                      <Button
                        variant="secondary"
                        size="sm"
                        disabled={d.current}
                        onClick={() => setRevokeId(d.id)}
                      >
                        {d.current ? "Active" : "Revoke"}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        <Modal
          open={!!target}
          onClose={() => setRevokeId(null)}
          title={`Revoke ${target?.name ?? ""}?`}
          description="This device will be signed out immediately and will need to re-authenticate to access your account."
        >
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setRevokeId(null)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                if (target) {
                  setDevices((prev) => prev.filter((d) => d.id !== target.id));
                  toast(`${target.name} has been revoked`, "success");
                }
                setRevokeId(null);
              }}
            >
              Revoke access
            </Button>
          </div>
        </Modal>

        <Modal
          open={signOutAll}
          onClose={() => setSignOutAll(false)}
          title="Sign out of all other devices?"
          description="You'll stay signed in on this device. All other sessions will end."
        >
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setSignOutAll(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setDevices((prev) => prev.filter((d) => d.current));
                toast("Signed out of all other devices", "success");
                setSignOutAll(false);
              }}
            >
              Sign out all
            </Button>
          </div>
        </Modal>
      </div>
    </PageTransition>
  );
}
