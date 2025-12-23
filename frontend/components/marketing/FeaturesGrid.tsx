import { Card } from "@/components/common/Card";
import { Shield, BarChart3, Workflow, Rocket } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Юридически значимый документооборот",
    description:
      "Обмен счетами, актами и договорами в электронном виде с ЭП, признаваемой контролирующими органами.",
  },
  {
    icon: Workflow,
    title: "Электронная отчётность во все фонды",
    description:
      "Подготовка, проверка и отправка отчётности в ФНС, ПФР, ФСС, Росстат и другие ведомства из единого окна.",
  },
  {
    icon: BarChart3,
    title: "Контроль бизнеса и аналитика",
    description:
      "Отчёты и дашборды по клиентам, документам, срокам сдачи отчётности и загруженности подразделений.",
  },
  {
    icon: Rocket,
    title: "Интеграция и масштабирование",
    description:
      "Интеграция с учётными системами и CRM, поддержка филиальной сети и удалённой работы сотрудников.",
  },
];

export function FeaturesGrid() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h2 className="mb-6 text-2xl font-semibold">
        Прозрачность, эффективность и масштабируемость по умолчанию
      </h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="h-full">
            <feature.icon className="mb-3 h-6 w-6 text-primary" />
            <h3 className="mb-1 text-base font-semibold">{feature.title}</h3>
            <p className="text-sm text-slate-300">{feature.description}</p>
          </Card>
        ))}
      </div>
    </section>
  );
}
