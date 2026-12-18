"use client";

import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Droplets,
  HandCoins,
  Users,
} from "lucide-react";
import { useApi } from "@/lib/use-api";
import { formatMoney } from "@/lib/format";
import type { DashboardStats } from "@/lib/types";
import { StatCard } from "@/components/ui/stat-card";
import { MonthlyBarChart } from "@/components/ui/charts";
import { Spinner } from "@/components/ui/loaders";
import { EmptyState } from "@/components/ui/empty-state";
import { DonationsTable } from "@/components/donation/donations-table";

export function DashboardHome() {
  const { data, loading, error, refetch } = useApi<DashboardStats>("/api/dashboard/stats");

  if (loading) return <Spinner label="Preparing your dashboard..." />;
  if (error || !data) {
    return <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error ?? "No data"}</p>;
  }

  const isDonor = data.role === "donor";

  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">{isDonor ? "Donor workspace" : "Community workspace"}</p>
        <h1 className="h2">Welcome back, {data.welcomeName.split(" ")[0]} 👋</h1>
        <p className="mt-2 text-sm text-ink-600">
          {isDonor
            ? "Here's what's happening with your donation requests."
            : "Here's a quick look at everything happening across BloodBond."}
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {isDonor ? (
          <>
            <StatCard icon={ClipboardList} label="My requests" value={data.totalRequests} tone="blood" />
            <StatCard icon={Droplets} label="In progress" value={data.statusBreakdown.inprogress ?? 0} tone="sky" />
            <StatCard icon={CheckCircle2} label="Completed" value={data.statusBreakdown.done ?? 0} tone="emerald" />
          </>
        ) : (
          <>
            <StatCard icon={Users} label={data.role === "admin" ? "Total users" : "Registered donors"} value={data.role === "admin" ? data.totalUsers : data.totalDonors} tone="ink" />
            <StatCard icon={HandCoins} label="Total funding" value={`৳ ${formatMoney(data.totalFunding)}`} tone="emerald" />
            <StatCard icon={ClipboardList} label="Blood requests" value={data.totalRequests} tone="blood" />
          </>
        )}
      </div>

      <section className="dash-card">
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="h3">Recent donation requests</h2>
            <p className="mt-1 text-xs text-ink-500">
              {isDonor ? "Your three most recent requests" : "The three latest requests in the community"}
            </p>
          </div>
          <Link
            href={isDonor ? "/dashboard/my-donation-requests" : "/dashboard/all-blood-donation-request"}
            className="btn-outline btn-sm"
          >
            {isDonor ? "View my all request" : "Manage all requests"}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        {data.recent.length ? (
          <DonationsTable donations={data.recent} mode={isDonor ? "own" : "all"} onChanged={() => void refetch()} />
        ) : (
          <EmptyState
            icon={Droplets}
            title="No requests yet"
            description="Once a request is created, it will show up right here."
            actionLabel={isDonor ? "Create a request" : undefined}
            actionHref={isDonor ? "/dashboard/create-donation-request" : undefined}
          />
        )}
      </section>

      <div className="grid gap-5 xl:grid-cols-2">
        <section className="dash-card">
          <h2 className="h3">Monthly donation requests</h2>
          <p className="mt-1 text-xs text-ink-500">Requests created over time</p>
          <MonthlyBarChart data={data.monthlyRequests} label="Monthly donation requests" color="#e63946" />
        </section>
        {!isDonor ? (
          <section className="dash-card">
            <h2 className="h3">Monthly funding</h2>
            <p className="mt-1 text-xs text-ink-500">Contributions received over time</p>
            <MonthlyBarChart data={data.monthlyFunding} label="Monthly funding" color="#0f766e" />
          </section>
        ) : (
          <section className="dash-card">
            <h2 className="h3">Request breakdown</h2>
            <p className="mt-1 text-xs text-ink-500">Where your requests stand</p>
            <div className="mt-5 grid grid-cols-2 gap-4">
              {Object.entries(data.statusBreakdown).map(([status, count]) => (
                <div key={status} className="rounded-xl bg-cream-100 p-4">
                  <p className="text-xs font-semibold text-ink-500 capitalize">{status}</p>
                  <p className="font-display text-2xl font-semibold text-ink-900">{count}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
