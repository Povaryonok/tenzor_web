import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { AdminSidebar } from "./Sidebar";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const session = await getServerSession(authOptions);
  const role = (session?.user as any)?.role;

  if (!session || role !== "admin") {
    redirect("/");
  }

  return (
    <div className="mx-auto flex max-w-6xl border border-slate-800 bg-slate-900/60">
      <AdminSidebar />
      <div className="flex-1 p-6">{children}</div>
    </div>
  );
}
