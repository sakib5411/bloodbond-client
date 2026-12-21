import Link from "next/link";
import { XCircle } from "lucide-react";
import { PrivateGuard } from "@/components/auth/private-guard";

export default function PaymentCancelPage() {
  return (
    <PrivateGuard>
      <div className="mx-auto max-w-xl py-20 text-center">
        <XCircle className="mx-auto h-12 w-12 text-blood-600" />
        <h1 className="h2 mt-6">Payment canceled</h1>
        <p className="mt-3 text-sm text-ink-600">
          No amount was charged. You can try again whenever you&apos;re ready.
        </p>
        <Link href="/funding" className="btn-primary mt-8">Back to funding</Link>
      </div>
    </PrivateGuard>
  );
}
