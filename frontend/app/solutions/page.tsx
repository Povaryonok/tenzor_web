import { Card } from "@/components/common/Card";
import Link from "next/link";

const solutions = [
  {
    slug: "edo",
    title: "Электронный документооборот",
    description:
      "Обмен счетами, актами, накладными и договорами в электронном виде с юридически значимой подписью.",
  },
  {
    slug: "reporting",
    title: "Онлайн-отчётность",
    description:
      "Подготовка и отправка регламентированной отчётности во все контролирующие органы из единого сервиса.",
  },
  {
    slug: "compliance",
    title: "Контроль и соответствие требованиям",
    description:
      "Мониторинг сроков сдачи отчётности, контроль статусов документов и уведомления о важных событиях.",
  },
  {
    slug: "integration",
    title: "Интеграция с учётными системами",
    description:
      "Обмен данными с бухгалтерскими системами и ERP для сокращения ручного ввода и исключения ошибок.",
  },
];

export default function SolutionsPage() {
  return (
    <>
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold">Отраслевые решения</h1>
        <p className="text-slate-300">
          Готовые модули и кастомизируемые решения для различных отраслей:
          промышленность, ритейл, услуги, госсектор.
        </p>
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        {solutions.map((solution) => (
          <Link key={solution.slug} href={`/solutions/${solution.slug}`}>
            <Card className="h-full cursor-pointer hover:border-primary">
              <h2 className="mb-1 text-xl font-semibold">{solution.title}</h2>
              <p className="text-sm text-slate-300">{solution.description}</p>
              <p className="mt-3 text-xs text-primary">
                Подробнее об отраслевых сценариях →
              </p>
            </Card>
          </Link>
        ))}
      </section>
    </>
  );
}
