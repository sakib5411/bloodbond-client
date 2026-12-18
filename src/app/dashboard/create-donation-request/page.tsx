import { RoleGuard } from "@/components/auth/role-guard";
import { CreateDonationForm } from "@/components/donation/create-donation-form";

export default function CreateDonationRequestPage() {
  return (
    <RoleGuard allow={["donor", "admin"]}>
      <CreateDonationForm />
    </RoleGuard>
  );
}
