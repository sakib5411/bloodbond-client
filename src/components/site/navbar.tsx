"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  Droplets,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { useAuth } from "@/components/providers/auth-provider";
import { Avatar } from "@/components/ui/avatar";
import { Logo } from "@/components/brand/logo";

const links = [
  { href: "/donation-requests", label: "Donation Requests", icon: Droplets },
  { href: "/search", label: "Search Donors", icon: Search },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const dropdown = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    const close = (event: MouseEvent) => {
      if (dropdown.current && !dropdown.current.contains(event.target as Node)) setMenu(false);
    };
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  const logout = async () => {
    await authClient.signOut();
    toast.success("You have been signed out");
    router.push("/");
    router.refresh();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-ink-200/70 bg-cream-50/90 backdrop-blur-xl">
      <nav className="container-page flex h-16 items-center justify-between gap-4">
        <Logo />

        <div className="hidden items-center gap-1 md:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                pathname === href
                  ? "bg-blood-50 text-blood-700"
                  : "text-ink-600 hover:bg-ink-100 hover:text-ink-900"
              }`}
            >
              {label}
            </Link>
          ))}
          {user ? (
            <Link
              href="/funding"
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                pathname === "/funding"
                  ? "bg-blood-50 text-blood-700"
                  : "text-ink-600 hover:bg-ink-100 hover:text-ink-900"
              }`}
            >
              Funding
            </Link>
          ) : null}
        </div>

        <div className="hidden items-center gap-2 md:flex">
          {loading ? (
            <div className="skeleton h-9 w-24" />
          ) : user ? (
            <div className="relative" ref={dropdown}>
              <button
                type="button"
                onClick={() => setMenu((value) => !value)}
                className="flex items-center gap-2 rounded-full border border-ink-200 bg-white py-1 pr-2 pl-1 transition hover:border-blood-300"
              >
                <Avatar name={user.name} src={user.image} size="sm" />
                <ChevronDown className="h-4 w-4 text-ink-500" />
              </button>
              {menu ? (
                <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-xl border border-ink-200 bg-white shadow-xl">
                  <div className="border-b border-ink-100 px-4 py-3">
                    <p className="truncate text-sm font-semibold text-ink-900">{user.name}</p>
                    <p className="truncate text-xs text-ink-500">{user.email}</p>
                  </div>
                  <Link
                    href="/dashboard"
                    className="flex items-center gap-2 px-4 py-3 text-sm text-ink-700 hover:bg-cream-100"
                  >
                    <LayoutDashboard className="h-4 w-4" /> Dashboard
                  </Link>
                  <button
                    type="button"
                    onClick={() => void logout()}
                    className="flex w-full items-center gap-2 px-4 py-3 text-left text-sm text-blood-700 hover:bg-blood-50"
                  >
                    <LogOut className="h-4 w-4" /> Logout
                  </button>
                </div>
              ) : null}
            </div>
          ) : (
            <>
              <Link href="/sign-in" className="btn-ghost">
                Log in
              </Link>
              <Link href="/sign-up" className="btn-primary">
                Join as a donor
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="btn-ghost md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle menu"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open ? (
        <div className="border-t border-ink-100 bg-white px-4 py-4 md:hidden">
          <div className="flex flex-col gap-1">
            {links.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-cream-100"
              >
                <Icon className="h-4 w-4" /> {label}
              </Link>
            ))}
            {user ? (
              <>
                <Link href="/funding" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-cream-100">
                  Funding
                </Link>
                <Link href="/dashboard" className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-cream-100">
                  <LayoutDashboard className="h-4 w-4" /> Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => void logout()}
                  className="flex items-center gap-2 rounded-xl px-3 py-2.5 text-left text-sm font-semibold text-blood-700 hover:bg-blood-50"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              </>
            ) : (
              <>
                <Link href="/sign-in" className="rounded-xl px-3 py-2.5 text-sm font-semibold text-ink-700 hover:bg-cream-100">
                  Log in
                </Link>
                <Link href="/sign-up" className="btn-primary mt-2 justify-center">
                  Join as a donor
                </Link>
              </>
            )}
          </div>
        </div>
      ) : null}
    </header>
  );
}
