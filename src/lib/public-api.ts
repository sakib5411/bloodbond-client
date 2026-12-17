import { API_URL } from "./config";
import type { ApiPayload } from "./types";

/** Server-component fetch for public endpoints — no auth, always fresh. */
export async function publicFetch<T, M = unknown>(
  path: string
): Promise<ApiPayload<T, M> | null> {
  try {
    const response = await fetch(`${API_URL}${path}`, { cache: "no-store" });
    if (!response.ok) return null;
    return (await response.json()) as ApiPayload<T, M>;
  } catch {
    return null;
  }
}
