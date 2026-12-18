import Link from "next/link";
import { Droplets } from "lucide-react";

export default function NotFound() {
  return (
    <div className="grid min-h-screen place-items-center bg-cream-50 p-4">
      <div className="text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-blood-50 text-blood-600">
          <Droplets className="h-8 w-8" />
        </span>
        <p className="mt-6 text-xs font-bold tracking-[0.2em] text-blood-600 uppercase">404</p>
        <h1 className="h2 mt-2">This page ran dry</h1>
        <p className="mt-3 text-sm text-ink-600">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/" className="btn-primary mt-7">Back to home</Link>
      </div>
    </div>
  );
}
