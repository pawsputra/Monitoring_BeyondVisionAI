"use client";

import { useState, useRef, useEffect } from "react";
import { Menu, Sun, Moon, Shield, ChevronDown, LogOut, Settings } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { cn } from "@/utils";
import { useTheme } from "@/context/AppContext";
import { useUserContext } from "@/context/AppContext";
import { authService } from "@/services/api";

export default function Header({ onMenuClick }: { onMenuClick: () => void }) {
  const router = useRouter();
  const { isDark, toggleTheme } = useTheme();
  const { user, setUser } = useUserContext();
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  async function handleLogout() {
    await authService.logout();
    setUser(null);           // clear user context dulu baru redirect
    router.push("/login");
  }

  return (
    <header className="sticky top-0 z-10 flex items-center justify-between px-4 lg:px-6 h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
      {/* Left */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#6C4CF1] flex items-center justify-center shadow-sm shadow-[#6C4CF1]/30">
            <Shield className="w-4 h-4 text-white" />
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-bold text-slate-900 dark:text-white leading-none">Beyond Vision AI</p>
            <p className="text-[11px] text-[#6C4CF1] font-semibold leading-tight">GRED | PRIME</p>
          </div>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className={cn(
            "relative w-14 h-7 rounded-full transition-colors duration-300 flex items-center px-1",
            isDark ? "bg-[#6C4CF1]" : "bg-slate-200"
          )}
          aria-label="Toggle theme"
        >
          <span
            className={cn(
              "absolute w-5 h-5 rounded-full bg-white shadow-sm transition-transform duration-300 flex items-center justify-center",
              isDark ? "translate-x-7" : "translate-x-0"
            )}
          >
            {isDark
              ? <Moon className="w-3 h-3 text-[#6C4CF1]" />
              : <Sun className="w-3 h-3 text-amber-500" />
            }
          </span>
        </button>

        {/* Profile dropdown */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setProfileOpen((v) => !v)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#6C4CF1] to-[#8A6EFF] flex items-center justify-center shadow-sm">
              <span className="text-xs font-bold text-white">
                {user?.displayName?.charAt(0) ?? "G"}
              </span>
            </div>
            <div className="hidden sm:block text-left">
              <p className="text-sm font-semibold text-slate-900 dark:text-white leading-none">
                {user?.displayName ?? "GRED | PRIME"}
              </p>
              <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-tight capitalize">
                {user?.role ?? "admin"}
              </p>
            </div>
            <ChevronDown className={cn("w-4 h-4 text-slate-400 transition-transform duration-200", profileOpen && "rotate-180")} />
          </button>

          {profileOpen && (
            <div className="absolute right-0 mt-2 w-48 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-700">
                <p className="text-sm font-semibold text-slate-900 dark:text-white truncate">
                  {user?.displayName ?? "GRED | PRIME"}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                  @{user?.username ?? "gred.prime"}
                </p>
              </div>
              <div className="py-1">
                <Link
                  href="/settings"
                  onClick={() => setProfileOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-sm text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors"
                >
                  <Settings className="w-4 h-4" />
                  Settings
                </Link>
                <button
                  onClick={handleLogout}
                  className="w-full flex items-center gap-2.5 px-4 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors"
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
