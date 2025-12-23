"use client";

import { useState } from "react";

export function usePagination(total: number, pageSize = 10) {
  const [page, setPage] = useState(1);
  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  const next = () => setPage((p) => (p < totalPages ? p + 1 : p));
  const prev = () => setPage((p) => (p > 1 ? p - 1 : p));
  const goTo = (p: number) => setPage(Math.min(Math.max(1, p), totalPages));

  return { page, pageSize, totalPages, next, prev, goTo };
}
