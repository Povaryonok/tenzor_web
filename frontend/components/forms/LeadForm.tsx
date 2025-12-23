"use client";

import { useState } from "react";
import { api } from "@/lib/api";
import { Button } from "@/components/common/Button";

export function LeadForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [solutionType, setSolutionType] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      await api.post("/inquiries", {
        fullName,
        email,
        message: "Запрос демо решения",
        solutionType,
      });
      setFullName("");
      setEmail("");
      setSolutionType("");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <input
        className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
        placeholder="ФИ"
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
      />
      <input
        type="email"
        className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        className="w-full rounded-md border border-slate-700 bg-slate-900 px-3 py-2 text-sm text-slate-50"
        placeholder="Интересующее решение"
        value={solutionType}
        onChange={(e) => setSolutionType(e.target.value)}
      />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? "Отправка..." : "Запросить демо"}
      </Button>
    </form>
  );
}
