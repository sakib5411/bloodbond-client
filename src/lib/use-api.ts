"use client";

import { useCallback, useEffect, useState } from "react";
import { apiGet } from "./api";

interface UseApiResult<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: () => Promise<void>;
  setData: React.Dispatch<React.SetStateAction<T | null>>;
}

/** Small data-fetching hook shared by every dashboard table and card. */
export function useApi<T>(path: string | null, deps: unknown[] = []): UseApiResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(Boolean(path));
  const [error, setError] = useState<string | null>(null);
  const depsKey = JSON.stringify(deps);

  const refetch = useCallback(async () => {
    if (!path) return;
    setLoading(true);
    setError(null);
    try {
      const payload = await apiGet<T>(path);
      setData(payload.data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not load data");
    } finally {
      setLoading(false);
    }
    // depsKey is a stable serialisation of the dependency values.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path, depsKey]);

  useEffect(() => {
    // Fetch on mount / dependency change; state updates happen in the promise callbacks.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void refetch();
  }, [refetch]);

  return { data, loading, error, refetch, setData };
}
