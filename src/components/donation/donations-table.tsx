"use client";

import Link from "next/link";
import { useState } from "react";
import { Check, Eye, Pencil, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { apiDelete, apiSend } from "@/lib/api";
import { formatDate, formatTime } from "@/lib/format";
import type { Donation } from "@/lib/types";
import { useAuth } from "@/components/providers/auth-provider";
import { StatusBadge } from "@/components/ui/badges";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";

export function DonationsTable({
  donations,
  mode,
  onChanged,
}: {
  donations: Donation[];
  mode: "own" | "all";
  onChanged: () => void;
}) {
  const { user } = useAuth();
  const [deleting, setDeleting] = useState<Donation | null>(null);
  const [busy, setBusy] = useState(false);

  // Volunteers can only change status — never edit or delete a request.
  const canManage = (donation: Donation) =>
    user?.role === "admin" ||
    (user?.role === "donor" && donation.requesterEmail === user.email);

  async function setStatus(donation: Donation, status: "done" | "canceled") {
    setBusy(true);
    try {
      await apiSend(`/api/donations/${donation.id}/status`, { status }, "PATCH");
      toast.success(`Request marked as ${status}`);
      onChanged();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not update status");
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!deleting) return;
    setBusy(true);
    try {
      await apiDelete(`/api/donations/${deleting.id}`);
      toast.success("Donation request deleted");
      setDeleting(null);
      onChanged();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not delete request");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <div className="table-wrap">
        <table className="table">
          <thead>
            <tr>
              <th className="table-th">Recipient</th>
              <th className="table-th">Location</th>
              <th className="table-th">Blood</th>
              <th className="table-th">Date & time</th>
              <th className="table-th">Status</th>
              <th className="table-th">Donor info</th>
              <th className="table-th">Actions</th>
            </tr>
          </thead>
          <tbody>
            {donations.map((donation) => (
              <tr key={donation.id} className="hover:bg-cream-50">
                <td className="table-td">
                  <p className="font-semibold text-ink-900">{donation.recipientName}</p>
                  {mode === "all" ? (
                    <p className="text-xs text-ink-400">by {donation.requesterName}</p>
                  ) : null}
                </td>
                <td className="table-td">
                  <p>{donation.recipientUpazila}</p>
                  <p className="text-xs text-ink-400">{donation.recipientDistrict}</p>
                </td>
                <td className="table-td">
                  <span className="badge bg-blood-50 text-blood-700">{donation.bloodGroup}</span>
                </td>
                <td className="table-td">
                  <p>{formatDate(donation.donationDate)}</p>
                  <p className="text-xs text-ink-400">{formatTime(donation.donationTime)}</p>
                </td>
                <td className="table-td"><StatusBadge status={donation.status} /></td>
                <td className="table-td">
                  {donation.status === "inprogress" && donation.donorName ? (
                    <div>
                      <p className="text-xs font-semibold text-ink-800">{donation.donorName}</p>
                      <p className="text-[11px] text-ink-400">{donation.donorEmail}</p>
                    </div>
                  ) : (
                    <span className="text-xs text-ink-400">—</span>
                  )}
                </td>
                <td className="table-td">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <Link
                      href={`/donation-requests/${donation.id}`}
                      className="btn-outline btn-sm px-2.5"
                      title="View details"
                    >
                      <Eye className="h-3.5 w-3.5" />
                    </Link>
                    {canManage(donation) ? (
                      <>
                        <Link
                          href={`/dashboard/edit-donation-request/${donation.id}`}
                          className="btn-outline btn-sm px-2.5"
                          title="Edit request"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleting(donation)}
                          className="btn-outline btn-sm px-2.5 text-blood-700 hover:border-blood-300"
                          title="Delete request"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : null}
                    {donation.status === "inprogress" ? (
                      <>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void setStatus(donation, "done")}
                          className="btn-primary btn-sm px-2.5"
                          title="Mark as done"
                        >
                          <Check className="h-3.5 w-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => void setStatus(donation, "canceled")}
                          className="btn-outline btn-sm px-2.5"
                          title="Cancel request"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </>
                    ) : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ConfirmDialog
        open={Boolean(deleting)}
        title="Delete this donation request?"
        description={`The request for ${deleting?.recipientName ?? "this recipient"} will be permanently removed. This cannot be undone.`}
        confirmLabel="Delete request"
        loading={busy}
        onConfirm={() => void remove()}
        onCancel={() => setDeleting(null)}
      />
    </>
  );
}
