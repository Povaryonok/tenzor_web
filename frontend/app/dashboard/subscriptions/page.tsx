import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/authOptions";
import { api } from "@/lib/api";

type Subscription = {
  id: string;
  plan: string;
  status: string;
  createdAt: string;
};

export default async function DashboardSubscriptionsPage() {
  const session = await getServerSession(authOptions);

  if (!session) {
    return (
      <div className="space-y-4">
        <h1 className="text-xl font-semibold">Подписки</h1>
        <p className="text-sm text-slate-300">
          Войдите в аккаунт, чтобы увидеть свои подписки.
        </p>
      </div>
    );
  }

  const accessToken = (session as any).accessToken as string | undefined;

  let subscriptions: Subscription[] = [];

  if (accessToken) {
    try {
      const { data } = await api.get<Subscription[]>("/subscriptions", {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      });
      subscriptions = data;
    } catch (error) {
      console.error("Failed to load subscriptions", error);
    }
  }

  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Подписки</h1>

      {subscriptions.length === 0 ? (
        <p className="text-sm text-slate-300">
          У вас пока нет активных подписок.
        </p>
      ) : (
        <div className="space-y-2 text-sm text-slate-200">
          {subscriptions.map((sub) => (
            <div
              key={sub.id}
              className="flex items-center justify-between rounded-lg border border-slate-800 bg-slate-900/80 px-4 py-3"
            >
              <div>
                <div className="font-medium">Тариф: {sub.plan}</div>
                <div className="text-xs text-slate-400">
                  Оформлен:{" "}
                  {new Date(sub.createdAt).toLocaleString("ru-RU")}
                </div>
              </div>
              <div className="text-xs uppercase text-emerald-400">
                {sub.status}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
