"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { useLocalStore } from "@/lib/use-local-store";
import { mockUser, presetAccounts } from "@/lib/mock-data";
import { type User } from "@/types";

interface AuthContextValue {
  user: User | null;
  loading: boolean;
  signIn: (email: string) => Promise<User>;
  signOut: () => void;
  updateUser: (patch: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const SESSION_KEY = "oc_session";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession, hydrated] = useLocalStore<{ email: string } | null>(
    SESSION_KEY,
    null,
  );
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!hydrated) return;
    if (!session) {
      setUser(null);
      return;
    }
    const preset = presetAccounts.find((a) => a.email === session.email);
    setUser({
      ...mockUser,
      email: session.email,
      name: preset?.name ?? mockUser.name,
      plan: preset?.plan ?? mockUser.plan,
      avatarColor: preset?.avatarColor ?? mockUser.avatarColor,
    });
  }, [session, hydrated]);

  const signIn = async (email: string) => {
    await new Promise((r) => setTimeout(r, 700));
    const preset = presetAccounts.find((a) => a.email === email);
    const u: User = {
      ...mockUser,
      email,
      name: preset?.name ?? email.split("@")[0],
      plan: preset?.plan ?? "free",
      avatarColor: preset?.avatarColor ?? "from-blue-500 to-purple-500",
    };
    setSession({ email });
    setUser(u);
    return u;
  };

  const signOut = () => {
    setSession(null);
    setUser(null);
  };

  const updateUser = (patch: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...patch } : prev));
  };

  return (
    <AuthContext.Provider
      value={{ user, loading: !hydrated, signIn, signOut, updateUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
