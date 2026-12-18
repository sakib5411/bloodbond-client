"use client";

import { useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => console.error(error), [error]);

  return (
    <div className="grid min-h-screen place-items-center bg-cream-50 p-4">
      <div className="card max-w-md p-8 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-xl bg-blood-50 text-blood-600">
          <AlertTriangle className="h-6 w-6" />
        </span>
        <h1 className="h2 mt-5">Something went wrong</h1>
        <p className="mt-3 text-sm text-ink-600">
          We couldn&apos;t load this page. Please try again — your data is safe.
        </p>
        <button type="button" className="btn-primary mt-6" onClick={reset}>Try again</button>
      </div>
    </div>
  );
}
