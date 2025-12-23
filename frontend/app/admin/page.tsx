export default function AdminHomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Админ‑панель</h1>
      <p className="text-sm text-slate-300">
        Здесь можно управлять пользователями, заявками и подписками.
      </p>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">Пользователи</h2>
          <p className="mt-1 text-sm text-slate-400">
            Просмотр и управление зарегистрированными пользователями.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">Заявки</h2>
          <p className="mt-1 text-sm text-slate-400">
            Список входящих заявок с сайта и их статусы.
          </p>
        </div>
        <div className="rounded-lg border border-slate-800 bg-slate-900/80 p-4">
          <h2 className="text-sm font-medium text-slate-200">Подписки</h2>
          <p className="mt-1 text-sm text-slate-400">
            Активные подписки клиентов по тарифным планам.
          </p>
        </div>
      </div>
    </div>
  );
}
