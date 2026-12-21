"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
import { apiGet } from "@/lib/api";
import { formatMoney } from "@/lib/format";
import type { Fund } from "@/lib/types";

export function PaymentSuccess() {
  const params = useSearchParams();
  const [state, setState] = useState<"loading" | "done" | "error">("loading");
  const [fund, setFund] = useState<Fund | null>(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const tranId = params.get("tran_id");
    const sessionId = params.get("session_id");
    if (!tranId && !sessionId) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setState("error");
      setMessage("Missing payment reference.");
      return;
    }
    const endpoint = tranId
      ? `/api/funds/ssl/confirm?tran_id=${encodeURIComponent(tranId)}&val_id=${encodeURIComponent(params.get("val_id") ?? "")}`
      : `/api/funds/confirm?session_id=${encodeURIComponent(sessionId!)}`;
    apiGet<Fund | null>(endpoint)
      .then((payload) => {
        setFund(payload.data);
        setState("done");
      })
      .catch((error: unknown) => {
        setMessage(error instanceof Error ? error.message : "Could not confirm payment");
        setState("error");
      });
  }, [params]);

  return (
    <div className="mx-auto max-w-xl py-16 text-center">
      {state === "loading" ? (
        <>
          <Loader2 className="mx-auto h-10 w-10 animate-spin text-blood-600" />
          <h1 className="h2 mt-6">Confirming your payment...</h1>
          <p className="mt-3 text-sm text-ink-500">This usually takes just a moment.</p>
        </>
      ) : state === "done" ? (
        <>
          <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
          <h1 className="h2 mt-6">Thank you for your generosity!</h1>
          <p className="mt-3 text-sm text-ink-600">
            {fund ? `Your ৳ ${formatMoney(fund.amount)} contribution has been recorded.` : "Your contribution has been recorded."}
          </p>
          <Link href="/funding" className="btn-primary mt-8">View funding ledger</Link>
        </>
      ) : (
        <>
          <XCircle className="mx-auto h-12 w-12 text-blood-600" />
          <h1 className="h2 mt-6">We couldn&apos;t confirm that payment</h1>
          <p className="mt-3 text-sm text-ink-600">{message}</p>
          <Link href="/funding" className="btn-outline mt-8">Back to funding</Link>
        </>
      )}
    </div>
  );
}
