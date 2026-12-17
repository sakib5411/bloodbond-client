import Link from "next/link";
import { Droplets } from "lucide-react";

export function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-2.5">
      <span className="grid h-9 w-9 place-items-center rounded-xl bg-blood-600 text-white shadow-md shadow-blood-600/25 transition group-hover:rotate-6">
        <Droplets className="h-5 w-5" />
      </span>
      <span className={`font-display text-xl font-semibold tracking-tight ${light ? "text-white" : "text-ink-900"}`}>
        Blood<span className="text-blood-600">Bond</span>
      </span>
    </Link>
  );
}
