"use client";

import { useEffect, useState, type FormEvent } from "react";
import { Mail, Pencil, Save, X } from "lucide-react";
import { toast } from "sonner";
import { apiSend, uploadImage } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import { useAuth } from "@/components/providers/auth-provider";
import { BLOOD_GROUPS } from "@/lib/constants";
import { DISTRICTS, upazilasFor } from "@/lib/locations";
import type { BloodGroup, SessionUser } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { RoleBadge } from "@/components/ui/badges";
import { Spinner } from "@/components/ui/loaders";

export function ProfileForm() {
  const { user, refresh } = useAuth();
  const { data, loading, refetch } = useApi<SessionUser>("/api/users/me");
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [preview, setPreview] = useState("");
  const [form, setForm] = useState({
    name: "",
    bloodGroup: "O+" as BloodGroup,
    district: "",
    upazila: "",
  });

  useEffect(() => {
    const source = data ?? user;
    if (source) {
      // Form starts from the asynchronously loaded profile.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setForm({
        name: source.name,
        bloodGroup: (source.bloodGroup ?? "O+") as BloodGroup,
        district: source.district ?? "",
        upazila: source.upazila ?? "",
      });
      setPreview(source.image ?? "");
    }
  }, [data, user]);

  async function save(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    try {
      let image = preview;
      const input = document.getElementById("profile-avatar") as HTMLInputElement | null;
      const file = input?.files?.[0];
      if (file) image = await uploadImage(file);

      await apiSend(
        "/api/users/me",
        { ...form, image },
        "PATCH"
      );
      toast.success("Profile updated successfully");
      setEditing(false);
      await refetch();
      await refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Could not save profile");
    } finally {
      setSaving(false);
    }
  }

  if (loading && !data) return <Spinner label="Loading your profile..." />;

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="eyebrow">Account settings</p>
          <h1 className="h2">My profile</h1>
        </div>
        {!editing ? (
          <button type="button" className="btn-primary" onClick={() => setEditing(true)}>
            <Pencil className="h-4 w-4" /> Edit profile
          </button>
        ) : null}
      </div>

      <form onSubmit={save} className="card overflow-hidden">
        <div className="flex flex-col items-center gap-4 border-b border-ink-100 bg-cream-100 px-6 py-8 sm:flex-row">
          <Avatar name={form.name || "User"} src={preview} size="lg" />
          <div>
            <p className="font-display text-xl font-semibold text-ink-900">{form.name || "Your name"}</p>
            <p className="text-sm text-ink-500">{user?.email}</p>
            <div className="mt-2">{user ? <RoleBadge role={user.role} /> : null}</div>
          </div>
          {editing ? (
            <label
              htmlFor="profile-avatar"
              className="btn-outline btn-sm ml-auto cursor-pointer"
            >
              Change photo
              <input
                id="profile-avatar"
                type="file"
                accept="image/*"
                className="hidden"
                onChange={(event) => {
                  const file = event.target.files?.[0];
                  if (file) setPreview(URL.createObjectURL(file));
                }}
              />
            </label>
          ) : null}
        </div>

        <div className="grid gap-5 p-6 sm:grid-cols-2 sm:p-8">
          <div>
            <label className="label" htmlFor="profile-name">Full name</label>
            <input
              id="profile-name"
              className="input"
              disabled={!editing}
              value={form.name}
              onChange={(event) => setForm({ ...form, name: event.target.value })}
              required
              minLength={2}
            />
          </div>
          <div>
            <label className="label" htmlFor="profile-email">Email address</label>
            <div className="relative">
              <input
                id="profile-email"
                className="input pr-10 disabled:cursor-not-allowed disabled:opacity-80"
                value={user?.email ?? ""}
                readOnly
                disabled
              />
              <Mail className="absolute top-3 right-3 h-4 w-4 text-ink-400" />
            </div>
            <p className="mt-1 text-[11px] text-ink-400">Email cannot be changed.</p>
          </div>
          <div>
            <label className="label" htmlFor="profile-blood">Blood group</label>
            <select
              id="profile-blood"
              className="input"
              disabled={!editing}
              value={form.bloodGroup}
              onChange={(event) => setForm({ ...form, bloodGroup: event.target.value as BloodGroup })}
            >
              {BLOOD_GROUPS.map((group) => <option key={group} value={group}>{group}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="profile-district">District</label>
            <select
              id="profile-district"
              className="input"
              disabled={!editing}
              value={form.district}
              onChange={(event) => setForm({ ...form, district: event.target.value, upazila: "" })}
            >
              <option value="">Select district</option>
              {DISTRICTS.map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
          <div>
            <label className="label" htmlFor="profile-upazila">Upazila</label>
            <select
              id="profile-upazila"
              className="input"
              disabled={!editing || !form.district}
              value={form.upazila}
              onChange={(event) => setForm({ ...form, upazila: event.target.value })}
            >
              <option value="">Select upazila</option>
              {upazilasFor(form.district).map((name) => <option key={name} value={name}>{name}</option>)}
            </select>
          </div>
        </div>

        {editing ? (
          <div className="flex justify-end gap-2 border-t border-ink-100 bg-cream-50 px-6 py-4">
            <button
              type="button"
              className="btn-outline"
              onClick={() => {
                setEditing(false);
                setForm({
                  name: data?.name ?? user?.name ?? "",
                  bloodGroup: (data?.bloodGroup ?? user?.bloodGroup ?? "O+") as BloodGroup,
                  district: data?.district ?? user?.district ?? "",
                  upazila: data?.upazila ?? user?.upazila ?? "",
                });
                setPreview(data?.image ?? user?.image ?? "");
              }}
            >
              <X className="h-4 w-4" /> Cancel
            </button>
            <button type="submit" className="btn-primary" disabled={saving}>
              <Save className="h-4 w-4" /> {saving ? "Saving..." : "Save changes"}
            </button>
          </div>
        ) : null}
      </form>
    </div>
  );
}
