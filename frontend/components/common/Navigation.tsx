"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Главная" },
  { href: "/solutions", label: "Решения" },
  { href: "/case-studies", label: "Кейсы" },
  { href: "/pricing", label: "Тарифы" },
  { href: "/knowledge-base", label: "База знаний" },
  { href: "/about", label: "О компании" },

];

export function Navigation() {
  const pathname = usePathname();
  return (
    <nav className="hidden md:flex items-center gap-4">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          className={cn(
            "text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors",
            pathname === link.href && "text-slate-50"
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );
}
