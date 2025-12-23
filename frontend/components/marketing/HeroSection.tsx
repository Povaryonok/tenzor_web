import { Button } from "@/components/common/Button";
import { Modal } from "@/components/common/Modal";
import { LeadForm } from "@/components/forms/LeadForm";
import Image from "next/image";

export function HeroSection() {
  return (
    <section className="mx-auto flex max-w-6xl flex-col items-center gap-8 px-4 py-16 text-center md:flex-row md:text-left">
      <div className="flex-1 space-y-6">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl">
          Цифровая платформа для электронного документооборота и отчетности
        </h1>
        <p className="text-lg text-slate-300">
          ООО «Компания «Тензор» — IT‑компания, которая разрабатывает
          программные решения для автоматизации бизнес‑процессов и работы
          с электронной отчётностью.
        </p>
        <div className="flex flex-col gap-3 md:flex-row">
          <Modal
            title="Запросить демо"
            description="Оставьте контакты, и менеджер свяжется с вами в течение рабочего дня."
            trigger={<Button>Запросить демо</Button>}
          >
            <LeadForm />
          </Modal>
          <Button variant="secondary">Связаться с отделом продаж</Button>
        </div>
        <div className="flex flex-wrap gap-6 text-sm text-slate-300">
          <div>
            <div className="text-xl font-semibold text-primary">500+</div>
            клиентов по России
          </div>
          <div>
            <div className="text-xl font-semibold text-primary">15 лет</div>
            экспертизы в автоматизации
          </div>
          <div>
            <div className="text-xl font-semibold text-primary">99.9%</div>
            доступность сервисов
          </div>
        </div>
      </div>

      <div className="flex-1">
        <div className="relative h-64 overflow-hidden rounded-2xl shadow-xl">
          <Image
            src="/poster.png"
            alt="Компания Тензор"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
