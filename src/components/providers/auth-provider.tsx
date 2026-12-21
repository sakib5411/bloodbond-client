"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { authClient } from "@/lib/auth-client";
import { apiGet } from "@/lib/api";
import type { SessionUser } from "@/lib/types";

interface AuthContextValue {
  user: SessionUser | null;
  loading: boolean;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  user: null,
  loading: true,
  refresh: async () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
  const { data, isPending, refetch } = authClient.useSession();
  const [profile, setProfile] = useState<SessionUser | null>(null);
  const [profileResolvedId, setProfileResolvedId] = useState<string | null>(null);

  const sessionUser = (data?.user as unknown as SessionUser | undefined) ?? null;

  // MongoDB is the source of truth for role/status, so a promotion or block
  // takes effect on the next reload without needing a fresh login.
  useEffect(() => {
    let cancelled = false;
    if (!sessionUser) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setProfile(null);
      setProfileResolvedId(null);
      return;
    }
    apiGet<SessionUser>("/api/users/me")
      .then((payload) => {
        if (!cancelled) {
          setProfile(payload.data);
          setProfileResolvedId(sessionUser.id);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setProfile(null);
          setProfileResolvedId(sessionUser.id);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [sessionUser?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const user: SessionUser | null = sessionUser
    ? { ...sessionUser, ...(profile?.id === sessionUser.id ? profile : {}) }
    : null;

  // Wait for the Mongo profile before any guard decides on a route. Without
  // this, a hard reload on a role-gated page can see role === undefined and
  // redirect even though the user is signed in.
  const loading = isPending || (sessionUser !== null && profileResolvedId !== sessionUser.id);

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        refresh: async () => {
          await refetch();
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  return useContext(AuthContext);
}

export function dashboardFor(): string {
  // Every role shares /dashboard; the page renders role-specific content.
  return "/dashboard";
}
