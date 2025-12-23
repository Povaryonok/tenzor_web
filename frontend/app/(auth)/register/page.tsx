import Link from "next/link";
import { RegisterForm } from "@/components/forms/RegisterForm";

export default function RegisterPage() {
  return (
    <>
      <h1 className="mb-2 text-xl font-semibold">Регистрация</h1>
      <p className="mb-6 text-sm text-slate-400">
        Создайте аккаунт для доступа к демо, подпискам и поддержке.
      </p>
      <RegisterForm />
      <p className="mt-4 text-sm text-slate-400">
         Уже есть аккаунт?{" "}
          <Link href="/login" className="text-primary">
            Войти
          </Link>
</p>
    </>
  );
}
