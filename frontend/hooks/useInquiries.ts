"use client";

import { useEffect, useState } from "react";
import type { Lead, LeadStatus } from "@/types/lead";
import { getInquiries } from "@/lib/api/inquiries";

export function useInquiries(params?: {
  status?: LeadStatus | "all";
  search?: string;
}) {
  const [data, setData] = useState<Lead[]>([]);
  const [isLoading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const res = await getInquiries({
          status: params?.status && params.status !== "all"
            ? (params.status as LeadStatus)
            : undefined,
          search: params?.search,
        });
        if (!cancelled) {
          setData(res);
        }
      } catch {
        if (!cancelled) {
          setError("Ошибка загрузки заявок");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [params?.status, params?.search]);

  return { data, isLoading, error };
}
