import { ProfileForm } from "@/components/dashboard/ProfileForm";

export default function DashboardProfilePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-semibold">Профиль</h1>
      <p className="text-sm text-slate-300">
        Обновите личные данные, чтобы менеджеры могли быстро связываться с вами.
      </p>
      <ProfileForm />
    </div>
  );
}
