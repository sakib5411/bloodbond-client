"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { dashboardFor, useAuth } from "@/components/providers/auth-provider";

/** Signed-in visitors never see sign-in/sign-up again. */
export function AuthGuard({ children }: { children: ReactNode }) {
  const router = useRouter();
  const { user, loading } = useAuth();

  useEffect(() => {
    if (!loading && user) router.replace(dashboardFor());
  }, [loading, user, router]);

  if (loading || user) return <div className="skeleton mx-auto my-20 h-96 max-w-md" />;
  return <>{children}</>;
}
