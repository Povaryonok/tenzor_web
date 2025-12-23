import { z } from "zod";

export const contactFormSchema = z.object({
  fullName: z.string().min(2, "Укажите ФИ полностью"),
  email: z.string().email("Введите корректный email"),
  phone: z
    .string()
    .min(5, "Введите телефон")
    .optional()
    .or(z.literal("")),
  company: z.string().min(2, "Укажите компанию"),
  message: z.string().min(10, "Опишите запрос"),
  solutionType: z.string().min(1, "Выберите интересующее решение"),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;

export const loginSchema = z.object({
  email: z.string().email("Введите корректный email"),
  password: z.string().min(1, "Введите пароль"),
  remember: z.boolean().optional(),
});

export type LoginFormValues = z.infer<typeof loginSchema>;

export const registerSchema = z
  .object({
    fullName: z.string().min(2, "Укажите ФИ полностью"),
    email: z.string().email("Введите корректный email"),
    password: z
      .string()
      .min(8, "Не менее 8 символов")
      .regex(/[A-Za-z]/, "Должны быть буквы")
      .regex(/\d/, "Должны быть цифры"),
    confirmPassword: z.string(),
    consent: z.literal(true, {
      errorMap: () => ({ message: "Необходимо согласие на обработку данных" }),
    }),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Пароли не совпадают",
    path: ["confirmPassword"],
  });

export type RegisterFormValues = z.infer<typeof registerSchema>;

export const leadFormSchema = contactFormSchema.pick({
  fullName: true,
  email: true,
  company: true,
  solutionType: true,
});

export type LeadFormValues = z.infer<typeof leadFormSchema>;
