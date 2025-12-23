export default function DashboardHomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Личный кабинет</h1>
      <p className="text-sm text-slate-300">
        Здесь отображается статус подписки, поддержка и актуальные новости
        компании.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">
            Активная подписка
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Информация будет загружена после интеграции с backend.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">
            Статус поддержки
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Нет открытых тикетов. Создайте обращение при необходимости.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">
            Последние новости
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Блок для новостей и анонсов релизов платформы.
          </p>
        </div>
      </div>
    </div>
  );
}
