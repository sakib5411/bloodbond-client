import { RoleGuard } from "@/components/auth/role-guard";
import { AllUsersPanel } from "@/components/admin/all-users-panel";

export default function AllUsersPage() {
  return (
    <RoleGuard allow={["admin"]}>
      <AllUsersPanel />
    </RoleGuard>
  );
}
