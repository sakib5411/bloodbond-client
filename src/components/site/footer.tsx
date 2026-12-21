import Link from "next/link";
import { Droplet, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/logo";
import { SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink-900 text-ink-200">
      <div className="container-page grid gap-10 py-14 md:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-300">
            A community-driven bridge between people who need blood and people who can give it.
            Every connection starts with one willing donor.
          </p>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white uppercase">Explore</p>
          <div className="flex flex-col gap-2.5 text-sm">
            <Link href="/" className="hover:text-white">Home</Link>
            <Link href="/donation-requests" className="hover:text-white">Donation Requests</Link>
            <Link href="/search" className="hover:text-white">Search Donors</Link>
            <Link href="/funding" className="hover:text-white">Community Funding</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white uppercase">Account</p>
          <div className="flex flex-col gap-2.5 text-sm">
            <Link href="/sign-up" className="hover:text-white">Join as a donor</Link>
            <Link href="/sign-in" className="hover:text-white">Log in</Link>
            <Link href="/dashboard/profile" className="hover:text-white">My profile</Link>
          </div>
        </div>
        <div>
          <p className="mb-4 text-xs font-bold tracking-[0.2em] text-white uppercase">Get in touch</p>
          <div className="flex flex-col gap-3 text-sm text-ink-300">
            <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> {SITE.phone}</span>
            <span className="flex items-center gap-2"><Mail className="h-4 w-4" /> {SITE.email}</span>
            <span className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Dhaka, Bangladesh</span>
            <span className="flex items-center gap-2 pt-2 text-xs">
              <Droplet className="h-4 w-4 text-blood-400" /> Available 24/7 for emergencies
            </span>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-page flex flex-col items-center justify-between gap-3 py-5 text-xs text-ink-400 sm:flex-row">
          <p>© {new Date().getFullYear()} BloodBond. Made with care for every drop.</p>
          <div className="flex items-center gap-4">
            <span
              aria-label="X (formerly Twitter)"
              title="X"
              className="grid h-7 w-7 place-items-center rounded-full border border-white/20 text-white"
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z" />
              </svg>
            </span>
            <Link href="/donation-requests" className="hover:text-white">Donate blood</Link>
            <Link href="/funding" className="hover:text-white">Support the mission</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
