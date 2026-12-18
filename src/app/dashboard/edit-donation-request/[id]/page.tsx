import { RoleGuard } from "@/components/auth/role-guard";
import { EditDonationForm } from "@/components/donation/edit-donation-form";

export default async function EditDonationPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <RoleGuard allow={["donor", "admin"]}>
      <EditDonationForm id={id} />
    </RoleGuard>
  );
}
