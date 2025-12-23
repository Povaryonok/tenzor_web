"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  registerSchema,
  type RegisterFormValues,
} from "@/lib/validation";
import { toast } from "sonner";
import { Button } from "@/components/common/Button";
import { useRouter } from "next/navigation";
import * as authApi from "@/lib/api/auth";

export function RegisterForm() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (values: RegisterFormValues) => {
    try {
      await authApi.registerUser({
        fullName: values.fullName,
        email: values.email,
        password: values.password,
      });

      toast.success(
        "Регистрация прошла успешно. Проверьте email для подтверждения."
      );
      router.push("/login");
    } catch {
      toast.error("Не удалось зарегистрировать пользователя.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label className="mb-1 block text-sm font-medium">ФИ</label>
        <input
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
          {...register("fullName")}
        />
        {errors.fullName && (
          <p className="mt-1 text-xs text-red-400">
            {errors.fullName.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Email</label>
        <input
          type="email"
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
          {...register("email")}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-400">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">Пароль</label>
        <input
          type="password"
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
          {...register("password")}
        />
        {errors.password && (
          <p className="mt-1 text-xs text-red-400">
            {errors.password.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium">
          Подтверждение пароля
        </label>
        <input
          type="password"
          className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
          {...register("confirmPassword")}
        />
        {errors.confirmPassword && (
          <p className="mt-1 text-xs text-red-400">
            {errors.confirmPassword.message}
          </p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input
          type="checkbox"
          className="h-4 w-4 rounded border-slate-700 bg-slate-900"
          {...register("consent")}
        />
        <span>
          Согласен на обработку персональных данных и условиями использования.
        </span>
      </label>
      {errors.consent && (
        <p className="mt-1 text-xs text-red-400">{errors.consent.message}</p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Создание аккаунта..." : "Зарегистрироваться"}
      </Button>
    </form>
  );
}
