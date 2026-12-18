import { RoleGuard } from "@/components/auth/role-guard";
import { DonationRequestsPanel } from "@/components/donation/donation-requests-panel";

export default function MyDonationRequestsPage() {
  return (
    <RoleGuard allow={["donor", "admin"]}>
      <DonationRequestsPanel
        endpoint="my"
        mode="own"
        title="My donation requests"
        subtitle="Every request you have created, with status and actions in one place."
        showCreate
      />
    </RoleGuard>
  );
}
