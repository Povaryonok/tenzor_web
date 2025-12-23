export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <h1 className="text-4xl font-bold mb-4">Страница не найдена</h1>
      <p className="text-slate-400 mb-6">
        Возможно, страница была перенесена или удалена.
      </p>
      <a
        href="/"
        className="px-4 py-2 rounded-md bg-primary text-primary-foreground"
      >
        На главную
      </a>
    </div>
  );
}
