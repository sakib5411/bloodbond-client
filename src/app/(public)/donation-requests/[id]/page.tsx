import { PrivateGuard } from "@/components/auth/private-guard";
import { DonationDetails } from "@/components/donation/donation-details";

export const metadata = { title: "Request details — BloodBond" };

export default async function DonationDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return (
    <div className="container-page py-12">
      <PrivateGuard>
        <DonationDetails id={id} />
      </PrivateGuard>
    </div>
  );
}
