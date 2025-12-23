"use client";

import { useState } from "react";
import { Button } from "@/components/common/Button";
import { toast } from "sonner";
import * as authApi from "@/lib/api/auth";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [isSubmitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Введите email");
      return;
    }
    setSubmitting(true);
    try {
      await authApi.forgotPassword(email);
      toast.success("Ссылка для восстановления пароля отправлена на email.");
    } catch {
      toast.error("Не удалось отправить письмо. Попробуйте позже.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-[calc(100vh-4rem-4rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md rounded-xl border border-slate-800 bg-slate-900/80 p-6 shadow-xl">
        <h1 className="mb-2 text-xl font-semibold">Восстановление пароля</h1>
        <p className="mb-6 text-sm text-slate-400">
          Укажите email, на который зарегистрирован аккаунт. Мы отправим ссылку
          для сброса пароля.
        </p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Email</label>
            <input
              type="email"
              className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <Button type="submit" disabled={isSubmitting} className="w-full">
            {isSubmitting ? "Отправка..." : "Отправить ссылку"}
          </Button>
        </form>
      </div>
    </div>
  );
}
