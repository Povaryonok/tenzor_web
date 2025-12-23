import { Card } from "@/components/common/Card";

const team = [
  {
    name: "Иван Петров",
    role: "Генеральный директор",
    linkedin: "#",
  },
  {
    name: "Анна Смирнова",
    role: "Директор по продукту",
    linkedin: "#",
  },
  {
    name: "Сергей Кузнецов",
    role: "Руководитель направления внедрений",
    linkedin: "#",
  },
];

const directions = [
  "Электронный документооборот с контрагентами и госорганами",
  "Онлайн-сервисы сдачи регламентированной отчетности",
  "Интеграция с бухгалтерскими и учетными системами",
  "Сопровождение и поддержка пользователей по всей стране",
];

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-10">
      <section className="space-y-4">
        <h1 className="text-3xl font-semibold">О компании</h1>
        <p className="text-slate-300">
          ООО &quot;Компания &quot;Тензор&quot; — российская IT‑компания, которая
          разрабатывает и развивает сервисы электронного документооборота и
          онлайн‑отчетности для бизнеса и государственных организаций.
        </p>
        <p className="text-slate-300">
          Наши решения помогают компаниям переходить от бумажных процессов к
          электронным: обмениваться юридически значимыми документами,
          сдавать отчётность через интернет и интегрировать эти процессы с
          учётными системами.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Команда</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {team.map((member) => (
            <Card key={member.name}>
              <div className="mb-3 h-16 w-16 rounded-full bg-slate-800" />
              <h3 className="text-base font-semibold">{member.name}</h3>
              <p className="text-sm text-slate-400">{member.role}</p>
              <a
                href={member.linkedin}
                className="mt-2 inline-flex text-xs text-primary"
              >
                LinkedIn
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <h2 className="mb-2 text-xl font-semibold">Достижения и компетенции</h2>
          <ul className="list-disc space-y-1 pl-4 text-sm text-slate-300">
            <li>Опыт внедрения электронного документооборота в компаниях с
              распределённой филиальной сетью.</li>
            <li>Успешные проекты по автоматизации сдачи отчётности для
              коммерческих организаций и госучреждений.</li>
            <li>Экспертиза в области российского законодательства в части
              электронных документов и электронной подписи.</li>
          </ul>
        </Card>
        <Card>
          <h2 className="mb-2 text-xl font-semibold">Направления деятельности</h2>
          <ul className="list-disc space-y-1 pl-4 text-sm text-slate-300">
            {directions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </Card>
      </section>
    </div>
  );
}
