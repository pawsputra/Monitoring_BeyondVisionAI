"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  Shield,
  Eye,
  EyeOff,
  AlertCircle,
  Loader2,
  Lock,
  User,
} from "lucide-react";
import { cn } from "@/utils";
import { useAuth } from "@/hooks";
import { useUserContext } from "@/context/AppContext";

export default function LoginPage() {
  const router = useRouter();
  const { login, isAuthenticated, isLoading, error, clearError } = useAuth();
  const { setUser } = useUserContext();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{ username?: string; password?: string }>({});

  // If already authenticated, redirect to dashboard
  useEffect(() => {
    if (isAuthenticated) router.push("/dashboard");
  }, [isAuthenticated, router]);

  function validate(): boolean {
    const errors: typeof fieldErrors = {};
    if (!username.trim()) errors.username = "Username is required";
    else if (username.trim().length < 3) errors.username = "Username must be at least 3 characters";
    if (!password) errors.password = "Password is required";
    else if (password.length < 6) errors.password = "Password must be at least 6 characters";
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    clearError();
    if (!validate()) return;
    const result = await login({ username: username.trim(), password, rememberMe });
    if (result.success) {
      // Sync the shared UserContext so Header displays correct name immediately
      const { authService } = await import("@/services/api");
      const user = authService.getCurrentUser();
      if (user) setUser(user);
      router.push("/dashboard");
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-violet-50 to-slate-100 dark:from-[#0F172A] dark:via-[#0F172A] dark:to-[#1e1b4b] flex items-center justify-center p-4">
      {/* Background decoration */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[#6C4CF1]/10 blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[#8A6EFF]/10 blur-3xl" />
      </div>

      <div className="relative w-full max-w-md fade-in">
        {/* Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl shadow-slate-900/10 dark:shadow-black/40 border border-slate-200/60 dark:border-slate-800 overflow-hidden">
          {/* Top accent bar */}
          <div className="h-1 bg-gradient-to-r from-[#6C4CF1] via-[#8A6EFF] to-[#6C4CF1]" />

          <div className="px-8 pt-8 pb-10">
            {/* Logo & Brand */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6C4CF1] to-[#8A6EFF] flex items-center justify-center shadow-lg shadow-[#6C4CF1]/30 mb-4">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <div className="text-center">
                <p className="text-xs font-bold text-[#6C4CF1] uppercase tracking-[0.2em] mb-1">
                  GRED | PRIME
                </p>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  Beyond Vision AI
                </h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  IoT Safety Monitoring Dashboard
                </p>
              </div>
            </div>

            {/* Global error alert */}
            {error && (
              <div className="mb-5 flex items-start gap-2.5 p-3.5 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-800 rounded-xl">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-red-700 dark:text-red-400">{error}</p>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Username */}
              <div>
                <label
                  htmlFor="username"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Username
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <User className={cn("w-4 h-4", fieldErrors.username ? "text-red-400" : "text-slate-400")} />
                  </div>
                  <input
                    id="username"
                    type="text"
                    autoComplete="username"
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      if (fieldErrors.username) setFieldErrors((p) => ({ ...p, username: undefined }));
                    }}
                    placeholder="Enter your username"
                    className={cn(
                      "w-full pl-10 pr-4 py-3 rounded-xl text-sm outline-none transition-all",
                      "bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white",
                      "border placeholder:text-slate-400 dark:placeholder:text-slate-500",
                      fieldErrors.username
                        ? "border-red-300 dark:border-red-700 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
                        : "border-slate-200 dark:border-slate-700 focus:border-[#6C4CF1] focus:ring-2 focus:ring-[#6C4CF1]/20"
                    )}
                  />
                </div>
                {fieldErrors.username && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.username}
                  </p>
                )}
              </div>

              {/* Password */}
              <div>
                <label
                  htmlFor="password"
                  className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Password
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                    <Lock className={cn("w-4 h-4", fieldErrors.password ? "text-red-400" : "text-slate-400")} />
                  </div>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (fieldErrors.password) setFieldErrors((p) => ({ ...p, password: undefined }));
                    }}
                    placeholder="Enter your password"
                    className={cn(
                      "w-full pl-10 pr-11 py-3 rounded-xl text-sm outline-none transition-all",
                      "bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white",
                      "border placeholder:text-slate-400 dark:placeholder:text-slate-500",
                      fieldErrors.password
                        ? "border-red-300 dark:border-red-700 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
                        : "border-slate-200 dark:border-slate-700 focus:border-[#6C4CF1] focus:ring-2 focus:ring-[#6C4CF1]/20"
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((v) => !v)}
                    className="absolute inset-y-0 right-3 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                {fieldErrors.password && (
                  <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3" />
                    {fieldErrors.password}
                  </p>
                )}
              </div>

              {/* Remember Me */}
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setRememberMe((v) => !v)}
                  className={cn(
                    "w-5 h-5 rounded-md border-2 flex items-center justify-center transition-all flex-shrink-0",
                    rememberMe
                      ? "bg-[#6C4CF1] border-[#6C4CF1]"
                      : "bg-white dark:bg-slate-800 border-slate-300 dark:border-slate-600"
                  )}
                  role="checkbox"
                  aria-checked={rememberMe}
                >
                  {rememberMe && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 12 12">
                      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </button>
                <span
                  className="text-sm text-slate-600 dark:text-slate-400 cursor-pointer select-none"
                  onClick={() => setRememberMe((v) => !v)}
                >
                  Remember me for 30 days
                </span>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isLoading}
                className={cn(
                  "w-full py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200",
                  "bg-gradient-to-r from-[#6C4CF1] to-[#8A6EFF]",
                  "hover:from-[#5a3dd8] hover:to-[#7a5ef0] hover:shadow-lg hover:shadow-[#6C4CF1]/30",
                  "active:scale-[0.99]",
                  "disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100",
                  "flex items-center justify-center gap-2"
                )}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Signing in…
                  </>
                ) : (
                  "Sign In"
                )}
              </button>
            </form>

            {/* Hint for demo */}
            <div className="mt-6 p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-slate-200 dark:border-slate-700">
              <p className="text-xs text-slate-500 dark:text-slate-400 text-center">
                Demo credentials{" "}
                Username:{" "}
                <span className="font-mono font-semibold text-[#6C4CF1]">gred.prime</span>
                {"  "}Password:{" "}
                <span className="font-mono font-semibold text-[#6C4CF1]">password123</span>
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 dark:text-slate-600 mt-6">
          © 2025 GRED | PRIME · Beyond Vision AI · All rights reserved
        </p>
      </div>
    </div>
  );
}
