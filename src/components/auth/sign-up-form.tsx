"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { ArrowRight, UploadCloud } from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { uploadImage } from "@/lib/api";
import { BLOOD_GROUPS } from "@/lib/constants";
import { DISTRICTS, upazilasFor } from "@/lib/locations";

export function SignUpForm() {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [preview, setPreview] = useState("");
  const [district, setDistrict] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    bloodGroup: "O+" as (typeof BLOOD_GROUPS)[number],
    upazila: "",
    password: "",
    confirmPassword: "",
  });

  function onAvatarChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) setPreview(URL.createObjectURL(file));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (form.password !== form.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }
    setPending(true);
    try {
      let image = "";
      const input = document.getElementById("signup-avatar") as HTMLInputElement | null;
      const file = input?.files?.[0];
      if (file) {
        setUploading(true);
        image = await uploadImage(file);
        setUploading(false);
      }

      // bloodGroup/district/upazila are BetterAuth additionalFields; the client
      // type does not infer them from the Express server, so cast the payload.
      const result = await authClient.signUp.email({
        name: form.name,
        email: form.email,
        password: form.password,
        image,
        bloodGroup: form.bloodGroup,
        district,
        upazila: form.upazila,
      } as unknown as { name: string; email: string; password: string; image?: string });

      if (result.error) {
        toast.error(result.error.message ?? "Could not create your account");
        return;
      }
      toast.success("Welcome to BloodBond!");
      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setUploading(false);
      setPending(false);
    }
  }

  return (
    <>
      <form onSubmit={submit} className="space-y-4">
        <div>
          <label className="label" htmlFor="signup-name">Full name</label>
          <input
            id="signup-name"
            className="input"
            required
            minLength={2}
            value={form.name}
            onChange={(event) => setForm({ ...form, name: event.target.value })}
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="label" htmlFor="signup-email">Email address</label>
          <input
            id="signup-email"
            type="email"
            className="input"
            required
            value={form.email}
            onChange={(event) => setForm({ ...form, email: event.target.value })}
            placeholder="you@example.com"
          />
        </div>

        <div>
          <span className="label">Avatar (optional)</span>
          <label
            htmlFor="signup-avatar"
            className="flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-ink-200 bg-white p-3 hover:border-blood-300"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center overflow-hidden rounded-full bg-blood-50 text-blood-600">
              {preview ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={preview} alt="Avatar preview" className="h-full w-full object-cover" />
              ) : (
                <UploadCloud className="h-5 w-5" />
              )}
            </span>
            <span className="text-xs text-ink-500">
              {uploading ? "Uploading image..." : "Click to upload a photo (JPG, PNG)"}
            </span>
            <input
              id="signup-avatar"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={onAvatarChange}
            />
          </label>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="signup-blood">Blood group</label>
            <select
              id="signup-blood"
              className="input"
              value={form.bloodGroup}
              onChange={(event) =>
                setForm({ ...form, bloodGroup: event.target.value as (typeof BLOOD_GROUPS)[number] })
              }
            >
              {BLOOD_GROUPS.map((group) => (
                <option key={group} value={group}>{group}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="signup-district">District</label>
            <select
              id="signup-district"
              className="input"
              required
              value={district}
              onChange={(event) => {
                setDistrict(event.target.value);
                setForm({ ...form, upazila: "" });
              }}
            >
              <option value="">Select district</option>
              {DISTRICTS.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="signup-upazila">Upazila</label>
          <select
            id="signup-upazila"
            className="input"
            required
            disabled={!district}
            value={form.upazila}
            onChange={(event) => setForm({ ...form, upazila: event.target.value })}
          >
            <option value="">{district ? "Select upazila" : "Select a district first"}</option>
            {upazilasFor(district).map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="label" htmlFor="signup-password">Password</label>
            <input
              id="signup-password"
              type="password"
              className="input"
              required
              minLength={6}
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              placeholder="At least 6 characters"
            />
          </div>
          <div>
            <label className="label" htmlFor="signup-confirm">Confirm password</label>
            <input
              id="signup-confirm"
              type="password"
              className="input"
              required
              minLength={6}
              value={form.confirmPassword}
              onChange={(event) => setForm({ ...form, confirmPassword: event.target.value })}
              placeholder="Repeat password"
            />
          </div>
        </div>

        <button type="submit" className="btn-primary mt-2 w-full justify-center" disabled={pending || uploading}>
          {pending || uploading ? "Creating account..." : "Create account"}
          <ArrowRight className="h-4 w-4" />
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-ink-500">
        Already a member?{" "}
        <Link href="/sign-in" className="font-semibold text-blood-600 hover:underline">
          Sign in instead
        </Link>
      </p>
    </>
  );
}
