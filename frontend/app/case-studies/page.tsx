"use client";

import { useState } from "react";
import { CaseStudyCard, type CaseStudy } from "@/components/marketing/CaseStudyCard";

const CASES: CaseStudy[] = [
  {
    slug: "distribution-edo-reporting",
    title: "Дистрибуция: переход на электронный документооборот и онлайн-отчётность",
    industry: "Дистрибуция",
    summary:
      "Внедрение ЭДО с контрагентами и сервиса сдачи отчётности во все контролирующие органы.",
    result: "Сокращение сроков обмена документами с партнёрами с недель до 1–2 дней и снижение числа ошибок в отчётности.",
  },
  {
    slug: "retail-edo-integration",
    title: "Федеральный ритейл: интеграция ЭДО с учётной системой",
    industry: "Ритейл",
    summary:
      "Связка электронного документооборота с бухгалтерской системой для автоматического формирования и отправки документов.",
    result: "Снижение доли ручного ввода данных более чем на 50% и уменьшение числа расхождений в первичных документах.",
  },
  {
    slug: "services-reporting-control",
    title: "Сфера услуг: контроль сроков отчётности и уведомления",
    industry: "Услуги",
    summary:
      "Настройка единого календаря отчётности и уведомлений о дедлайнах для нескольких юридических лиц.",
    result:
      "Полное устранение просроченных отчётов и снижение рисков штрафов со стороны контролирующих органов.",
  },
];

const INDUSTRIES = ["Все отрасли", "Дистрибуция", "Ритейл", "Услуги"];

export default function CaseStudiesPage() {
  const [industry, setIndustry] = useState("Все отрасли");

  const filtered =
    industry === "Все отрасли"
      ? CASES
      : CASES.filter((c) => c.industry === industry);

  return (
    <>
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold">Кейсы внедрения</h1>
        <p className="text-slate-300">
          Реальные проекты по автоматизации процессов и повышению прозрачности
          бизнеса с использованием решений компании «Тензор».
        </p>
      </section>

      <section className="space-y-4">
        <div className="flex flex-wrap items-center gap-3 text-sm">
          <span className="text-slate-400">Отрасль:</span>
          {INDUSTRIES.map((item) => (
            <button
              key={item}
              onClick={() => setIndustry(item)}
              className={`rounded-full border px-3 py-1 ${
                industry === item
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-slate-700 text-slate-300 hover:border-primary/60"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((c) => (
            <CaseStudyCard key={c.slug} caseStudy={c} />
          ))}
        </div>
      </section>
    </>
  );
}
