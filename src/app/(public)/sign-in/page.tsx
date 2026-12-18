import { Suspense } from "react";
import { AuthGuard } from "@/components/auth/auth-guard";
import { AuthShell } from "@/components/auth/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata = { title: "Sign in — BloodBond" };

export default function SignInPage() {
  return (
    <AuthGuard>
      <AuthShell title="Welcome back" subtitle="Sign in to continue saving lives with us.">
        <Suspense fallback={<div className="skeleton h-64" />}>
          <SignInForm />
        </Suspense>
      </AuthShell>
    </AuthGuard>
  );
}
