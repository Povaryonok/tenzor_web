import { notFound } from "next/navigation";
import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { ContactForm } from "@/components/forms/ContactForm";

const CASES = {
  "distribution-edo-reporting": {
    title: "Дистрибуция: переход на электронный документооборот и онлайн-отчётность",
    industry: "Дистрибуция",
    problem:
      "Бумажный обмен документами с десятками контрагентов и ручная подготовка отчётности для нескольких юрлиц.",
    solution:
      "Внедрение системы ЭДО с ключевыми партнёрами и сервиса отправки отчётности во все контролирующие органы из единого кабинета.",
    process: [
      "Анализ текущих схем обмена документами и порядка сдачи отчётности.",
      "Подключение контрагентов к электронному документообороту и настройка форматов документов.",
      "Настройка календаря отчётности и автоматизации отправки отчётов для юрлиц и филиалов.",
    ],
    results: [
      "Сокращение сроков обмена документами с партнёрами с недель до 1–2 дней.",
      "Уменьшение количества ошибок и возвратов отчётности за счёт предварительной проверки.",
      "Снижение затрат на печать, доставку и хранение бумажных документов.",
    ],
    testimonial: "Переход на ЭДО и онлайн-отчётность заметно упростил работу бухгалтерии и ускорил взаимодействие с партнёрами и контролирующими органами.",
  },
  "retail-edo-integration": {
    title: "Федеральный ритейл: интеграция ЭДО с учётной системой",
    industry: "Ритейл",
    problem:
      "Разрозненный учёт первичных документов и ручной перенос данных из системы ЭДО в бухгалтерию.",
    solution:
      "Интеграция сервиса электронного документооборота с бухгалтерской системой для автоматической обработки входящих и исходящих документов.",
    process: [
      "Описание цепочек движения документов между магазинами, центральным офисом и контрагентами.",
      "Настройка двустороннего обмена данными между системой ЭДО и учётной системой.",
      "Тестирование интеграции на пилотных точках и поэтапное масштабирование на всю сеть.",
    ],
    results: [
      "Снижение доли ручного ввода данных более чем на 50%.",
      "Сокращение числа расхождений в первичных документах и времени на их сверку.",
      "Ускорение закрытия периодов за счёт автоматизированной обработки документации.",	
    ],
    testimonial:
      "Интеграция ЭДО с учётной системой позволила снять нагрузку с бухгалтеров и повысила точность финансовых данных.",
  },
  "services-reporting-control": {
    title: "Сфера услуг: контроль сроков и статусов отчётности",
    industry: "Услуги",
    problem:
      "Разные ответственные за отчётность по юрлицам и филиалам, отсутствие единой картины по срокам и статусам сдачи отчётов.",
    solution:
      "Внедрение единого сервиса контроля отчётности с календарём сроков, статусами по каждому отчёту и уведомлениями ответственным.",
    process: [
      "Сбор информации о текущих обязанностях и календарях сдачи отчётности по юрлицам.",
      "Настройка единого календаря и маршрутов согласования и отправки отчётов.",
      "Запуск системы уведомлений и регламентов по контролю статусов.",
    ],
    results: [
      "Полное устранение просроченных отчётов и снижение риска штрафов.",
      "Повышение прозрачности ответственности за каждый отчёт и его статус.",
      "Сокращение времени на подготовку консолидированной отчётности для руководства.",
    ],
    testimonial:
      "Мы получили централизованный контроль отчётности по всем юрлицам и больше не боимся пропустить важные сроки.",
  },
} as const;

export default function CaseStudyDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const data = CASES[params.slug as keyof typeof CASES];

  if (!data) {
    notFound();
  }

  return (
    <div className="space-y-8">
      <section className="space-y-2">
        <p className="text-xs uppercase text-slate-400">{data.industry}</p>
        <h1 className="text-3xl font-semibold">{data.title}</h1>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Задача клиента</h2>
          <p className="text-sm text-slate-300">{data.problem}</p>
          <h2 className="mt-4 text-xl font-semibold">Предложенное решение</h2>
          <p className="text-sm text-slate-300">{data.solution}</p>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Процесс реализации</h2>
          <ul className="list-decimal space-y-1 pl-4 text-sm text-slate-300">
            {data.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <div>
          <h2 className="mb-2 text-xl font-semibold">Достигнутые результаты</h2>
          <ul className="list-disc space-y-1 pl-4 text-sm text-emerald-300">
            {data.results.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <h2 className="text-xl font-semibold">Отзыв клиента</h2>
          <p className="text-sm text-slate-300 italic">
            «{data.testimonial}»
          </p>
        </div>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">Связаться с нами</h2>
        <p className="text-sm text-slate-300">
          Оставьте запрос, если хотите реализовать похожий проект в своей
          компании.
        </p>
        <Modal
          title="Связаться по поводу кейса"
          description="Укажите контактные данные и кратко опишите задачу."
          trigger={<Button>Связаться с нами</Button>}
        >
          <ContactForm />
        </Modal>
      </section>
    </div>
  );
}
