"use client";

import { useState } from "react";
import { HandCoins, Plus, ShieldCheck } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { formatDate, formatMoney } from "@/lib/format";
import type { Fund, PaginationMeta } from "@/lib/types";
import { Pagination } from "@/components/ui/pagination";
import { Spinner } from "@/components/ui/loaders";

export function FundingPanel() {
  const [page, setPage] = useState(1);
  const { data, loading, error } = useApi<{ data: Fund[]; meta: PaginationMeta }>(
    `/api/funds?page=${page}&limit=10`
  );
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState(1000);
  const [gateway, setGateway] = useState<"sslcommerz" | "stripe">("sslcommerz");
  const [busy, setBusy] = useState(false);

  async function checkout() {
    setBusy(true);
    try {
      const payload = await apiSend<{ url: string }>("/api/funds/checkout", { amount, gateway });
      window.location.href = payload.data.url;
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not start checkout");
      setBusy(false);
    }
  }

  const total = data?.meta?.total ?? 0;

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Community fund</p>
          <h1 className="h2">Funding the mission</h1>
          <p className="mt-2 max-w-2xl text-sm text-ink-600">
            Every contribution helps us reach more donors and keep this service free for everyone who needs blood.
          </p>
        </div>
        <button type="button" className="btn-primary" onClick={() => setOpen(true)}>
          <Plus className="h-4 w-4" /> Give fund
        </button>
      </div>

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="dash-card">
          <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Total contributions</p>
          <p className="font-display mt-2 text-2xl font-semibold text-ink-900">
            ৳ {formatMoney(data?.data.reduce((sum, fund) => sum + fund.amount, 0) ?? 0)}+
          </p>
          <p className="mt-1 text-[11px] text-ink-400">Across {total} recorded funds</p>
        </div>
        <div className="dash-card">
          <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Payment method</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink-900">SSLCommerz</p>
          <p className="mt-1 text-[11px] text-ink-400">Local banks, cards &amp; mobile wallets (Stripe optional)</p>
        </div>
        <div className="dash-card">
          <p className="text-xs font-semibold tracking-wide text-ink-500 uppercase">Your impact</p>
          <p className="mt-2 font-display text-2xl font-semibold text-ink-900">100%</p>
          <p className="mt-1 text-[11px] text-ink-400">Goes to community outreach</p>
        </div>
      </div>

      {loading ? (
        <Spinner label="Loading funding ledger..." />
      ) : error ? (
        <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error}</p>
      ) : (
        <div className="card overflow-hidden">
          <div className="table-wrap border-0">
            <table className="table">
              <thead>
                <tr>
                  <th className="table-th">Supporter</th>
                  <th className="table-th">Amount</th>
                  <th className="table-th">Date</th>
                  <th className="table-th">Transaction</th>
                  <th className="table-th">Status</th>
                </tr>
              </thead>
              <tbody>
                {data?.data.map((fund) => (
                  <tr key={fund.id} className="hover:bg-cream-50">
                    <td className="table-td font-semibold text-ink-900">{fund.userName}</td>
                    <td className="table-td font-semibold text-emerald-700">৳ {formatMoney(fund.amount)}</td>
                    <td className="table-td">{formatDate(fund.paidAt)}</td>
                    <td className="table-td text-xs text-ink-500">{fund.transactionId}</td>
                    <td className="table-td"><span className="badge bg-emerald-100 text-emerald-700">Paid</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data?.meta ? <Pagination meta={data.meta} onChange={setPage} /> : null}
        </div>
      )}

      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
              <HandCoins className="h-5 w-5" />
            </span>
            <h2 className="h3 mt-4">Give to the community fund</h2>
            <p className="mt-2 text-sm text-ink-600">Choose an amount in BDT and a secure payment gateway.</p>
            <div className="mt-4">
              <span className="label">Payment gateway</span>
              <div className="mt-2 grid grid-cols-2 gap-2">
                {([
                  ["sslcommerz", "SSLCommerz", "Bangladesh"],
                  ["stripe", "Stripe", "International"],
                ] as const).map(([value, label, hint]) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setGateway(value)}
                    className={`rounded-xl border px-3 py-2 text-left transition ${gateway === value
                      ? "border-blood-500 bg-blood-50"
                      : "border-ink-200 bg-white hover:border-blood-300"}`}
                  >
                    <span className="block text-sm font-semibold text-ink-900">{label}</span>
                    <span className="block text-[11px] text-ink-500">{hint}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-5">
              <label className="label" htmlFor="fund-amount">Amount (BDT)</label>
              <input
                id="fund-amount"
                type="number"
                min={100}
                step={100}
                className="input"
                value={amount}
                onChange={(event) => setAmount(Number(event.target.value))}
              />
              <div className="mt-2 flex gap-2">
                {[500, 1000, 2500, 5000].map((value) => (
                  <button
                    key={value}
                    type="button"
                    onClick={() => setAmount(value)}
                    className="btn-outline btn-sm"
                  >
                    ৳{formatMoney(value)}
                  </button>
                ))}
              </div>
            </div>
            <p className="mt-4 flex items-center gap-2 text-[11px] text-ink-500">
              <ShieldCheck className="h-4 w-4 text-emerald-600" /> You will return here after payment.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn-outline" onClick={() => setOpen(false)}>Cancel</button>
              <button type="button" className="btn-primary" onClick={() => void checkout()} disabled={busy || amount < 100}>
                {busy ? "Redirecting..." : "Continue to payment"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
