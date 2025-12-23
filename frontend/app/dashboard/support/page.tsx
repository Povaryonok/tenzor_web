import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

type SupportTicket = {
  id: string;
  fullName: string;
  email: string;
  message: string;
  status: string;
  createdAt: string;
};

export default async function SupportPage() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken as string | undefined;

  let tickets: SupportTicket[] = [];
  let errorMessage: string | null = null;

  if (accessToken) {
    try {
      const res = await fetch("http://localhost:3001/inquiries/my", {
  headers: {
    Authorization: `Bearer ${accessToken}`,
  },
  cache: "no-store",
});

      if (!res.ok) {
        errorMessage = `Ошибка загрузки запросов: ${res.status} ${res.statusText}`;
      } else {
        tickets = await res.json();
      }
    } catch (error: any) {
      errorMessage = `Ошибка запроса: ${String(error)}`;
    }
  } else {
    errorMessage = "Не найден accessToken в сессии";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Поддержка</h1>
      <p className="text-sm text-slate-300">
        Здесь отображаются ваши обращения в службу поддержки.
      </p>

      {errorMessage && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      {tickets.length === 0 && !errorMessage ? (
        <p className="text-sm text-slate-300">
          У вас пока нет обращений в поддержку.
        </p>
      ) : null}

      {tickets.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-4 py-2">Создано</th>
                <th className="px-4 py-2">Тема</th>
                <th className="px-4 py-2">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {tickets.map((t) => (
                <tr key={t.id}>
                  <td className="px-4 py-2 text-xs text-slate-400">
                    {new Date(t.createdAt).toLocaleString("ru-RU")}
                  </td>
                  <td className="px-4 py-2">{t.subject}</td>
                  <td className="px-4 py-2">{t.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}