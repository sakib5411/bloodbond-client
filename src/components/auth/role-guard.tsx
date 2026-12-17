"use client";

import { useRouter } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useAuth } from "@/components/providers/auth-provider";
import type { Role } from "@/lib/types";

/** Hides a page from roles that lack permission, without flashing its content. */
export function RoleGuard({
  allow,
  children,
}: {
  allow: Role[];
  children: ReactNode;
}) {
  const router = useRouter();
  const { user, loading } = useAuth();
  const allowed = Boolean(user && allow.includes(user.role));

  useEffect(() => {
    if (!loading && user && !allowed) router.replace("/dashboard");
  }, [loading, user, allowed, router]);

  if (loading || !user || !allowed) return <div className="skeleton mx-auto my-10 h-64 max-w-6xl" />;
  return <>{children}</>;
}
