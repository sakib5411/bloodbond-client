"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import type { PaginationMeta } from "@/lib/types";

export function Pagination({
  meta,
  onChange,
}: {
  meta: PaginationMeta;
  onChange: (page: number) => void;
}) {
  if (meta.total === 0) return null;
  const pages = Array.from({ length: meta.totalPages }, (_, index) => index + 1).slice(
    Math.max(0, meta.page - 3),
    Math.max(0, meta.page - 3) + 5
  );

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-ink-100 px-4 py-3">
      <p className="text-xs text-ink-500">
        Showing page <strong className="text-ink-800">{meta.page}</strong> of {meta.totalPages} · {meta.total} records
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          className="btn-outline btn-sm"
          disabled={meta.page <= 1}
          onClick={() => onChange(meta.page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>
        {pages.map((page) => (
          <button
            key={page}
            type="button"
            onClick={() => onChange(page)}
            className={`grid h-8 w-8 place-items-center rounded-lg text-xs font-semibold transition ${
              page === meta.page
                ? "bg-blood-600 text-white"
                : "text-ink-600 hover:bg-ink-100"
            }`}
          >
            {page}
          </button>
        ))}
        <button
          type="button"
          className="btn-outline btn-sm"
          disabled={meta.page >= meta.totalPages}
          onClick={() => onChange(meta.page + 1)}
          aria-label="Next page"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
