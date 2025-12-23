export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
        <span>© {new Date().getFullYear()} ООО &quot;Компания &quot;Тензор&quot;.</span>
        <div className="flex gap-4">
          <a href="/privacy" className="hover:text-slate-200">
            Политика конфиденциальности
          </a>
          <a href="/terms" className="hover:text-slate-200">
            Условия использования
          </a>
        </div>
      </div>
    </footer>
  );
}
