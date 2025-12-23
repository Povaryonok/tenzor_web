"use client";

import { useState } from "react";
import { Card } from "@/components/common/Card";

type Article = {
  id: number;
  title: string;
  category: string;
  content: string;
};

const ARTICLES: Article[] = [
  {
    id: 1,
    title: "Как оставить заявку на демо?",
    category: "Заявки и продажи",
    content:
      "Используйте кнопки «Запросить демо» на главной странице или в разделе решений.",
  },
  {
    id: 2,
    title: "Как создать тикет в поддержку?",
    category: "Поддержка",
    content:
      "Войдите в личный кабинет и перейдите в раздел «Поддержка», далее заполните форму обращения.",
  },
];

const CATEGORIES = ["Все категории", "Заявки и продажи", "Поддержка"];

export default function KnowledgeBasePage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Все категории");
  const [feedback, setFeedback] = useState<Record<number, "yes" | "no">>({});

  const filtered = ARTICLES.filter((a) => {
    const matchesCategory =
      category === "Все категории" || a.category === category;
    const matchesQuery =
      query.trim().length === 0 ||
      a.title.toLowerCase().includes(query.toLowerCase()) ||
      a.content.toLowerCase().includes(query.toLowerCase());
    return matchesCategory && matchesQuery;
  });

  const handleFeedback = (id: number, value: "yes" | "no") => {
    setFeedback((prev) => ({ ...prev, [id]: value }));
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 space-y-8">
      <section className="space-y-3">
        <h1 className="text-3xl font-semibold">База знаний и FAQ</h1>
        <p className="text-slate-300">
          Ответы на частые вопросы, инструкции и рекомендации по работе с
          платформой компании «Тензор».
        </p>
      </section>

      <section className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <input
          placeholder="Поиск по статьям..."
          className="w-full md:max-w-md rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-slate-400">Категория:</span>
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`rounded-full border px-3 py-1 ${
                category === cat
                  ? "border-primary bg-primary/10 text-primary"
                  : "border-slate-700 text-slate-300 hover:border-primary/60"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        {filtered.length === 0 && (
          <p className="text-sm text-slate-400">
            Статей по выбранным критериям пока нет.
          </p>
        )}

        {filtered.map((article) => (
          <Card key={article.id}>
            <p className="text-xs uppercase text-slate-400">
              {article.category}
            </p>
            <h2 className="mt-1 text-base font-semibold">{article.title}</h2>
            <p className="mt-2 text-sm text-slate-300">{article.content}</p>
            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <span>Помогла ли вам статья?</span>
              <button
                className={`rounded-full px-2 py-1 ${
                  feedback[article.id] === "yes"
                    ? "bg-emerald-500/20 text-emerald-300"
                    : "hover:bg-slate-800"
                }`}
                onClick={() => handleFeedback(article.id, "yes")}
              >
                Да
              </button>
              <button
                className={`rounded-full px-2 py-1 ${
                  feedback[article.id] === "no"
                    ? "bg-red-500/20 text-red-300"
                    : "hover:bg-slate-800"
                }`}
                onClick={() => handleFeedback(article.id, "no")}
              >
                Нет
              </button>
            </div>
          </Card>
        ))}
      </section>
    </div>
  );
}
