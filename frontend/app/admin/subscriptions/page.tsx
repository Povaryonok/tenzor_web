import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

type AdminSubscription = {
  id: string;
  userId: string;
  plan: string;
  status: string;
  createdAt: string;
};

export default async function AdminSubscriptionsPage() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken as string | undefined;

  let subscriptions: AdminSubscription[] = [];
  let errorMessage: string | null = null;

  if (accessToken) {
    try {
      const res = await fetch(
        "http://localhost:3001/subscriptions/admin",
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
          },
          cache: "no-store",
        },
      );

      if (!res.ok) {
        errorMessage = `Ошибка загрузки подписок: ${res.status} ${res.statusText}`;
      } else {
        subscriptions = await res.json();
      }
    } catch (error: any) {
      errorMessage = `Ошибка запроса: ${String(error)}`;
    }
  } else {
    errorMessage = "Нет accessToken в сессии";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Подписки</h1>

      {errorMessage && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      {subscriptions.length === 0 && !errorMessage ? (
        <p className="text-sm text-slate-300">
          Пока нет оформленных подписок.
        </p>
      ) : null}

      {subscriptions.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-4 py-2">Пользователь</th>
                <th className="px-4 py-2">Тариф</th>
                <th className="px-4 py-2">Статус</th>
                <th className="px-4 py-2">Создана</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {subscriptions.map((sub) => (
                <tr key={sub.id}>
                  <td className="px-4 py-2 text-xs text-slate-400">
                    {sub.userId}
                  </td>
                  <td className="px-4 py-2">{sub.plan}</td>
                  <td className="px-4 py-2">{sub.status}</td>
                  <td className="px-4 py-2 text-xs text-slate-400">
                    {new Date(sub.createdAt).toLocaleString("ru-RU")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
