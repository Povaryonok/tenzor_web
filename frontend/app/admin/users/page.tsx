import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";

type AdminUser = {
  id: string;
  email: string;
  fullName?: string;
  role?: string;
  createdAt?: string;
};

export default async function AdminUsersPage() {
  const session = await getServerSession(authOptions);
  const accessToken = (session as any)?.accessToken as string | undefined;

  let users: AdminUser[] = [];
  let errorMessage: string | null = null;

  if (accessToken) {
    try {
      const res = await fetch("http://localhost:3001/users", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
        cache: "no-store",
      });

      if (!res.ok) {
        errorMessage = `Ошибка загрузки пользователей: ${res.status} ${res.statusText}`;
      } else {
        users = await res.json();
      }
    } catch (error: any) {
      errorMessage = `Ошибка запроса: ${String(error)}`;
    }
  } else {
    errorMessage = "Нет accessToken в сессии";
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Пользователи</h1>

      {errorMessage && (
        <p className="text-sm text-red-400">{errorMessage}</p>
      )}

      {users.length === 0 && !errorMessage ? (
        <p className="text-sm text-slate-300">
          Пока нет зарегистрированных пользователей.
        </p>
      ) : null}

      {users.length > 0 && (
        <div className="overflow-x-auto rounded-lg border border-slate-800">
          <table className="min-w-full text-left text-sm">
            <thead className="bg-slate-900/80 text-slate-300">
              <tr>
                <th className="px-4 py-2">Email</th>
                <th className="px-4 py-2">Имя</th>
                <th className="px-4 py-2">Роль</th>
                <th className="px-4 py-2">Создан</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800 bg-slate-950/60">
              {users.map((user) => (
                <tr key={user.id}>
                  <td className="px-4 py-2">{user.email}</td>
                  <td className="px-4 py-2">{user.fullName || "—"}</td>
                  <td className="px-4 py-2">{user.role || "user"}</td>
                  <td className="px-4 py-2 text-xs text-slate-400">
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleString("ru-RU")
                      : "—"}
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
