"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/common/Button";
import { toast } from "sonner";
import * as authApi from "@/lib/api/auth";

export default function ResetPasswordPage({
  params,
}: {
  params: { token: string };
}) {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password.length < 8) {
      toast.error("Пароль должен содержать не менее 8 символов.");
      return;
    }
    if (password !== confirm) {
      toast.error("Пароли не совпадают.");
      return;
    }

    setSubmitting(true);
    try {
      await authApi.resetPassword(params.token, password);
      toast.success("Пароль успешно изменён. Теперь можно войти.");
      router.push("/login");
    } catch {
      toast.error("Не удалось изменить пароль. Ссылка могла устареть.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem-4rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
        <h1 className="mb-2 text-xl font-semibold">Сброс пароля</h1>
        <p className="mb-6 text-sm text-slate-400">
          Придумайте новый пароль для вашего аккаунта.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">
              Новый пароль
            </label>
            <input
              type="password"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium">
              Подтверждение пароля
            </label>
            <input
              type="password"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Сохранение..." : "Сохранить пароль"}
          </Button>
        </form>
      </div>
    </div>
  );
}
