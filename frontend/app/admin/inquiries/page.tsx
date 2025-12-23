import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

type AdminInquiry = {
  id: string;
  fullName: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
  solutionType?: string;
  status: string;
  createdAt: string;
};

export default async function AdminInquiriesPage() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken as string | undefined;

  let inquiries: AdminInquiry[] = [];
  let errorMessage: string | null = null;

  if (accessToken) {
    try {
      const res = await fetch("http://localhost:3001/inquiries/admin", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });

      if (!res.ok) {
        errorMessage = `Ошибка загрузки заявок: ${res.status} ${res.statusText}`;
      } else {
        inquiries = await res.json();
      }
    } catch (error: any) {
      errorMessage = `Ошибка запроса: ${String(error)}`;
    }
  } else {
    errorMessage = "Нет accessToken в сессии";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Заявки</h1>

      {errorMessage && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      {inquiries.length === 0 && !errorMessage ? (
        <p className="text-sm text-slate-300">
          Пока нет входящих заявок.
        </p>
      ) : null}

      {inquiries.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-4 py-2">Создана</th>
                <th className="px-4 py-2">Имя</th>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Телефон</th>
                <th className="px-4 py-2">Компания</th>
                <th className="px-4 py-2">Тип решения</th>
                <th className="px-4 py-2">Статус</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {inquiries.map((inq) => (
                <tr key={inq.id}>
                  <td className="px-4 py-2 text-xs text-slate-400">
                    {new Date(inq.createdAt).toLocaleString("ru-RU")}
                  </td>
                  <td className="px-4 py-2">{inq.fullName}</td>
                  <td className="px-4 py-2">{inq.email}</td>
                  <td className="px-4 py-2">{inq.phone || "—"}</td>
                  <td className="px-4 py-2">{inq.company || "—"}</td>
                  <td className="px-4 py-2">
                    {inq.solutionType || "—"}
                  </td>
                  <td className="px-4 py-2">{inq.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
