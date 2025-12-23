import { Card } from "@/components/common/Card";
import { Button } from "@/components/common/Button";

export default function DashboardIntegrationsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Интеграции и API</h1>
      <p className="text-sm text-slate-300">
        Здесь вы найдёте документацию по API, ключи доступа и примеры кода для
        интеграции с платформой «Тензор».
      </p>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <h2 className="mb-2 text-base font-semibold">Документация API</h2>
          <p className="text-sm text-slate-300">
            Описание REST и GraphQL-эндпоинтов, схемы авторизации и примеры
            запросов.
          </p>
          <Button className="mt-4" variant="secondary">
            Открыть документацию
          </Button>
        </Card>
        <Card>
          <h2 className="mb-2 text-base font-semibold">API-ключи</h2>
          <p className="text-sm text-slate-300">
            После интеграции backend здесь будут отображаться ваши API-ключи,
            права доступа и кнопки для их перевыпуска.
          </p>
          <Button className="mt-4" variant="secondary" disabled>
            Управление ключами (скоро)
          </Button>
        </Card>
      </div>

      <Card>
        <h2 className="mb-2 text-base font-semibold">Примеры кода</h2>
        <p className="mb-3 text-sm text-slate-300">
          Ниже можно будет разместить готовые примеры интеграции на
          TypeScript/JavaScript, cURL и других языках.
        </p>
        <pre className="overflow-x-auto rounded-md bg-slate-950 p-3 text-xs text-slate-200">
{`// Пример запроса (позже будет реальный код)
GET /api/v1/subscriptions
Authorization: Bearer <token>`}
        </pre>
      </Card>
    </div>
  );
}
