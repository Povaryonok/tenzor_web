export default function Testimonials() {
  const testimonials = [
    {
      name: 'Анна Петрова',
      role: 'Директор, ООО "Логистика+"',
      text: 'Система сократила время обработки заказов на 40%. Рекомендуем!',
    },
    {
      name: 'Иван Сидоров',
      role: 'CTO, Группа компаний "Промышленность"',
      text: 'Отличная поддержка и гибкость решений. Внедрили за 2 недели.',
    },
  ]

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">Отзывы клиентов</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((t, i) => (
            <blockquote key={i} className="p-6 bg-white rounded-lg shadow-sm">
              <p className="text-gray-700 italic mb-4">"{t.text}"</p>
              <footer>
                <div className="font-semibold">{t.name}</div>
                <div className="text-gray-600 text-sm">{t.role}</div>
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}