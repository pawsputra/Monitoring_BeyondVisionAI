"use client";

// ============================================================
// Beyond Vision AI — App Context
// Provides shared Theme + User state across all components
// ============================================================

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import type { User } from "@/types";
import { authService } from "@/services/api";

// ------------------------------------------------------------
// Theme Context
// ------------------------------------------------------------
interface ThemeContextValue {
  theme: "light" | "dark";
  isDark: boolean;
  toggleTheme: () => void;
  setLight: () => void;
  setDark: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  // On first mount: read from localStorage or system preference
  useEffect(() => {
    const stored = localStorage.getItem("bva_theme") as "light" | "dark" | null;
    const preferred = window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
    const active = stored ?? preferred;
    applyTheme(active);
    setTheme(active);
  }, []);

  function applyTheme(t: "light" | "dark") {
    if (t === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
    localStorage.setItem("bva_theme", t);
  }

  const toggleTheme = useCallback(() => {
    setTheme((prev) => {
      const next = prev === "light" ? "dark" : "light";
      applyTheme(next);
      return next;
    });
  }, []);

  const setLight = useCallback(() => {
    applyTheme("light");
    setTheme("light");
  }, []);

  const setDark = useCallback(() => {
    applyTheme("dark");
    setTheme("dark");
  }, []);

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === "dark", toggleTheme, setLight, setDark }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside AppProviders");
  return ctx;
}

// ------------------------------------------------------------
// User / Auth Context
// ------------------------------------------------------------
interface UserContextValue {
  user: User | null;
  setUser: (u: User | null) => void;
  refreshUser: () => void;
}

const UserContext = createContext<UserContextValue | null>(null);

function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // Read from storage on mount
  useEffect(() => {
    const stored = authService.getCurrentUser();
    if (stored) setUser(stored);
  }, []);

  const refreshUser = useCallback(() => {
    const stored = authService.getCurrentUser();
    setUser(stored);
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, refreshUser }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUserContext(): UserContextValue {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUserContext must be used inside AppProviders");
  return ctx;
}

// ------------------------------------------------------------
// Combined Provider
// ------------------------------------------------------------
export function AppProviders({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider>
      <UserProvider>{children}</UserProvider>
    </ThemeProvider>
  );
}
