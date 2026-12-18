import type { ReactNode } from "react";
import { PrivateGuard } from "@/components/auth/private-guard";
import { DashboardShell } from "@/components/dashboard/shell";

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <PrivateGuard>
      <DashboardShell>{children}</DashboardShell>
    </PrivateGuard>
  );
}
