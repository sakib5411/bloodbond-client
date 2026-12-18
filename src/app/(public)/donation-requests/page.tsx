import Link from "next/link";
import { ArrowRight, CalendarDays, Clock3, Droplets, MapPin, UserRound } from "lucide-react";
import { publicFetch } from "@/lib/public-api";
import { formatDate, formatTime } from "@/lib/format";
import type { PaginationMeta, PublicDonation } from "@/lib/types";
import { EmptyState } from "@/components/ui/empty-state";

export const dynamic = "force-dynamic";
export const metadata = { title: "Open donation requests — BloodBond" };

export default async function DonationRequestsPage() {
  const payload = await publicFetch<PublicDonation[], PaginationMeta>("/api/donations/pending?limit=50");
  const requests = payload?.data ?? [];

  return (
    <div>
      <section className="border-b border-ink-200/60 bg-white">
        <div className="container-page py-14">
          <p className="eyebrow">Open requests</p>
          <h1 className="h1 max-w-2xl">Someone nearby needs your blood today</h1>
          <p className="mt-5 max-w-2xl text-ink-600">
            These requests are waiting for a willing donor. Open one to learn the full story and offer your help.
          </p>
        </div>
      </section>

      <section className="container-page py-14">
        {requests.length ? (
          <>
            <div className="mb-6 flex items-center justify-between">
              <p className="text-sm font-semibold text-ink-600">
                {payload?.meta?.total ?? requests.length} open {requests.length === 1 ? "request" : "requests"}
              </p>
              <span className="badge bg-blood-50 text-blood-700">Updated live</span>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {requests.map((request) => (
                <article
                  key={request.id}
                  className="card group flex h-full flex-col p-6 transition hover:-translate-y-1 hover:shadow-xl"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blood-50 text-blood-600">
                      <Droplets className="h-6 w-6" />
                    </span>
                    <span className="badge bg-blood-600 text-white">{request.bloodGroup}</span>
                  </div>
                  <h2 className="h3 mt-5">{request.recipientName}</h2>
                  <div className="mt-4 space-y-2.5 text-sm text-ink-600">
                    <p className="flex items-center gap-2">
                      <MapPin className="h-4 w-4 shrink-0 text-blood-600" />
                      {request.recipientUpazila}, {request.recipientDistrict}
                    </p>
                    <p className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 shrink-0 text-blood-600" />
                      {formatDate(request.donationDate)}
                    </p>
                    <p className="flex items-center gap-2">
                      <Clock3 className="h-4 w-4 shrink-0 text-blood-600" />
                      {formatTime(request.donationTime)}
                    </p>
                    <p className="flex items-center gap-2">
                      <UserRound className="h-4 w-4 shrink-0 text-blood-600" />
                      Requested {formatDate(request.createdAt)}
                    </p>
                  </div>
                  <Link
                    href={`/donation-requests/${request.id}`}
                    className="btn-outline mt-auto w-full justify-center pt-2.5 pb-2.5 group-hover:border-blood-300 group-hover:text-blood-700"
                  >
                    View request <ArrowRight className="h-4 w-4" />
                  </Link>
                </article>
              ))}
            </div>
          </>
        ) : (
          <EmptyState
            icon={Droplets}
            title="No open requests right now"
            description="Check back soon — new requests appear here as soon as they are posted."
            actionLabel="Search for donors"
            actionHref="/search"
          />
        )}
      </section>
    </div>
  );
}
