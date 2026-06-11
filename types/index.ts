export type Plan = "free" | "pro" | "team";

export type Model =
  | "claude-3.5-sonnet"
  | "claude-3-opus"
  | "gpt-4o"
  | "gpt-4o-mini"
  | "gemini-1.5-pro"
  | "o1-preview";

export type DeviceType = "mac" | "windows" | "linux" | "ios" | "android" | "web";

export type SessionStatus = "success" | "error" | "aborted";

export interface User {
  id: string;
  name: string;
  email: string;
  avatarColor: string;
  plan: Plan;
  joinedAt: string;
  bio?: string;
  location?: string;
  defaultModel: Model;
}

export interface Session {
  id: string;
  title: string;
  project: string;
  filePath: string;
  prompt: string;
  response: string;
  model: Model;
  inputTokens: number;
  outputTokens: number;
  durationMs: number;
  status: SessionStatus;
  createdAt: string;
  deviceId: string;
  filesTouched: string[];
}

export interface Device {
  id: string;
  name: string;
  type: DeviceType;
  os: string;
  browser?: string;
  ip: string;
  city: string;
  country: string;
  lastActive: string;
  current: boolean;
  trusted: boolean;
}

export interface Invoice {
  id: string;
  number: string;
  amount: number;
  currency: "USD";
  status: "paid" | "pending" | "failed";
  issuedAt: string;
  periodStart: string;
  periodEnd: string;
  plan: Plan;
  pdfUrl?: string;
}

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  createdAt: string;
  lastUsed?: string;
  scopes: string[];
}

export interface UsagePoint {
  date: string;
  inputTokens: number;
  outputTokens: number;
  requests: number;
}

export interface ModelUsage {
  model: Model;
  tokens: number;
  share: number;
  color: string;
}
