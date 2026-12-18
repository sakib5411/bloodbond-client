"use client";

import Link from "next/link";
import { useState } from "react";
import { FilePlus2 } from "lucide-react";
import { useApi } from "@/lib/use-api";
import { DONATION_STATUSES } from "@/lib/constants";
import type { Donation, PaginationMeta } from "@/lib/types";
import { DonationsTable } from "@/components/donation/donations-table";
import { Pagination } from "@/components/ui/pagination";
import { Spinner } from "@/components/ui/loaders";
import { EmptyState } from "@/components/ui/empty-state";

export function DonationRequestsPanel({
  endpoint,
  title,
  subtitle,
  mode,
  showCreate,
}: {
  endpoint: "my" | "all";
  title: string;
  subtitle: string;
  mode: "own" | "all";
  showCreate: boolean;
}) {
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const query = new URLSearchParams({ page: String(page), limit: "10" });
  if (status) query.set("status", status);
  const { data, loading, error, refetch } = useApi<{ data: Donation[]; meta: PaginationMeta }>(
    `/api/donations/${endpoint}?${query.toString()}`
  );

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Requests</p>
          <h1 className="h2">{title}</h1>
          <p className="mt-2 text-sm text-ink-600">{subtitle}</p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div>
            <label className="label" htmlFor="status-filter">Filter by status</label>
            <select
              id="status-filter"
              className="input min-w-44"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                setPage(1);
              }}
            >
              <option value="">All statuses</option>
              {DONATION_STATUSES.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>
          </div>
          {showCreate ? (
            <Link href="/dashboard/create-donation-request" className="btn-primary mb-px">
              <FilePlus2 className="h-4 w-4" /> Create request
            </Link>
          ) : null}
        </div>
      </div>

      {loading ? (
        <Spinner label="Loading requests..." />
      ) : error ? (
        <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error}</p>
      ) : data?.data.length ? (
        <div className="card overflow-hidden">
          <DonationsTable donations={data.data} mode={mode} onChanged={() => void refetch()} />
          <Pagination meta={data.meta} onChange={setPage} />
        </div>
      ) : (
        <EmptyState
          icon={FilePlus2}
          title="No requests found"
          description={status ? "Try a different status filter." : "Create your first donation request to get started."}
          actionLabel={showCreate ? "Create request" : undefined}
          actionHref={showCreate ? "/dashboard/create-donation-request" : undefined}
        />
      )}
    </div>
  );
}
