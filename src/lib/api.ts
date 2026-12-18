import { authClient } from "./auth-client";
import { API_URL } from "./config";
import type { ApiPayload } from "./types";

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

/** Short-lived JWT from BetterAuth; null when the visitor is signed out. */
export async function getToken(): Promise<string | null> {
  try {
    const result = await authClient.token();
    return result?.data?.token ?? null;
  } catch {
    return null;
  }
}

async function request<T, M = unknown>(
  path: string,
  init: RequestInit = {},
  withAuth = true
): Promise<ApiPayload<T, M>> {
  const headers = new Headers(init.headers);
  if (withAuth) {
    const token = await getToken();
    if (token) headers.set("Authorization", `Bearer ${token}`);
  }
  if (init.body && !(init.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, {
      ...init,
      headers,
      credentials: "include",
    });
  } catch {
    throw new ApiError("Could not reach the BloodBond server. Please try again shortly.", 0);
  }

  const payload = (await response.json().catch(() => null)) as ApiPayload<T, M> | null;
  if (!response.ok || !payload || payload.success === false) {
    throw new ApiError(payload?.message ?? `Request failed (${response.status})`, response.status);
  }
  return payload;
}

export const apiGet = <T, M = unknown>(path: string) => request<T, M>(path);

export const apiSend = <T, M = unknown>(
  path: string,
  body: unknown,
  method: "POST" | "PATCH" | "PUT" | "DELETE" = "POST"
) =>
  request<T, M>(path, {
    method,
    body: body instanceof FormData ? body : JSON.stringify(body),
  });

export const apiDelete = <T>(path: string) => request<T, unknown>(path, { method: "DELETE" });

/** Uploads an avatar through the server's ImgBB proxy. */
export async function uploadImage(file: File): Promise<string> {
  const form = new FormData();
  form.append("image", file);
  const payload = await request<{ url: string }>("/api/uploads", { method: "POST", body: form });
  return payload.data.url;
}
