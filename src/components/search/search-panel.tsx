"use client";

import { useState, type FormEvent } from "react";
import { Download, MapPin, Search, UserRound } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { DISTRICTS, upazilasFor } from "@/lib/locations";
import type { BloodGroup, DonorResult } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { EmptyState } from "@/components/ui/empty-state";

export function SearchPanel() {
  const [pending, setPending] = useState(false);
  const [searched, setSearched] = useState(false);
  const [district, setDistrict] = useState("");
  const [donors, setDonors] = useState<DonorResult[]>([]);
  const [form, setForm] = useState({
    bloodGroup: "O+" as BloodGroup,
    upazila: "",
  });

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    setSearched(true);
    try {
      const payload = await apiSend<DonorResult[]>("/api/search", {
        ...form,
        district,
      });
      setDonors(payload.data);
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Search failed");
      setDonors([]);
    } finally {
      setPending(false);
    }
  }

  async function downloadPdf() {
    const { jsPDF } = await import("jspdf");
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text("BloodBond - Donor Search Results", 14, 18);
    doc.setFontSize(10);
    doc.text(
      `Blood group: ${form.bloodGroup}   District: ${district}   Upazila: ${form.upazila}`,
      14,
      26
    );
    doc.setDrawColor(230, 57, 70);
    doc.line(14, 30, 196, 30);

    donors.forEach((donor, index) => {
      const y = 40 + index * 12;
      if (y > 275) {
        doc.addPage();
        return;
      }
      doc.text(`${index + 1}. ${donor.name}  (${donor.bloodGroup})`, 16, y);
      doc.text(`${donor.upazila}, ${donor.district}`, 24, y + 5);
    });
    doc.save("bloodbond-donors.pdf");
  }

  return (
    <>
      <form onSubmit={submit} className="card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="label" htmlFor="search-blood">Blood group</label>
          <select
            id="search-blood"
            className="input"
            value={form.bloodGroup}
            onChange={(event) => setForm({ ...form, bloodGroup: event.target.value as BloodGroup })}
          >
            {BLOOD_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="search-district">District</label>
          <select
            id="search-district"
            className="input"
            required
            value={district}
            onChange={(event) => {
              setDistrict(event.target.value);
              setForm({ ...form, upazila: "" });
            }}
          >
            <option value="">Select district</option>
            {DISTRICTS.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="search-upazila">Upazila</label>
          <select
            id="search-upazila"
            className="input"
            required
            disabled={!district}
            value={form.upazila}
            onChange={(event) => setForm({ ...form, upazila: event.target.value })}
          >
            <option value="">{district ? "Select upazila" : "Select a district first"}</option>
            {upazilasFor(district).map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>
        <div className="flex items-end">
          <button type="submit" className="btn-primary w-full justify-center" disabled={pending}>
            <Search className="h-4 w-4" /> {pending ? "Searching..." : "Search donors"}
          </button>
        </div>
      </form>

      <div className="mt-10">
        {searched && !pending ? (
          donors.length ? (
            <>
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-ink-600">
                  {donors.length} donor{donors.length === 1 ? "" : "s"} found
                </p>
                <button type="button" onClick={() => void downloadPdf()} className="btn-outline btn-sm">
                  <Download className="h-4 w-4" /> Download results as PDF
                </button>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {donors.map((donor) => (
                  <div key={donor.id} className="card flex items-center gap-4 p-5">
                    <Avatar name={donor.name} src={donor.avatar} size="lg" />
                    <div className="min-w-0">
                      <p className="truncate font-display text-lg font-semibold text-ink-900">{donor.name}</p>
                      <span className="badge mt-1 bg-blood-50 text-blood-700">{donor.bloodGroup}</span>
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-ink-500">
                        <MapPin className="h-3.5 w-3.5" /> {donor.upazila}, {donor.district}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <EmptyState
              icon={UserRound}
              title="No donors matched this search"
              description="Try a different blood group or a nearby upazila. New donors join every day."
            />
          )
        ) : (
          <div className="grid place-items-center rounded-2xl border border-dashed border-ink-200 bg-white py-20 text-center">
            <Search className="h-8 w-8 text-ink-300" />
            <p className="mt-4 text-sm text-ink-500">
              Fill the form above to find donors near you.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
