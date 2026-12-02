import { Suspense } from "react";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import Sidebar from "@/components/layouts/Sidebar";
import TanstackProvider from "@/provider/TanstackProvider";

async function ProtectedDashboardShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const { userId } = await auth();

  if (!userId) {
    redirect("/login");
  }

  return (
    <main className="w-full min-h-screen bg-white">
      <Sidebar />
      <div className="md:ml-[240px] min-w-0 px-4 sm:px-6 lg:px-8 pt-6 md:pt-8 bg-white text-black">
        {children}
      </div>
    </main>
  );
}

export default function DashboardLayout({
  children,
}: LayoutProps<"/dashboard">) {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-white text-gray-500 text-sm font-mono">
          Loading dashboard...
        </div>
      }
    >
      <ProtectedDashboardShell>
        <TanstackProvider>{children}</TanstackProvider>
      </ProtectedDashboardShell>
    </Suspense>
  );
}
