"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/admin", label: "Обзор" },
  { href: "/admin/users", label: "Пользователи" },
  { href: "/admin/inquiries", label: "Заявки" },
  { href: "/admin/subscriptions", label: "Подписки" },
];

export function AdminSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-60 border-r border-slate-800 bg-slate-950/80">
      <div className="border-b border-slate-800 p-4 text-xs text-slate-400">
        Админ‑панель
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
