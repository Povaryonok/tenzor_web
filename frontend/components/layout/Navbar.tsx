"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../../hooks/useAuth";

export function Navbar() {
  const { user, isLoading, logout } = useAuth();
  const router = useRouter();

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <nav className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
      <Link href="/" className="font-semibold">
        MyApp
      </Link>

      {!isLoading && (
        <div className="flex items-center gap-3 text-sm">
          {!user && (
            <>
              <Link href="/login">Войти</Link>
              <Link href="/register">Регистрация</Link>
            </>
          )}

          {user && (
            <>
              {user.role === "admin" && (
                <Link href="/admin" className="font-medium">
                  Панель администратора
                </Link>
              )}
              <button onClick={handleLogout}>Выйти</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
