import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Droplets,
  HeartHandshake,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ContactForm } from "@/components/site/contact-form";
import { Reveal } from "@/components/site/reveal";
import { SITE } from "@/lib/constants";

const steps = [
  {
    icon: Droplets,
    title: "Post or find a request",
    text: "Recipients describe exactly what they need, and donors browse open requests nearby.",
  },
  {
    icon: HeartHandshake,
    title: "Connect with confidence",
    text: "Verified profiles, blood groups and locations make every connection safer and faster.",
  },
  {
    icon: CheckCircle2,
    title: "Give the gift of life",
    text: "Confirm your donation, keep the requester updated, and move the request to done.",
  },
];

const features = [
  {
    icon: MapPin,
    title: "Search by location",
    text: "Filter willing donors by blood group, district and upazila in seconds.",
  },
  {
    icon: ShieldCheck,
    title: "Role-based access",
    text: "Donors, volunteers and admins each see exactly the tools they need.",
  },
  {
    icon: Clock3,
    title: "Real-time status",
    text: "Track every request from pending to in progress, done or canceled.",
  },
  {
    icon: Sparkles,
    title: "AI donation guide",
    text: "Get instant answers about eligibility, preparation and aftercare, right on the site.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden border-b border-ink-200/60">
        <div className="container-page grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div className="animate-fade-up">
            <span className="eyebrow flex items-center gap-2">
              <span className="h-px w-8 bg-blood-600" /> A lifeline, one click away
            </span>
            <h1 className="h1">
              Every drop <span className="text-blood-600">writes</span> a new story.
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-ink-600 sm:text-lg">
              BloodBond connects people who need blood with donors who are ready to help.
              Post a request, find a match nearby, and turn a moment of need into a moment of hope.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/sign-up" className="btn-primary">
                <Droplets className="h-4 w-4" /> Join as a donor
              </Link>
              <Link href="/search" className="btn-outline">
                <Search className="h-4 w-4" /> Search Donors
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-ink-500">
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blood-600" /> Free to join</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blood-600" /> Verified community</span>
              <span className="flex items-center gap-2"><CheckCircle2 className="h-4 w-4 text-blood-600" /> Nationwide coverage</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <div className="animate-float rounded-3xl border border-ink-200 bg-white p-7 shadow-2xl shadow-blood-900/10">
              <div className="flex items-start justify-between">
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-blood-50 text-blood-600">
                  <Droplets className="h-8 w-8" />
                </span>
                <span className="badge bg-emerald-100 text-emerald-700">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Live requests
                </span>
              </div>
              <p className="mt-8 text-xs font-bold tracking-widest text-ink-400 uppercase">Urgent request</p>
              <p className="mt-2 font-display text-3xl font-semibold text-ink-900">O− needed today</p>
              <p className="mt-2 text-sm text-ink-500">Dhaka Medical College Hospital · Mohammadpur</p>
              <div className="mt-7 flex items-center gap-3 border-t border-ink-100 pt-5">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-blood-100 text-xs font-bold text-blood-700">
                  AK
                </span>
                <div>
                  <p className="text-sm font-semibold text-ink-800">Ayesha Karim</p>
                  <p className="text-xs text-ink-500">Requested 12 minutes ago</p>
                </div>
                <Activity className="ml-auto h-5 w-5 text-blood-500" />
              </div>
            </div>
            <div className="absolute -top-5 -left-5 rounded-2xl bg-ink-900 px-4 py-3 text-white shadow-xl">
              <p className="font-display text-xl font-semibold">2.4k+</p>
              <p className="text-[11px] text-ink-300">willing donors</p>
            </div>
            <div className="absolute -right-3 -bottom-5 rounded-2xl bg-blood-600 px-4 py-3 text-white shadow-xl">
              <p className="font-display text-xl font-semibold">12 min</p>
              <p className="text-[11px] text-blood-100">average match time</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className="border-b border-ink-200/60 bg-white">
        <div className="container-page grid grid-cols-2 gap-6 py-10 md:grid-cols-4">
          {[
            { value: "2.4k+", label: "Registered donors" },
            { value: "8.6k", label: "Lives supported" },
            { value: "64", label: "Districts covered" },
            { value: "24/7", label: "Community support" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-semibold text-blood-600">{stat.value}</p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-ink-500 uppercase">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="container-page py-20">
        <Reveal>
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 className="h2">A simpler way to save a life</h2>
            <p className="mt-3 text-ink-600">
              No paperwork, no guesswork. Three clear steps stand between a request and a donor.
            </p>
          </div>
        </Reveal>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 0.08}>
              <div className="card group h-full p-6 transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-blood-50 text-blood-600 transition group-hover:bg-blood-600 group-hover:text-white">
                    <step.icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl text-ink-200">0{index + 1}</span>
                </div>
                <h3 className="h3 mt-6">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-600">{step.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured */}
      <section className="border-y border-ink-200/60 bg-cream-100 py-20">
        <div className="container-page grid gap-12 lg:grid-cols-2 lg:items-center">
          <Reveal>
            <div>
              <p className="eyebrow">Why BloodBond</p>
              <h2 className="h2">Built for real moments, not just another form</h2>
              <p className="mt-4 max-w-xl text-ink-600">
                We designed every screen around the person in need and the person who shows up.
                Clear information, respectful design and tools that actually get out of the way.
              </p>
              <Link href="/donation-requests" className="btn-dark mt-7">
                Browse open requests <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2">
            {features.map((feature, index) => (
              <Reveal key={feature.title} delay={index * 0.06}>
                <div className="card h-full p-5">
                  <feature.icon className="h-5 w-5 text-blood-600" />
                  <h3 className="mt-4 text-sm font-bold text-ink-900">{feature.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-600">{feature.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container-page py-20">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl bg-ink-900 px-6 py-14 text-center sm:px-12">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(230,57,70,0.3),transparent_45%),radial-gradient(circle_at_80%_80%,rgba(230,57,70,0.2),transparent_45%)]" />
            <div className="relative">
              <Users className="mx-auto h-8 w-8 text-blood-300" />
              <h2 className="h2 mt-5 text-white">Someone is waiting right now</h2>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-ink-300">
                Joining takes a minute. Your blood group and location are all we need to make the first connection.
              </p>
              <Link href="/sign-up" className="btn-primary mt-7">
                Become a donor <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact */}
      <section id="contact" className="border-t border-ink-200/60 bg-white py-20">
        <div className="container-page grid gap-10 lg:grid-cols-2">
          <Reveal>
            <div>
              <p className="eyebrow">Contact us</p>
              <h2 className="h2">Questions? We&apos;re one message away.</h2>
              <p className="mt-4 max-w-lg text-ink-600">
                Whether you are organizing a drive or need help with a request, our team is here to guide you.
              </p>
              <div className="mt-8 space-y-4 text-sm">
                <p className="flex items-center gap-3"><Phone className="h-5 w-5 text-blood-600" /> {SITE.phone}</p>
                <p className="flex items-center gap-3"><MapPin className="h-5 w-5 text-blood-600" /> Dhaka, Bangladesh</p>
                <p className="flex items-center gap-3"><Clock3 className="h-5 w-5 text-blood-600" /> Every day, 8am – 10pm</p>
              </div>
            </div>
          </Reveal>
          <ContactForm />
        </div>
      </section>
    </>
  );
}
