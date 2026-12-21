import Link from "next/link";
import { XCircle } from "lucide-react";
import { PrivateGuard } from "@/components/auth/private-guard";

export default async function PaymentCancelPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string }>;
}) {
  const { reason } = await searchParams;
  const failed = reason === "fail";

  return (
    <PrivateGuard>
      <div className="mx-auto max-w-xl py-20 text-center">
        <XCircle className="mx-auto h-12 w-12 text-blood-600" />
        <h1 className="h2 mt-6">{failed ? "Payment failed" : "Payment canceled"}</h1>
        <p className="mt-3 text-sm text-ink-600">
          {failed
            ? "SSLCommerz could not complete this payment. Nothing has been added to the funding ledger."
            : "You canceled the payment. No amount was charged, and you can try again whenever you're ready."}
        </p>
        <Link href="/funding" className="btn-primary mt-8">Back to funding</Link>
      </div>
    </PrivateGuard>
  );
}
