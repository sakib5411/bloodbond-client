"use client";

import { useEffect, useState } from "react";
import { MoreHorizontal, Search, ShieldCheck, UserCheck, UserX } from "lucide-react";
import { toast } from "sonner";
import { apiSend } from "@/lib/api";
import { useApi } from "@/lib/use-api";
import type { PaginationMeta, SessionUser } from "@/lib/types";
import { Avatar } from "@/components/ui/avatar";
import { RoleBadge, UserStatusBadge } from "@/components/ui/badges";
import { Pagination } from "@/components/ui/pagination";
import { Spinner } from "@/components/ui/loaders";

export function AllUsersPanel() {
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [menu, setMenu] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMenu(null);
    };
    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target?.closest("[data-user-menu]")) setMenu(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onClick);
    };
  }, [menu]);
  const query = new URLSearchParams({ page: String(page), limit: "10" });
  if (status) query.set("status", status);
  if (search) query.set("search", search);

  const { data, loading, error, refetch } = useApi<{ data: SessionUser[]; meta: PaginationMeta }>(
    `/api/users?${query.toString()}`
  );

  async function act(user: SessionUser, action: "status" | "role", value: string) {
    setBusy(true);
    setMenu(null);
    try {
      await apiSend(`/api/users/${user.id}/${action}`, { [action]: value }, "PATCH");
      toast.success(action === "status" ? `User ${value === "blocked" ? "blocked" : "unblocked"}` : `Role set to ${value}`);
      await refetch();
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Action failed");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Administration</p>
          <h1 className="h2">All users</h1>
          <p className="mt-2 text-sm text-ink-600">Manage status and roles across the community.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <div className="relative">
            <Search className="absolute top-3 left-3 h-4 w-4 text-ink-400" />
            <input
              className="input pl-9"
              placeholder="Search name or email"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
            />
          </div>
          <select
            className="input min-w-40"
            value={status}
            onChange={(event) => {
              setStatus(event.target.value);
              setPage(1);
            }}
          >
            <option value="">All statuses</option>
            <option value="active">Active</option>
            <option value="blocked">Blocked</option>
          </select>
        </div>
      </div>

      {loading ? (
        <Spinner label="Loading users..." />
      ) : error ? (
        <p className="rounded-xl bg-blood-50 p-5 text-sm text-blood-700">{error}</p>
      ) : (
        <div className="card overflow-hidden">
          <div className="table-wrap border-0">
            <table className="table">
              <thead>
                <tr>
                  <th className="table-th">User</th>
                  <th className="table-th">Email</th>
                  <th className="table-th">Blood</th>
                  <th className="table-th">Location</th>
                  <th className="table-th">Role</th>
                  <th className="table-th">Status</th>
                  <th className="table-th">Actions</th>
                </tr>
              </thead>
              <tbody>
                {data?.data.map((user) => (
                  <tr key={user.id} className="hover:bg-cream-50">
                    <td className="table-td">
                      <div className="flex items-center gap-3">
                        <Avatar name={user.name} src={user.image} size="sm" />
                        <span className="font-semibold text-ink-900">{user.name}</span>
                      </div>
                    </td>
                    <td className="table-td text-xs">{user.email}</td>
                    <td className="table-td"><span className="badge bg-blood-50 text-blood-700">{user.bloodGroup ?? "—"}</span></td>
                    <td className="table-td text-xs">{user.upazila ? `${user.upazila}, ${user.district}` : "—"}</td>
                    <td className="table-td"><RoleBadge role={user.role} /></td>
                    <td className="table-td"><UserStatusBadge status={user.status ?? "active"} /></td>
                    <td className="table-td">
                      <div className="relative" data-user-menu>
                        <button
                          type="button"
                          className="btn-outline btn-sm px-2.5"
                          disabled={busy}
                          onClick={() => setMenu(menu === user.id ? null : user.id)}
                          aria-label={`Manage ${user.name}`}
                        >
                          <MoreHorizontal className="h-4 w-4" />
                        </button>
                        {menu === user.id ? (
                          <div className="absolute right-0 z-20 mt-2 w-52 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                            {user.status === "active" ? (
                              <button
                                type="button"
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-semibold text-blood-700 hover:bg-blood-50"
                                onClick={() => void act(user, "status", "blocked")}
                              >
                                <UserX className="h-3.5 w-3.5" /> Block user
                              </button>
                            ) : (
                              <button
                                type="button"
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-semibold text-emerald-700 hover:bg-emerald-50"
                                onClick={() => void act(user, "status", "active")}
                              >
                                <UserCheck className="h-3.5 w-3.5" /> Unblock user
                              </button>
                            )}
                            {user.role === "donor" ? (
                              <button
                                type="button"
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-semibold text-ink-700 hover:bg-cream-100"
                                onClick={() => void act(user, "role", "volunteer")}
                              >
                                <ShieldCheck className="h-3.5 w-3.5" /> Make volunteer
                              </button>
                            ) : null}
                            {user.role !== "admin" ? (
                              <button
                                type="button"
                                className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-xs font-semibold text-ink-700 hover:bg-cream-100"
                                onClick={() => void act(user, "role", "admin")}
                              >
                                <ShieldCheck className="h-3.5 w-3.5" /> Make admin
                              </button>
                            ) : null}
                          </div>
                        ) : null}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {data?.meta ? <Pagination meta={data.meta} onChange={setPage} /> : null}
        </div>
      )}
    </div>
  );
}
