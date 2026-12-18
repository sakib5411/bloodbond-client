"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";

export function SignInForm() {
  const router = useRouter();
  const params = useSearchParams();
  const [pending, setPending] = useState(false);
  const [form, setForm] = useState({ email: "", password: "" });

  async function submit(event: FormEvent) {
    event.preventDefault();
    setPending(true);
    const result = await authClient.signIn.email(form);
    setPending(false);

    if (result.error) {
      toast.error(result.error.message ?? "Invalid email or password");
      return;
    }
    toast.success("Welcome back!");
    const redirect = params.get("redirect");
    router.replace(redirect ? decodeURIComponent(redirect) : "/dashboard");
    router.refresh();
  }

  return (
    <>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="sign-in-email">Email address</label>
          <input
            id="sign-in-email"
            type="email"
            className="input"
            required
            autoComplete="email"
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="label" htmlFor="sign-in-password">Password</label>
          <input
            id="sign-in-password"
            type="password"
            className="input"
            required
            minLength={6}
            autoComplete="current-password"
            value={form.password}
            onChange={(event) => setForm({ ...form, password: event.target.value })}
            placeholder="At least 6 characters"
          />
        </div>
        <button type="submit" className="btn-primary mt-2 w-full justify-center" disabled={pending}>
          {pending ? "Signing in..." : "Sign in"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-500">
        New here?{" "}
        <Link href="/sign-up" className="font-semibold text-blood-600 hover:underline">
          Create an account
        </Link>
      </p>
    </>
  );
}
