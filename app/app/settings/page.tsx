"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "next-themes";
import {
  Copy,
  Eye,
  EyeOff,
  Key,
  Plus,
  RefreshCw,
  Trash2,
  AlertTriangle,
  Camera,
  Check,
  Bell,
  Lock,
  Shield,
  Bot,
  Sparkles,
  Github,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Modal } from "@/components/ui/modal";
import { Avatar } from "@/components/ui/avatar";
import { PageTransition } from "@/components/ui/page-transition";
import { useAuth } from "@/components/auth-provider";
import { useLocalStore } from "@/lib/use-local-store";
import { mockApiKeys } from "@/lib/mock-data";
import { formatDate, formatRelative } from "@/lib/format";
import { toast } from "@/components/ui/toast";
import { cn } from "@/lib/utils";
import type { ApiKey, Model } from "@/types";

const models: { id: Model; label: string; sub: string }[] = [
  { id: "claude-3.5-sonnet", label: "Claude 3.5 Sonnet", sub: "Best for code" },
  { id: "claude-3-opus", label: "Claude 3 Opus", sub: "Deep reasoning" },
  { id: "gpt-4o", label: "GPT-4o", sub: "All-rounder" },
  { id: "gpt-4o-mini", label: "GPT-4o mini", sub: "Fast & cheap" },
  { id: "gemini-1.5-pro", label: "Gemini 1.5 Pro", sub: "Long context" },
  { id: "o1-preview", label: "o1-preview", sub: "STEM specialist" },
];

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { user, updateUser, signOut } = useAuth();
  const [name, setName] = useState(user?.name ?? "");
  const [email] = useState(user?.email ?? "");
  const [bio, setBio] = useState(user?.bio ?? "");
  const [location, setLocation] = useState(user?.location ?? "");
  const [defaultModel, setDefaultModel] = useLocalStore<Model>(
    "oc_default_model",
    user?.defaultModel ?? "claude-3.5-sonnet",
  );
  const [notif, setNotif] = useLocalStore("oc_notifications", {
    productUpdates: true,
    usageAlerts: true,
    weeklyDigest: false,
    securityAlerts: true,
    marketing: false,
  });
  const [apiKeys, setApiKeys] = useLocalStore<ApiKey[]>("oc_api_keys", mockApiKeys);
  const [createKey, setCreateKey] = useState(false);
  const [newKeyName, setNewKeyName] = useState("");
  const [revealedKey, setRevealedKey] = useState<string | null>(null);
  const [revealId, setRevealId] = useState<string | null>(null);
  const [deleteAccount, setDeleteAccount] = useState(false);

  const save = () => {
    updateUser({ name, bio, location, defaultModel });
    toast("Settings saved", "success");
  };

  return (
    <PageTransition>
      <div className="mx-auto max-w-3xl space-y-6 pb-12">
        <div>
          <h1 className="text-[28px] font-semibold tracking-tight text-text-1">
            Settings
          </h1>
          <p className="text-[14px] text-text-2">
            Profile, preferences, API keys and more.
          </p>
        </div>

        {/* Profile */}
        <Section icon={<Camera className="h-4 w-4" />} title="Profile" description="How you appear in opencode.">
          <div className="flex items-start gap-4">
            <div className="relative">
              <Avatar
                name={name || "User"}
                colorClass={user?.avatarColor}
                size={64}
              />
              <button className="absolute -bottom-1 -right-1 grid h-6 w-6 place-items-center rounded-full bg-text-1 text-bg shadow-apple">
                <Camera className="h-3 w-3" />
              </button>
            </div>
            <div className="flex-1 space-y-3">
              <Field label="Full name">
                <Input value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              <Field label="Email">
                <Input value={email} disabled />
              </Field>
            </div>
          </div>
          <Field label="Bio">
            <Textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell us a little about yourself"
            />
          </Field>
          <Field label="Location">
            <Input
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="City, Country"
            />
          </Field>
          <div className="flex justify-end">
            <Button onClick={save}>Save changes</Button>
          </div>
        </Section>

        {/* Preferences */}
        <Section icon={<Sparkles className="h-4 w-4" />} title="Preferences" description="Tune opencode to your workflow.">
          <Field label="Default model">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {models.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setDefaultModel(m.id)}
                  className={cn(
                    "rounded-[12px] border p-3 text-left transition-all",
                    defaultModel === m.id
                      ? "border-accent bg-accent/5"
                      : "border-hairline/40 bg-surface-2/30 hover:bg-surface-2",
                  )}
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-semibold text-text-1">
                      {m.label}
                    </p>
                    {defaultModel === m.id && (
                      <Check className="h-3.5 w-3.5 text-accent" />
                    )}
                  </div>
                  <p className="mt-0.5 text-[11px] text-text-2">{m.sub}</p>
                </button>
              ))}
            </div>
          </Field>

          <Field label="Theme">
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "light", label: "Light" },
                { id: "dark", label: "Dark" },
                { id: "system", label: "System" },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTheme(t.id)}
                  className={cn(
                    "rounded-[12px] border p-3 text-[13px] font-medium transition-all",
                    theme === t.id
                      ? "border-accent bg-accent/5 text-accent"
                      : "border-hairline/40 bg-surface-2/30 text-text-1 hover:bg-surface-2",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </Field>
        </Section>

        {/* Notifications */}
        <Section icon={<Bell className="h-4 w-4" />} title="Notifications" description="Decide what we email you about.">
          {[
            { k: "productUpdates", l: "Product updates", s: "New features and improvements" },
            { k: "usageAlerts", l: "Usage alerts", s: "When you approach your monthly limit" },
            { k: "securityAlerts", l: "Security alerts", s: "New device sign-ins and key changes" },
            { k: "weeklyDigest", l: "Weekly digest", s: "A summary every Monday morning" },
            { k: "marketing", l: "Marketing emails", s: "Tips, offers, and partner content" },
          ].map((n) => (
            <div
              key={n.k}
              className="flex items-center justify-between rounded-[10px] py-2"
            >
              <div>
                <p className="text-[13px] font-medium text-text-1">{n.l}</p>
                <p className="text-[11px] text-text-2">{n.s}</p>
              </div>
              <Switch
                checked={(notif as Record<string, boolean>)[n.k]}
                onChange={(v) =>
                  setNotif((prev) => ({ ...prev, [n.k]: v }))
                }
              />
            </div>
          ))}
        </Section>

        {/* API Keys */}
        <Section
          icon={<Key className="h-4 w-4" />}
          title="API keys"
          description="Scoped keys for your CLI, CI and integrations."
          action={
            <Button
              size="sm"
              icon={<Plus className="h-3.5 w-3.5" />}
              onClick={() => setCreateKey(true)}
            >
              New key
            </Button>
          }
        >
          <div className="space-y-2">
            <AnimatePresence>
              {apiKeys.map((k) => (
                <motion.div
                  key={k.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  layout
                  className="flex items-center gap-3 rounded-[12px] bg-surface-2/40 p-3"
                >
                  <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-gradient-to-br from-blue-500 to-cyan-500 text-white">
                    <Key className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[13px] font-semibold text-text-1">
                      {k.name}
                    </p>
                    <div className="mt-0.5 flex items-center gap-2 text-[11px] text-text-2">
                      <span className="font-mono">
                        {revealId === k.id ? revealedKey : k.prefix}
                      </span>
                      <span className="text-text-3">·</span>
                      <span>
                        Created {formatDate(k.createdAt, "short")}
                      </span>
                      {k.lastUsed && (
                        <>
                          <span className="text-text-3">·</span>
                          <span>
                            Last used {formatRelative(new Date(k.lastUsed))}
                          </span>
                        </>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {k.scopes.map((s) => (
                        <span
                          key={s}
                          className="rounded-full bg-surface-3 px-2 py-0.5 text-[10px] font-medium text-text-2"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      if (revealId === k.id) {
                        setRevealId(null);
                      } else {
                        const fake = `sk-oc-${Math.random()
                          .toString(36)
                          .slice(2, 6)}…${Math.random()
                          .toString(36)
                          .slice(2, 6)}`;
                        setRevealedKey(fake);
                        setRevealId(k.id);
                        toast("Key revealed — copy it now, it won't be shown again", "info");
                      }
                    }}
                    className="grid h-8 w-8 place-items-center rounded-full text-text-2 hover:bg-surface-2"
                  >
                    {revealId === k.id ? (
                      <EyeOff className="h-3.5 w-3.5" />
                    ) : (
                      <Eye className="h-3.5 w-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(k.prefix);
                      toast("Copied to clipboard", "success");
                    }}
                    className="grid h-8 w-8 place-items-center rounded-full text-text-2 hover:bg-surface-2"
                  >
                    <Copy className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => {
                      setApiKeys((prev) => prev.filter((x) => x.id !== k.id));
                      toast(`${k.name} deleted`, "success");
                    }}
                    className="grid h-8 w-8 place-items-center rounded-full text-text-2 hover:bg-danger/10 hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="mt-3 flex items-start gap-2 rounded-[10px] bg-warning/8 p-3 text-[12px] text-warning">
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <p>
              Treat API keys like passwords. We never store the full key value —
              once you close the reveal, you can't see it again.
            </p>
          </div>
        </Section>

        {/* Integrations */}
        <Section icon={<Bot className="h-4 w-4" />} title="Integrations" description="Connect opencode to your stack.">
          <div className="grid gap-2 sm:grid-cols-2">
            {[
              { name: "GitHub", desc: "Sync repos & PR reviews", icon: Github, connected: true },
              { name: "Slack", desc: "Notifications & commands", icon: Sparkles, connected: false },
              { name: "Linear", desc: "Auto-link issues", icon: Shield, connected: true },
              { name: "Zapier", desc: "5,000+ automations", icon: Bot, connected: false },
            ].map((i) => (
              <div
                key={i.name}
                className="flex items-center gap-3 rounded-[12px] bg-surface-2/40 p-3"
              >
                <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-surface-2 text-text-1">
                  <i.icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-semibold text-text-1">{i.name}</p>
                  <p className="text-[11px] text-text-2">{i.desc}</p>
                </div>
                <Button variant={i.connected ? "secondary" : "primary"} size="sm">
                  {i.connected ? "Manage" : "Connect"}
                </Button>
              </div>
            ))}
          </div>
        </Section>

        {/* Danger zone */}
        <Section
          icon={<AlertTriangle className="h-4 w-4" />}
          title="Danger zone"
          description="Irreversible actions. Be careful."
        >
          <div className="rounded-[12px] border border-danger/20 bg-danger/5 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-[13px] font-semibold text-text-1">
                  Delete account
                </p>
                <p className="text-[12px] text-text-2">
                  Permanently delete your account and all data. This cannot be
                  undone.
                </p>
              </div>
              <Button
                variant="danger"
                onClick={() => setDeleteAccount(true)}
              >
                Delete account
              </Button>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between rounded-[12px] bg-surface-2/40 p-3">
            <div>
              <p className="text-[13px] font-semibold text-text-1">Sign out</p>
              <p className="text-[12px] text-text-2">
                End your current session.
              </p>
            </div>
            <Button
              variant="secondary"
              icon={<Lock className="h-3.5 w-3.5" />}
              onClick={() => {
                signOut();
                router.push("/signin");
              }}
            >
              Sign out
            </Button>
          </div>
        </Section>

        <Modal
          open={createKey}
          onClose={() => setCreateKey(false)}
          title="Create new API key"
          description="Give your key a name so you can recognize it later."
        >
          <Field label="Key name">
            <Input
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="e.g. Local CLI"
            />
          </Field>
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setCreateKey(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!newKeyName.trim()) {
                  toast("Please name your key", "error");
                  return;
                }
                const k: ApiKey = {
                  id: `key_${Date.now()}`,
                  name: newKeyName,
                  prefix: `sk-oc-${Math.random().toString(36).slice(2, 6)}…`,
                  createdAt: new Date().toISOString(),
                  scopes: ["chat", "completions", "read"],
                };
                setApiKeys((prev) => [k, ...prev]);
                setNewKeyName("");
                setCreateKey(false);
                toast("API key created", "success");
              }}
            >
              Create key
            </Button>
          </div>
        </Modal>

        <Modal
          open={deleteAccount}
          onClose={() => setDeleteAccount(false)}
          title="Delete your account?"
          description="This will permanently delete your account, all data, and revoke all API keys. This action cannot be undone."
        >
          <div className="mt-2 flex justify-end gap-2">
            <Button variant="ghost" onClick={() => setDeleteAccount(false)}>
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                toast("Account deleted (demo)", "info");
                signOut();
                router.push("/");
              }}
            >
              Yes, delete
            </Button>
          </div>
        </Modal>
      </div>
    </PageTransition>
  );
}

function Section({
  icon,
  title,
  description,
  action,
  children,
}: {
  icon: React.ReactNode;
  title: string;
  description?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Card className="p-5">
      <div className="mb-4 flex items-start justify-between gap-3">
        <div className="flex items-start gap-3">
          <div className="grid h-9 w-9 place-items-center rounded-[10px] bg-surface-2 text-text-1">
            {icon}
          </div>
          <div>
            <h2 className="text-[15px] font-semibold tracking-tight text-text-1">
              {title}
            </h2>
            {description && (
              <p className="text-[12px] text-text-2">{description}</p>
            )}
          </div>
        </div>
        {action}
      </div>
      <div className="space-y-4">{children}</div>
    </Card>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="mb-1.5 block text-[11px] font-semibold uppercase tracking-wider text-text-3">
        {label}
      </label>
      {children}
    </div>
  );
}
