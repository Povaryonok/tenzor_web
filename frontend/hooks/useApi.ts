"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

export function useApi<T = unknown>(url: string) {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function fetchData() {
      setLoading(true);
      setError(null);
      try {
        const res = await api.get<T>(url);
        if (!cancelled) {
          setData(res.data);
        }
      } catch (e) {
        if (!cancelled) {
          setError("Ошибка загрузки данных");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => {
      cancelled = true;
    };
  }, [url]);

  return { data, isLoading, error };
}
