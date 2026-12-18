"use client";

import { useState } from "react";
import {
  CalendarDays,
  Clock3,
  Droplets,
  HeartHandshake,
  Hospital,
  Mail,
  MapPin,
  MessageSquareText,
  UserRound,
} from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/components/providers/auth-provider";
import { formatDate, formatTime } from "@/lib/format";
import type { Donation } from "@/lib/types";
import { StatusBadge } from "@/components/ui/badges";
import { Spinner } from "@/components/ui/loaders";

function DetailRow({ icon: Icon, label, value }: { icon: typeof Droplets; label: string; value: string }) {
  return (
    <div className="flex gap-3 border-b border-ink-100 py-3 last:border-0">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-blood-600" />
      <div>
        <p className="text-[11px] font-bold tracking-wide text-ink-400 uppercase">{label}</p>
        <p className="mt-1 text-sm text-ink-800">{value}</p>
      </div>
    </div>
  );
}

export function DonationDetails({ id }: { id: string }) {
  const { data, loading, error, refetch } = useApi<Donation>(`/api/donations/${id}`);
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  async function confirmDonation() {
    setBusy(true);
    try {
      const result = await apiSend<Donation>(`/api/donations/${id}/donate`, {});
      toast.success(result.message ?? "Thank you for donating!");
      setOpen(false);
      await refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not confirm donation");
    } finally {
      setBusy(false);
    }
  }

  if (loading) return <Spinner label="Loading request details..." />;
  if (error || !data) {
    return <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error ?? "Request not found"}</p>;
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      <div className="card p-6 sm:p-8">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="eyebrow">Donation request</p>
            <h2 className="h2 mt-1">Help {data.recipientName}</h2>
            <p className="mt-2 text-sm text-ink-500">Posted by {data.requesterName}</p>
          </div>
          <div className="flex flex-col items-end gap-2">
            <StatusBadge status={data.status} />
            <span className="badge bg-blood-600 text-white">{data.bloodGroup}</span>
          </div>
        </div>

        <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
          <DetailRow icon={MapPin} label="Recipient location" value={`${data.recipientUpazila}, ${data.recipientDistrict}`} />
          <DetailRow icon={Hospital} label="Hospital" value={data.hospitalName} />
          <DetailRow icon={MapPin} label="Full address" value={data.fullAddress} />
          <DetailRow icon={Droplets} label="Blood group" value={data.bloodGroup} />
          <DetailRow icon={CalendarDays} label="Donation date" value={formatDate(data.donationDate)} />
          <DetailRow icon={Clock3} label="Donation time" value={formatTime(data.donationTime)} />
          <DetailRow icon={UserRound} label="Requester" value={data.requesterName} />
          <DetailRow icon={Mail} label="Requester email" value={data.requesterEmail} />
        </div>

        <div className="mt-6 rounded-xl bg-cream-100 p-5">
          <p className="flex items-center gap-2 text-xs font-bold tracking-wide text-ink-500 uppercase">
            <MessageSquareText className="h-4 w-4 text-blood-600" /> Request message
          </p>
          <p className="mt-2 text-sm leading-relaxed text-ink-700">{data.requestMessage}</p>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="dash-card">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-blood-50 text-blood-600">
            <HeartHandshake className="h-5 w-5" />
          </span>
          <h3 className="h3 mt-4">Can you help?</h3>
          <p className="mt-2 text-sm text-ink-600">
            {data.status === "pending"
              ? "Confirm below and the requester will see you as the donor. The request moves to in progress."
              : data.status === "inprogress"
                ? `This request is already being handled by ${data.donorName ?? "a donor"}.`
                : `This request is ${data.status}.`}
          </p>
          {data.donorName ? (
            <div className="mt-4 rounded-xl bg-cream-100 p-4 text-xs text-ink-600">
              <p><strong>Donor:</strong> {data.donorName}</p>
              <p><strong>Email:</strong> {data.donorEmail}</p>
            </div>
          ) : null}
          {data.status === "pending" ? (
            <button
              type="button"
              className="btn-primary mt-5 w-full justify-center"
              onClick={() => setOpen(true)}
            >
              I want to donate
            </button>
          ) : null}
        </div>
        <div className="rounded-2xl border border-blood-100 bg-blood-50 p-5 text-xs leading-relaxed text-blood-800">
          <strong>A small reminder:</strong> please eat well, stay hydrated and consult a healthcare
          professional if you are unsure about your eligibility.
        </div>
      </aside>

      {open ? (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink-950/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-blood-50 text-blood-600">
              <HeartHandshake className="h-5 w-5" />
            </span>
            <h3 className="h3 mt-4">Confirm your donation</h3>
            <p className="mt-2 text-sm text-ink-600">
              Your details will be shared with the requester for coordination.
            </p>
            <div className="mt-5 space-y-3">
              <div>
                <label className="label" htmlFor="donor-name">Donor name</label>
                <input id="donor-name" className="input" readOnly value={user?.name ?? ""} />
              </div>
              <div>
                <label className="label" htmlFor="donor-email">Donor email</label>
                <input id="donor-email" className="input" readOnly value={user?.email ?? ""} />
              </div>
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" className="btn-outline" onClick={() => setOpen(false)} disabled={busy}>
                Cancel
              </button>
              <button type="button" className="btn-primary" onClick={() => void confirmDonation()} disabled={busy}>
                {busy ? "Confirming..." : "Confirm donation"}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
