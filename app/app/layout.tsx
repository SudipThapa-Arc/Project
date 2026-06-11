import { Sidebar, MobileTabBar } from "@/components/app/sidebar";
import { Topbar } from "@/components/app/topbar";
import { AuthGate } from "@/components/auth-gate";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      <div className="flex min-h-screen">
        <Sidebar />
        <div className="flex min-w-0 flex-1 flex-col">
          <Topbar />
          <main className="flex-1 px-4 pb-28 pt-4 lg:px-6 lg:pb-10 lg:pt-6">
            {children}
          </main>
          <MobileTabBar />
        </div>
      </div>
    </AuthGate>
  );
}
