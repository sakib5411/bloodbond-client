"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ClipboardPlus, Info, Send } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { useAuth } from "@/components/providers/auth-provider";
import { BLOOD_GROUPS } from "@/lib/constants";
import { DISTRICTS, upazilasFor } from "@/lib/locations";
import type { BloodGroup } from "@/lib/types";

export function CreateDonationForm() {
  const router = useRouter();
  const { user } = useAuth();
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

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    try {
      await apiSend("/api/donations", {
        ...form,
        recipientDistrict: district,
      });
      toast.success("Request created! Donors can now find it.");
      router.push("/dashboard/my-donation-requests");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not create request");
    } finally {
      setPending(false);
    }
  }

  if (user?.status === "blocked") {
    return (
      <div className="rounded-2xl border border-blood-200 bg-blood-50 p-6 text-sm text-blood-800">
        Your account is blocked, so you cannot create donation requests. Please contact an administrator.
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl">
      <Link href="/dashboard/my-donation-requests" className="btn-ghost mb-4 px-0">
        <ArrowLeft className="h-4 w-4" /> Back to my requests
      </Link>
      <p className="eyebrow">New request</p>
      <h1 className="h2">Create a donation request</h1>
      <p className="mt-2 text-sm text-ink-600">
        Share the details donors need to show up prepared. The status starts as pending automatically.
      </p>

      <form onSubmit={submit} className="card mt-7 space-y-7 p-6 sm:p-8">
        <fieldset disabled className="grid gap-4 rounded-xl bg-cream-100 p-4 sm:grid-cols-2">
          <legend className="sr-only">Requester information</legend>
          <div>
            <label className="label" htmlFor="requester-name">Requester name</label>
            <input id="requester-name" className="input" value={user?.name ?? ""} readOnly />
          </div>
          <div>
            <label className="label" htmlFor="requester-email">Requester email</label>
            <input id="requester-email" className="input" value={user?.email ?? ""} readOnly />
          </div>
        </fieldset>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="recipient-name">Recipient name</label>
            <input
              id="recipient-name"
              className="input"
              required
              maxLength={120}
              value={form.recipientName}
              onChange={(event) => setForm({ ...form, recipientName: event.target.value })}
              placeholder="Full name of the recipient"
            />
          </div>
          <div>
            <label className="label" htmlFor="recipient-blood">Blood group needed</label>
            <select
              id="recipient-blood"
              className="input"
              value={form.bloodGroup}
              onChange={(event) => setForm({ ...form, bloodGroup: event.target.value as BloodGroup })}
            >
              {BLOOD_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="recipient-district">Recipient district</label>
            <select
              id="recipient-district"
              className="input"
              required
              value={district}
              onChange={(event) => {
                setDistrict(event.target.value);
                setForm({ ...form, recipientUpazila: "" });
              }}
            >
              <option value="">Select district</option>
              {DISTRICTS.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="recipient-upazila">Recipient upazila</label>
            <select
              id="recipient-upazila"
              className="input"
              required
              disabled={!district}
              value={form.recipientUpazila}
              onChange={(event) => setForm({ ...form, recipientUpazila: event.target.value })}
            >
              <option value="">{district ? "Select upazila" : "Select a district first"}</option>
              {upazilasFor(district).map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="hospital-name">Hospital name</label>
            <input
              id="hospital-name"
              className="input"
              required
              maxLength={180}
              value={form.hospitalName}
              onChange={(event) => setForm({ ...form, hospitalName: event.target.value })}
              placeholder="e.g. Dhaka Medical College Hospital"
            />
          </div>
          <div>
            <label className="label" htmlFor="full-address">Full address line</label>
            <input
              id="full-address"
              className="input"
              required
              maxLength={300}
              value={form.fullAddress}
              onChange={(event) => setForm({ ...form, fullAddress: event.target.value })}
              placeholder="e.g. Zahir Raihan Rd, Dhaka"
            />
          </div>
          <div>
            <label className="label" htmlFor="donation-date">Donation date</label>
            <input
              id="donation-date"
              type="date"
              className="input"
              required
              value={form.donationDate}
              onChange={(event) => setForm({ ...form, donationDate: event.target.value })}
            />
          </div>
          <div>
            <label className="label" htmlFor="donation-time">Donation time</label>
            <input
              id="donation-time"
              type="time"
              className="input"
              required
              value={form.donationTime}
              onChange={(event) => setForm({ ...form, donationTime: event.target.value })}
            />
          </div>
        </div>

        <div>
          <label className="label" htmlFor="request-message">Request message</label>
          <textarea
            id="request-message"
            className="input min-h-36 resize-y"
            required
            minLength={10}
            maxLength={1000}
            value={form.requestMessage}
            onChange={(event) => setForm({ ...form, requestMessage: event.target.value })}
            placeholder="Explain why you need blood, in as much detail as you can..."
          />
        </div>

        <div className="flex items-start gap-3 rounded-xl bg-blood-50 p-4 text-xs leading-relaxed text-blood-800">
          <Info className="mt-0.5 h-4 w-4 shrink-0" />
          <p>Your request will be visible to every signed-in donor once submitted. You can edit or delete it anytime from My Requests.</p>
        </div>

        <div className="flex flex-wrap justify-end gap-3">
          <Link href="/dashboard" className="btn-outline">Cancel</Link>
          <button type="submit" className="btn-primary" disabled={pending}>
            <Send className="h-4 w-4" /> {pending ? "Submitting..." : "Request blood"}
          </button>
        </div>
      </form>
    </div>
  );
}
