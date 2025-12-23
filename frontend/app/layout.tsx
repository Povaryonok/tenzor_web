import "./../styles/globals.css";
import "./../styles/variables.css";
import type { Metadata } from "next";
import { ReactNode } from "react";
import { Toaster } from "sonner";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { SessionProviderWrapper } from "@/components/common/SessionProviderWrapper";

export const metadata: Metadata = {
  title: 'Компания "Тензор" — цифровые решения для бизнеса',
  description:
    "Функциональное, безопасное и производительное веб-приложение для оптимизации бизнес-процессов, обработки заявок и поддержки клиентов компании «Тензор».",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru">
      <body className="min-h-screen flex flex-col bg-slate-950 text-slate-50">
        <SessionProviderWrapper>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
          <Toaster richColors closeButton position="top-right" />
        </SessionProviderWrapper>
      </body>
    </html>
  );
}
