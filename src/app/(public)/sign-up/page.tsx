import { AuthGuard } from "@/components/auth/auth-guard";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata = { title: "Join as a donor — BloodBond" };

export default function SignUpPage() {
  return (
    <AuthGuard>
      <AuthShell
        title="Join the circle"
        subtitle="Create your donor account in under a minute."
      >
        <SignUpForm />
      </AuthShell>
    </AuthGuard>
  );
}
