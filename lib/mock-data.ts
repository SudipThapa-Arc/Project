import {
  ApiKey,
  Device,
  Invoice,
  ModelUsage,
  Session,
  UsagePoint,
  User,
} from "@/types";

export const mockUser: User = {
  id: "usr_01",
  name: "Avery Chen",
  email: "avery@opencode.dev",
  avatarColor: "from-blue-500 to-purple-500",
  plan: "pro",
  joinedAt: "2024-03-12T10:00:00Z",
  bio: "Full-stack engineer. Loves Rust, good coffee, and well-typed code.",
  location: "San Francisco, CA",
  defaultModel: "claude-3.5-sonnet",
};

export const presetAccounts: Array<{
  email: string;
  name: string;
  plan: User["plan"];
  avatarColor: string;
}> = [
  {
    email: "avery@opencode.dev",
    name: "Avery Chen",
    plan: "pro",
    avatarColor: "from-blue-500 to-purple-500",
  },
  {
    email: "jordan@opencode.dev",
    name: "Jordan Park",
    plan: "team",
    avatarColor: "from-pink-500 to-orange-500",
  },
  {
    email: "demo@opencode.dev",
    name: "Demo User",
    plan: "free",
    avatarColor: "from-emerald-500 to-cyan-500",
  },
];

const projects = [
  "opencode-core",
  "personal-blog",
  "design-system",
  "finance-tracker",
  "ml-playground",
  "company-website",
];

const filePaths = [
  "src/components/Button.tsx",
  "src/lib/auth.ts",
  "app/api/chat/route.ts",
  "src/utils/format.ts",
  "prisma/schema.prisma",
  "components/dashboard/Sidebar.tsx",
  "src/hooks/useLocalStore.ts",
  "lib/tokens.ts",
  "app/(auth)/signin/page.tsx",
  "src/server/db.ts",
];

const prompts = [
  "Refactor this function to use the new Result type",
  "Add proper error handling for the streaming case",
  "Why is this useEffect running on every render?",
  "Generate TypeScript types from this JSON schema",
  "Explain what this regex does in plain English",
  "Write unit tests for the date formatting utility",
  "Convert this class component to a function component",
  "Optimize this query — it takes 3s on a million rows",
  "Add JSDoc comments to all exported functions",
  "Help me debug this race condition in the WebSocket handler",
];

const codeSnippets = [
  "Here's a refactored version using async/await and proper error boundaries...",
  "The issue is that your dependency array is missing the user object...",
  "I've extracted the logic into a custom hook for better testability...",
  "Consider using zod for runtime validation alongside your types...",
  "Here's the optimized version with an index hint and batched writes...",
];

function rand<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function isoDaysAgo(days: number, hour = randInt(0, 23), min = randInt(0, 59)) {
  const d = new Date();
  d.setDate(d.getDate() - days);
  d.setHours(hour, min, 0, 0);
  return d.toISOString();
}

export const mockSessions: Session[] = Array.from({ length: 48 }, (_, i) => {
  const model = rand([
    "claude-3.5-sonnet",
    "claude-3-opus",
    "gpt-4o",
    "gpt-4o-mini",
    "gemini-1.5-pro",
    "o1-preview",
  ]) as Session["model"];
  const inputTokens = randInt(400, 12000);
  const outputTokens = randInt(200, 6000);
  const status: Session["status"] =
    Math.random() < 0.9 ? "success" : Math.random() < 0.7 ? "error" : "aborted";
  const dayOffset = i < 8 ? 0 : i < 18 ? 1 : i < 32 ? randInt(2, 6) : randInt(7, 60);
  return {
    id: `ses_${String(i + 1).padStart(3, "0")}`,
    title: rand(prompts).slice(0, 60),
    project: rand(projects),
    filePath: rand(filePaths),
    prompt: rand(prompts),
    response: rand(codeSnippets),
    model,
    inputTokens,
    outputTokens,
    durationMs: randInt(800, 18000),
    status,
    createdAt: isoDaysAgo(dayOffset),
    deviceId: rand(["dev_01", "dev_02", "dev_03", "dev_04"]),
    filesTouched: Array.from({ length: randInt(1, 4) }, () => rand(filePaths)),
  };
}).sort((a, b) => +new Date(b.createdAt) - +new Date(a.createdAt));

export const mockDevices: Device[] = [
  {
    id: "dev_01",
    name: "MacBook Pro 16″",
    type: "mac",
    os: "macOS 15.1 Sequoia",
    browser: "opencode CLI 0.42.1",
    ip: "73.222.119.4",
    city: "San Francisco",
    country: "United States",
    lastActive: new Date(Date.now() - 1000 * 60 * 3).toISOString(),
    current: true,
    trusted: true,
  },
  {
    id: "dev_02",
    name: "iPhone 15 Pro",
    type: "ios",
    os: "iOS 18.1",
    browser: "opencode Mobile 1.2.0",
    ip: "73.222.119.4",
    city: "San Francisco",
    country: "United States",
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(),
    current: false,
    trusted: true,
  },
  {
    id: "dev_03",
    name: "ThinkPad X1 Carbon",
    type: "windows",
    os: "Windows 11 Pro",
    browser: "opencode CLI 0.41.8",
    ip: "104.28.42.91",
    city: "Austin",
    country: "United States",
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(),
    current: false,
    trusted: true,
  },
  {
    id: "dev_04",
    name: "Chrome on iMac",
    type: "web",
    os: "macOS 14.6",
    browser: "Chrome 131.0",
    ip: "172.58.40.12",
    city: "Brooklyn",
    country: "United States",
    lastActive: new Date(Date.now() - 1000 * 60 * 60 * 24 * 11).toISOString(),
    current: false,
    trusted: false,
  },
];

export const mockInvoices: Invoice[] = [
  {
    id: "inv_001",
    number: "OC-2025-0007",
    amount: 20,
    currency: "USD",
    status: "paid",
    issuedAt: "2025-11-01T00:00:00Z",
    periodStart: "2025-11-01T00:00:00Z",
    periodEnd: "2025-12-01T00:00:00Z",
    plan: "pro",
  },
  {
    id: "inv_002",
    number: "OC-2025-0006",
    amount: 20,
    currency: "USD",
    status: "paid",
    issuedAt: "2025-10-01T00:00:00Z",
    periodStart: "2025-10-01T00:00:00Z",
    periodEnd: "2025-11-01T00:00:00Z",
    plan: "pro",
  },
  {
    id: "inv_003",
    number: "OC-2025-0005",
    amount: 20,
    currency: "USD",
    status: "paid",
    issuedAt: "2025-09-01T00:00:00Z",
    periodStart: "2025-09-01T00:00:00Z",
    periodEnd: "2025-10-01T00:00:00Z",
    plan: "pro",
  },
  {
    id: "inv_004",
    number: "OC-2025-0004",
    amount: 0,
    currency: "USD",
    status: "paid",
    issuedAt: "2025-08-01T00:00:00Z",
    periodStart: "2025-08-01T00:00:00Z",
    periodEnd: "2025-09-01T00:00:00Z",
    plan: "free",
  },
];

export const mockApiKeys: ApiKey[] = [
  {
    id: "key_01",
    name: "Local CLI",
    prefix: "sk-oc-a8f2…",
    createdAt: "2024-09-14T11:24:00Z",
    lastUsed: new Date(Date.now() - 1000 * 60 * 12).toISOString(),
    scopes: ["chat", "completions", "read"],
  },
  {
    id: "key_02",
    name: "CI Pipeline",
    prefix: "sk-oc-19bc…",
    createdAt: "2024-07-02T08:00:00Z",
    lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(),
    scopes: ["read"],
  },
  {
    id: "key_03",
    name: "Zapier Integration",
    prefix: "sk-oc-4e7d…",
    createdAt: "2024-05-21T14:11:00Z",
    lastUsed: new Date(Date.now() - 1000 * 60 * 60 * 24 * 21).toISOString(),
    scopes: ["chat"],
  },
];

export const mockUsage: UsagePoint[] = Array.from({ length: 30 }, (_, i) => {
  const d = new Date();
  d.setDate(d.getDate() - (29 - i));
  const weekday = d.getDay();
  const baseIn = weekday === 0 || weekday === 6 ? 4000 : 22000;
  const baseOut = weekday === 0 || weekday === 6 ? 2500 : 13000;
  return {
    date: d.toISOString().slice(0, 10),
    inputTokens: baseIn + randInt(-4000, 8000),
    outputTokens: baseOut + randInt(-2000, 5000),
    requests: Math.floor((baseIn + baseOut) / 800) + randInt(-5, 15),
  };
});

export const mockModelUsage: ModelUsage[] = [
  { model: "claude-3.5-sonnet", tokens: 482000, share: 0.42, color: "#007AFF" },
  { model: "gpt-4o", tokens: 318000, share: 0.28, color: "#34C759" },
  { model: "claude-3-opus", tokens: 156000, share: 0.14, color: "#AF52DE" },
  { model: "gemini-1.5-pro", tokens: 98000, share: 0.09, color: "#FF9500" },
  { model: "gpt-4o-mini", tokens: 64000, share: 0.05, color: "#FF2D55" },
  { model: "o1-preview", tokens: 22000, share: 0.02, color: "#5AC8FA" },
];

export const plans = [
  {
    id: "free" as const,
    name: "Free",
    price: 0,
    description: "For curious tinkerers and weekend projects.",
    features: [
      "100 completions / month",
      "GPT-4o mini & Claude 3 Haiku",
      "1 active device",
      "Community support",
    ],
    cta: "Get started",
  },
  {
    id: "pro" as const,
    name: "Pro",
    price: 20,
    description: "For working developers who ship every day.",
    features: [
      "Unlimited completions",
      "All frontier models",
      "5 active devices",
      "Code history & search",
      "Priority email support",
    ],
    cta: "Upgrade to Pro",
    highlight: true,
  },
  {
    id: "team" as const,
    name: "Team",
    price: 40,
    description: "Per seat. Built for collaborative engineering teams.",
    features: [
      "Everything in Pro",
      "Unlimited devices",
      "Shared workspaces",
      "Centralized billing",
      "SSO & SCIM",
      "Dedicated success manager",
    ],
    cta: "Start a team",
  },
];
