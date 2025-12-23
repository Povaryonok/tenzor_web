import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { Sidebar } from "@/components/dashboard/Sidebar";

export default async function DashboardLayout({ children }: { children: ReactNode }) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect("/(auth)/login");
  }

  return (
    <div className="mx-auto flex max-w-6xl border border-slate-800 bg-slate-900/60">
      <Sidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
