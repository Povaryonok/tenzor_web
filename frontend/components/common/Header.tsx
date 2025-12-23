"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession } from "next-auth/react";
import { Navigation } from "./Navigation";
import { Button } from "./Button";

export function Header() {
  const { data: session } = useSession();

  const isLoggedIn = !!session;
  const role = (session?.user as any)?.role;
  const isAdmin = role === "admin"

  return (
    <header className="border-b border-slate-800 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="flex items-center gap-2">
        <Image
            src="/logo.png"
            alt="Логотип компании Тензор"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="text-base font-semibold">
            ООО &quot;Компания &quot;Тензор&quot;
          </span>
        </Link>

        <Navigation />

        <div className="flex items-center gap-2">
          {isAdmin && (
            <Link href="/admin">
              <Button size="sm" variant="outline">
                Панель администратора
              </Button>
            </Link>
          )}

          {isLoggedIn ? (
            <Link href="/dashboard">
              <Button size="sm" variant="secondary">
                Личный кабинет
              </Button>
            </Link>
          ) : (
            <>
              <Link href="/login">
                <Button size="sm" variant="ghost">
                  Войти
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Регистрация</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
