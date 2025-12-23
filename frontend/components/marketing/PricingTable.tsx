import { SubscribeButton } from "@/components/dashboard/SubscribeButton";

const plans = [
  {
    id: "basic",
    name: "Отчётность Старт",
    price: "4 900 ₽/мес",
    description:
      "Для небольших компаний с одним юридическим лицом и базовым объёмом отчетности.",
    features: [
      "Сдача отчётности во все основные контролирующие органы",
      "1 юридическое лицо",
      "Напоминания о сроках сдачи отчётности",
      "Email‑поддержка в рабочее время",
    ],
  },
  {
    id: "pro",
    name: "Отчётность и ЭДО",
    price: "14 900 ₽/мес",
    description:
      "Для компаний, которые хотят совместить онлайн‑отчётность и электронный документооборот.",
    features: [
      "Сдача отчётности во все ведомства",
      "ЭДО с контрагентами и партнёрами",
      "До 5 юридических лиц",
      "Интеграция с учётной системой",
      "Приоритетная поддержка",
    ],
  },
  {
    id: "enterprise",
    name: "Корпоративный",
    price: "Индивидуально",
    description:
      "Для холдингов и распределённых компаний с особыми требованиями к интеграции и SLA.",
    features: [
      "Неограниченное количество юрлиц и филиалов",
      "Персональный менеджер и расширенный SLA",
      "Гибкая интеграция с ERP и внутренними системами",
      "Индивидуальные настройки безопасности и доступа",
    ],
  },
];

export function PricingTable() {
  return (
    <div className="grid gap-6 md:grid-cols-3">
      {plans.map((plan) => (
        <div
          key={plan.id}
          className="flex flex-col rounded-xl border border-slate-800 bg-slate-900/70 p-6"
        >
          <div className="mb-4">
            <h3 className="text-lg font-semibold text-slate-50">
              {plan.name}
            </h3>
            <p className="mt-2 text-2xl font-bold text-slate-50">
              {plan.price}
            </p>
            <p className="mt-2 text-sm text-slate-300">
              {plan.description}
            </p>
          </div>

          <ul className="mb-6 flex-1 space-y-1 text-sm text-slate-300">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto">
            <SubscribeButton plan={plan.id} />
          </div>
        </div>
      ))}
    </div>
  );
}
