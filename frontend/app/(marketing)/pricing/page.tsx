import { PricingTable } from "@/components/marketing/PricingTable";
import { Card } from "@/components/common/Card";

const faq = [
  {
    q: "Что входит в тариф для электронной отчётности?",
    a: "Подготовка и отправка отчётности во все контролирующие органы, обновления форм и техническая поддержка.",
  },
  {
    q: "Нужно ли платить за подключение ЭДО с каждым контрагентом?",
    a: "Базовый набор подключений включён в тариф, дополнительные подключаются по согласованным условиям.",
  },
  {
    q: "Можно ли начать с одного юридического лица и позже расширить?",
    a: "Да, вы можете подключать новые юрлица и филиалы по мере роста бизнеса без остановки работы сервиса.",
  },
];

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12">
      <section className="space-y-4 text-center">
        <h1 className="text-3xl font-semibold">Тарифы</h1>
        <p className="text-slate-300">
          Гибкие тарифные планы на сервисы электронного документооборота и
          онлайн‑отчётности для компаний разного масштаба.
        </p>
      </section>

      <section>
        <PricingTable />
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">FAQ по тарифам</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {faq.map((item) => (
            <Card key={item.q}>
              <h3 className="mb-1 text-sm font-semibold">{item.q}</h3>
              <p className="text-sm text-slate-300">{item.a}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
