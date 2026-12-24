"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import {
  ClipboardList,
  FilePlus2,
  HandCoins,
  LayoutDashboard,
  LogOut,
  Menu,
  UserCog,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/components/providers/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/brand/logo";
import { ROLE_LABELS } from "@/lib/constants";

const allLinks = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, roles: ["donor", "volunteer", "admin"] },
  { href: "/dashboard/create-donation-request", label: "Create Request", icon: FilePlus2, roles: ["donor", "admin"] },
  { href: "/dashboard/my-donation-requests", label: "My Requests", icon: ClipboardList, roles: ["donor", "admin"] },
  { href: "/dashboard/all-blood-donation-request", label: "All Requests", icon: ClipboardList, roles: ["volunteer", "admin"] },
  { href: "/dashboard/all-users", label: "All Users", icon: Users, roles: ["admin"] },
  { href: "/dashboard/profile", label: "My Profile", icon: UserCog, roles: ["donor", "volunteer", "admin"] },
  { href: "/dashboard/funding", label: "Funding", icon: HandCoins, roles: ["donor", "volunteer", "admin"] },
] as const;

export function DashboardShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user } = useAuth();
  const [open, setOpen] = useState(false);
  const links = allLinks.filter((link) => user && (link.roles as readonly string[]).includes(user.role));

  async function logout() {
    await authClient.signOut();
    toast.success("Signed out");
    router.push("/");
    router.refresh();
  }

  const sidebar = (
    <div className="flex h-full flex-col">
      <div className="border-b border-white/10 px-6 py-5">
        <Logo light />
      </div>
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-6">
        <p className="px-3 pb-2 text-[10px] font-bold tracking-[0.2em] text-ink-400 uppercase">Workspace</p>
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                active
                  ? "bg-blood-600 text-white shadow-lg shadow-blood-900/30"
                  : "text-ink-300 hover:bg-white/10 hover:text-white"
              }`}
            >
              <Icon className="h-4 w-4" /> {label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4">
        <button
          type="button"
          onClick={() => void logout()}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-300 hover:bg-white/10 hover:text-white"
        >
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-cream-50">
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-64 bg-ink-900 lg:block">{sidebar}</aside>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close sidebar"
            className="absolute inset-0 bg-ink-950/60"
            onClick={() => setOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 w-72 bg-ink-900">{sidebar}</aside>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col lg:ml-64">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-ink-200/70 bg-cream-50/90 px-4 backdrop-blur-xl sm:px-6">
          <button
            type="button"
            className="btn-ghost lg:hidden"
            onClick={() => setOpen(true)}
            aria-label="Open sidebar"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
          <div className="ml-auto flex items-center gap-3">
            <div className="hidden text-right sm:block">
              <p className="text-sm font-semibold text-ink-900">{user?.name}</p>
              <p className="text-[11px] text-ink-500">{user ? ROLE_LABELS[user.role] : ""}</p>
            </div>
            <Avatar name={user?.name ?? "User"} src={user?.image} size="sm" />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
