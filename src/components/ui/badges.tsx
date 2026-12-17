import { STATUS_LABELS, STATUS_STYLES, ROLE_LABELS, ROLE_STYLES } from "@/lib/constants";
import type { DonationStatus, Role, UserStatus } from "@/lib/types";

export function StatusBadge({ status }: { status: DonationStatus }) {
  return <span className={`badge ${STATUS_STYLES[status]}`}>{STATUS_LABELS[status]}</span>;
}

export function RoleBadge({ role }: { role: Role }) {
  return <span className={`badge ${ROLE_STYLES[role]}`}>{ROLE_LABELS[role]}</span>;
}

export function UserStatusBadge({ status }: { status: UserStatus }) {
  return (
    <span className={`badge ${status === "active" ? "bg-emerald-100 text-emerald-700" : "bg-blood-100 text-blood-700"}`}>
      {status === "active" ? "Active" : "Blocked"}
    </span>
  );
}
