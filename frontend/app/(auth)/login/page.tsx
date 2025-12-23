import Link from "next/link";
import { LoginForm } from "@/components/forms/LoginForm";

export default function LoginPage() {
  return (
    <>
      <h1 className="mb-2 text-xl font-semibold">Вход в личный кабинет</h1>
      <p className="mb-6 text-sm text-slate-400">
        Для управления подписками и обращениями войдите в аккаунт.
      </p>
      <LoginForm />
      <p className="mt-4 text-sm text-slate-400">
        Нет аккаунта?{" "}
        <Link href="/register" className="text-primary">
          Зарегистрироваться
        </Link>
      </p>
    </>
  );
}
