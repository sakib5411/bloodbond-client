"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Save } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { DISTRICTS, upazilasFor } from "@/lib/locations";
import type { BloodGroup, Donation } from "@/lib/types";
import { Spinner } from "@/components/ui/loaders";
import { StatusBadge } from "@/components/ui/badges";

export function EditDonationForm({ id }: { id: string }) {
  const router = useRouter();
  const { data, loading, error } = useApi<Donation>(`/api/donations/${id}`);
  const [pending, setPending] = useState(false);
  const [district, setDistrict] = useState("");
  const [form, setForm] = useState({
    recipientName: "",
    recipientUpazila: "",
    hospitalName: "",
    fullAddress: "",
    bloodGroup: "O+" as BloodGroup,
    donationDate: "",
    donationTime: "",
    requestMessage: "",
  });

  useEffect(() => {
    if (!data) return;
    // Prefill once the request arrives from the API.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setDistrict(data.recipientDistrict);
    setForm({
      recipientName: data.recipientName,
      recipientUpazila: data.recipientUpazila,
      hospitalName: data.hospitalName,
      fullAddress: data.fullAddress,
      bloodGroup: data.bloodGroup,
      donationDate: data.donationDate,
      donationTime: data.donationTime,
      requestMessage: data.requestMessage,
    });
  }, [data]);

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    try {
      await apiSend(`/api/donations/${id}`, { ...form, recipientDistrict: district }, "PATCH");
      toast.success("Donation request updated");
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Could not update request");
    } finally {
      setPending(false);
    }
  }

  if (loading) return <Spinner label="Loading request..." />;
  if (error || !data) {
    return <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error ?? "Request not found"}</p>;
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/dashboard/my-donation-requests" className="btn-ghost mb-4 px-0">
        <ArrowLeft className="h-4 w-4" /> Back to my requests
      </Link>
      <div className="flex flex-wrap items-center gap-3">
        <div>
          <p className="eyebrow">Update request</p>
          <h1 className="h2">Edit donation request</h1>
        </div>
        <StatusBadge status={data.status} />
      </div>

      <form onSubmit={submit} className="card mt-7 space-y-7 p-6 sm:p-8">
        <div className="grid gap-4 rounded-xl bg-cream-100 p-4 sm:grid-cols-2">
          <div>
            <span className="label">Requester</span>
            <p className="text-sm font-semibold text-ink-900">{data.requesterName}</p>
          </div>
          <div>
            <span className="label">Requester email</span>
            <p className="text-sm text-ink-700">{data.requesterEmail}</p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="edit-recipient">Recipient name</label>
            <input id="edit-recipient" className="input" required value={form.recipientName} onChange={(event) => setForm({ ...form, recipientName: event.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="edit-blood">Blood group</label>
            <select id="edit-blood" className="input" value={form.bloodGroup} onChange={(event) => setForm({ ...form, bloodGroup: event.target.value as BloodGroup })}>
              {BLOOD_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="edit-district">Recipient district</label>
            <select id="edit-district" className="input" required value={district} onChange={(event) => { setDistrict(event.target.value); setForm({ ...form, recipientUpazila: "" }); }}>
              <option value="">Select district</option>
              {DISTRICTS.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="edit-upazila">Recipient upazila</label>
            <select id="edit-upazila" className="input" required disabled={!district} value={form.recipientUpazila} onChange={(event) => setForm({ ...form, recipientUpazila: event.target.value })}>
              <option value="">Select upazila</option>
              {upazilasFor(district).map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="edit-hospital">Hospital name</label>
            <input id="edit-hospital" className="input" required value={form.hospitalName} onChange={(event) => setForm({ ...form, hospitalName: event.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="edit-address">Full address</label>
            <input id="edit-address" className="input" required value={form.fullAddress} onChange={(event) => setForm({ ...form, fullAddress: event.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="edit-date">Donation date</label>
            <input id="edit-date" type="date" className="input" required value={form.donationDate} onChange={(event) => setForm({ ...form, donationDate: event.target.value })} />
          </div>
          <div>
            <label className="label" htmlFor="edit-time">Donation time</label>
            <input id="edit-time" type="time" className="input" required value={form.donationTime} onChange={(event) => setForm({ ...form, donationTime: event.target.value })} />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="edit-message">Request message</label>
          <textarea id="edit-message" className="input min-h-32 resize-y" required minLength={10} value={form.requestMessage} onChange={(event) => setForm({ ...form, requestMessage: event.target.value })} />
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <Link href="/dashboard/my-donation-requests" className="btn-outline">Cancel</Link>
          <button type="submit" className="btn-primary" disabled={pending}>
            <Save className="h-4 w-4" /> {pending ? "Updating..." : "Update donation request"}
          </button>
        </div>
      </form>
    </div>
  );
}
