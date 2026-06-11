import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AuthProvider } from "@/components/auth-provider";
import { ToastShell } from "@/components/ui/toast";

export const metadata: Metadata = {
  title: "opencode — Your AI coding workspace",
  description:
    "Track every prompt, model, and device. A minimal, modern dashboard for the opencode client.",
  applicationName: "opencode",
  authors: [{ name: "opencode" }],
  keywords: [
    "opencode",
    "AI",
    "code",
    "dashboard",
    "developer tools",
    "Claude",
    "GPT",
  ],
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <ThemeProvider>
          <AuthProvider>
            <ToastShell>{children}</ToastShell>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
