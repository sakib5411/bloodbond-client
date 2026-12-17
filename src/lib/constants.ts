import type { DonationStatus, Role } from "./types";

export const BLOOD_GROUPS = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"] as const;

export const DONATION_STATUSES: DonationStatus[] = [
  "pending",
  "inprogress",
  "done",
  "canceled",
];

export const STATUS_STYLES: Record<DonationStatus, string> = {
  pending: "bg-amber-100 text-amber-700",
  inprogress: "bg-sky-100 text-sky-700",
  done: "bg-emerald-100 text-emerald-700",
  canceled: "bg-ink-200 text-ink-600",
};

export const STATUS_LABELS: Record<DonationStatus, string> = {
  pending: "Pending",
  inprogress: "In progress",
  done: "Done",
  canceled: "Canceled",
};

export const ROLE_LABELS: Record<Role, string> = {
  donor: "Donor",
  volunteer: "Volunteer",
  admin: "Admin",
};

export const ROLE_STYLES: Record<Role, string> = {
  donor: "bg-blood-100 text-blood-700",
  volunteer: "bg-violet-100 text-violet-700",
  admin: "bg-ink-800 text-white",
};

export const SITE = {
  name: "BloodBond",
  tagline: "Every drop writes a new story",
  phone: "+880 1710-000000",
  email: "hello@bloodbond.example",
};
