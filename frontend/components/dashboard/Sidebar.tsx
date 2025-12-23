"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";

const links = [
  { href: "/dashboard", label: "Обзор" },
  { href: "/dashboard/profile", label: "Профиль" },
  { href: "/dashboard/subscriptions", label: "Подписки" },
  { href: "/dashboard/support", label: "Поддержка" },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside className="w-56 border-r border-slate-800 bg-slate-950/80">
      <div className="border-b border-slate-800 p-4 text-xs text-slate-400">
        {session?.user?.email && (
          <div className="mb-1 truncate text-slate-200">
            {session.user.email}
          </div>
        )}
        <button
          onClick={() => signOut({ callbackUrl: "/" })}
          className="text-xs text-slate-400 hover:text-slate-100"
        >
          Выйти
        </button>
      </div>
      <nav className="flex flex-col gap-1 p-4 text-sm">
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "rounded-md px-3 py-2 text-slate-300 hover:bg-slate-800 hover:text-slate-50",
              pathname === link.href && "bg-slate-800 text-slate-50",
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
