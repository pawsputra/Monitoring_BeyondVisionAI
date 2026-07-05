"use client";
// ============================================================
// Beyond Vision AI — Custom Hooks
// ============================================================

import { useState, useEffect, useCallback, useRef } from "react";
import type { DashboardData, HistoryRecord, AuthCredentials } from "@/types";
import { authService, dashboardService, historyService } from "@/services/api";
import { useUserContext } from "@/context/AppContext";

// Re-export theme hook from context (single source of truth)
export { useTheme } from "@/context/AppContext";

// ------------------------------------------------------------
// useAuth — uses shared UserContext so Header updates instantly
// ------------------------------------------------------------
export function useAuth() {
  const { user, setUser } = useUserContext();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    setIsInitialized(true);
  }, []);

  const login = useCallback(
    async (credentials: AuthCredentials) => {
      setIsLoading(true);
      setError(null);
      try {
        const res = await authService.login(credentials);
        if (res.success && res.data) {
          setUser(res.data);
          return { success: true };
        }
        setError(res.error ?? "Login failed");
        return { success: false, error: res.error };
      } catch {
        const msg = "An unexpected error occurred. Please try again.";
        setError(msg);
        return { success: false, error: msg };
      } finally {
        setIsLoading(false);
      }
    },
    [setUser]
  );

  const logout = useCallback(async () => {
    await authService.logout();
    setUser(null);
  }, [setUser]);

  return {
    user,
    isAuthenticated: !!user,
    isInitialized,
    isLoading,
    error,
    login,
    logout,
    clearError: () => setError(null),
  };
}

// ------------------------------------------------------------
// useDashboard — polling with 30s interval
// ------------------------------------------------------------
export function useDashboard(pollingIntervalMs = 30_000) {
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const fetchData = useCallback(async () => {
    try {
      const res = await dashboardService.getDashboardData();
      if (res.success && res.data) {
        setData(res.data);
        setError(null);
      } else {
        setError(res.error ?? "Failed to load dashboard data");
      }
    } catch {
      setError("Network error. Retrying...");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
    intervalRef.current = setInterval(fetchData, pollingIntervalMs);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [fetchData, pollingIntervalMs]);

  return { data, isLoading, error, refetch: fetchData };
}

// ------------------------------------------------------------
// useHistory
// ------------------------------------------------------------
export function useHistory() {
  const [records, setRecords] = useState<HistoryRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    historyService.getHistory().then((res) => {
      if (res.success && res.data) {
        setRecords(res.data);
      } else {
        setError(res.error ?? "Failed to load history");
      }
      setIsLoading(false);
    });
  }, []);

  return { records, isLoading, error };
}

// ------------------------------------------------------------
// useLocalStorage
// ------------------------------------------------------------
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [stored, setStored] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    try {
      const item = localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      setStored((prev) => {
        const next =
          typeof value === "function" ? (value as (p: T) => T)(prev) : value;
        localStorage.setItem(key, JSON.stringify(next));
        return next;
      });
    },
    [key]
  );

  return [stored, setValue] as const;
}
