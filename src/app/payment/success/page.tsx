import { Suspense } from "react";
import { PrivateGuard } from "@/components/auth/private-guard";
import { PaymentSuccess } from "@/components/payment/payment-result";

export default function PaymentSuccessPage() {
  return (
    <PrivateGuard>
      <Suspense fallback={<p className="py-20 text-center text-sm text-ink-500">Loading...</p>}>
        <PaymentSuccess />
      </Suspense>
    </PrivateGuard>
  );
}
