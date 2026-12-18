import type { ReactNode } from "react";
import { Droplets, HeartHandshake, Search, ShieldCheck } from "lucide-react";
import { Logo } from "@/components/brand/logo";

export function AuthShell({
  title,
  subtitle,
  children,
}: {
  title: string;
  subtitle: string;
  children: ReactNode;
}) {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <section className="relative hidden overflow-hidden bg-ink-900 px-12 py-16 text-white lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_25%,rgba(230,57,70,0.35),transparent_45%),radial-gradient(circle_at_85%_85%,rgba(230,57,70,0.2),transparent_45%)]" />
        <div className="relative">
          <Logo light />
          <div className="mt-24 max-w-md">
            <p className="text-xs font-bold tracking-[0.22em] text-blood-200 uppercase">Welcome to the circle</p>
            <h2 className="font-display mt-4 text-4xl leading-tight font-semibold">
              One decision can change someone&apos;s tomorrow.
            </h2>
            <p className="mt-5 text-sm leading-relaxed text-ink-300">
              Join thousands of donors who quietly show up when it matters most.
            </p>
          </div>
        </div>
        <div className="relative grid grid-cols-3 gap-3">
          {[
            { icon: ShieldCheck, label: "Verified" },
            { icon: Search, label: "Local match" },
            { icon: HeartHandshake, label: "Real impact" },
          ].map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-xl border border-white/10 bg-white/5 p-4 backdrop-blur">
              <Icon className="h-5 w-5 text-blood-300" />
              <p className="mt-3 text-xs font-semibold text-white">{label}</p>
            </div>
          ))}
        </div>
        <Droplets className="absolute -right-10 -bottom-10 h-72 w-72 text-white/5" />
      </section>

      <section className="flex flex-col bg-cream-50 px-5 py-10 sm:px-10">
        <div className="mb-10 lg:hidden">
          <Logo />
        </div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center">
          <h1 className="h2">{title}</h1>
          <p className="mt-2 text-sm text-ink-500">{subtitle}</p>
          <div className="mt-8">{children}</div>
        </div>
        <p className="mx-auto mt-10 text-xs text-ink-400">
          © {new Date().getFullYear()} BloodBond · Every drop counts
        </p>
      </section>
    </main>
  );
}
