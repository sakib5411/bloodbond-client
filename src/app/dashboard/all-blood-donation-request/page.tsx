import { RoleGuard } from "@/components/auth/role-guard";
import { DonationRequestsPanel } from "@/components/donation/donation-requests-panel";

export default function AllBloodDonationRequestsPage() {
  return (
    <RoleGuard allow={["admin", "volunteer"]}>
      <DonationRequestsPanel
        endpoint="all"
        mode="all"
        title="All blood donation requests"
        subtitle="Every request from every donor. Volunteers can update status; admins can do more."
        showCreate={false}
      />
    </RoleGuard>
  );
}
