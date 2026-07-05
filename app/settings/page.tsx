"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useTheme, useUserContext } from "@/context/AppContext";
import { authService } from "@/services/api";
import { cn } from "@/utils";
import {
  Sun, Moon, User, Lock, LogOut, Check,
  Eye, EyeOff, AlertCircle, CheckCircle, Loader2, Palette, Shield,
} from "lucide-react";

function SectionCard({ title, icon: Icon, children }: {
  title: string; icon: React.ElementType; children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden fade-in">
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100 dark:border-slate-800">
        <div className="w-8 h-8 rounded-xl bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
          <Icon className="w-4 h-4 text-[#6C4CF1]" />
        </div>
        <h2 className="text-sm font-semibold text-slate-900 dark:text-white">{title}</h2>
      </div>
      <div className="p-6">{children}</div>
    </div>
  );
}

function FormField({
  label, id, type = "text", value, onChange, placeholder, error, rightElement,
}: {
  label: string; id: string; type?: string; value: string;
  onChange: (v: string) => void; placeholder?: string;
  error?: string; rightElement?: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
        {label}
      </label>
      <div className="relative">
        <input
          id={id} type={type} value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={cn(
            "w-full px-4 py-2.5 rounded-xl text-sm outline-none transition-all",
            "bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white",
            "border placeholder:text-slate-400 dark:placeholder:text-slate-500",
            rightElement ? "pr-11" : "",
            error
              ? "border-red-300 dark:border-red-700 focus:border-red-400 focus:ring-2 focus:ring-red-400/20"
              : "border-slate-200 dark:border-slate-700 focus:border-[#6C4CF1] focus:ring-2 focus:ring-[#6C4CF1]/20"
          )}
        />
        {rightElement && <div className="absolute inset-y-0 right-3 flex items-center">{rightElement}</div>}
      </div>
      {error && (
        <p className="mt-1.5 text-xs text-red-600 dark:text-red-400 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" />{error}
        </p>
      )}
    </div>
  );
}

export default function SettingsPage() {
  const router = useRouter();
  const { theme, setDark, setLight } = useTheme();
  const { user, setUser } = useUserContext();

  // Profile
  const [username, setUsername] = useState(user?.username ?? "");
  const [displayName, setDisplayName] = useState(user?.displayName ?? "");
  const [profileErrors, setProfileErrors] = useState<Record<string, string>>({});
  const [profileSuccess, setProfileSuccess] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);

  // Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [passwordErrors, setPasswordErrors] = useState<Record<string, string>>({});
  const [passwordSuccess, setPasswordSuccess] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [passwordLoading, setPasswordLoading] = useState(false);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    const errors: Record<string, string> = {};
    if (!username.trim()) errors.username = "Username is required";
    else if (username.trim().length < 3) errors.username = "Minimum 3 characters";
    if (!displayName.trim()) errors.displayName = "Display name is required";
    setProfileErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setProfileLoading(true);
    const res = await authService.updateProfile({
      username: username.trim(),
      displayName: displayName.trim(),
    });
    setProfileLoading(false);

    if (res.success && res.data) {
      // Update shared UserContext → Header re-renders immediately
      setUser(res.data);
      setProfileSuccess(true);
      setTimeout(() => setProfileSuccess(false), 3000);
    }
  }

  async function handleSavePassword(e: React.FormEvent) {
    e.preventDefault();
    setPasswordError("");
    const errors: Record<string, string> = {};
    if (!currentPassword) errors.currentPassword = "Current password is required";
    if (!newPassword) errors.newPassword = "New password is required";
    else if (newPassword.length < 8) errors.newPassword = "Minimum 8 characters";
    if (newPassword && confirmPassword && newPassword !== confirmPassword) {
      errors.confirmPassword = "Passwords do not match";
    }
    setPasswordErrors(errors);
    if (Object.keys(errors).length > 0) return;

    setPasswordLoading(true);
    const res = await authService.changePassword(currentPassword, newPassword);
    setPasswordLoading(false);

    if (res.success) {
      setPasswordSuccess(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSuccess(false), 3000);
    } else {
      setPasswordError(res.error ?? "Failed to change password");
    }
  }

  async function handleLogout() {
    await authService.logout();
    setUser(null);
    router.push("/login");
  }

  return (
    <DashboardLayout>
      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">Settings</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          Manage your preferences and account
        </p>
      </div>

      <div className="max-w-2xl space-y-4">
        {/* Appearance */}
        <SectionCard title="Appearance" icon={Palette}>
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
            Pilih tampilan yang kamu inginkan
          </p>
          <div className="flex items-center gap-3">
            {/* Light Mode Button */}
            <button
              onClick={setLight}
              style={{
                borderColor: theme === "light" ? "#6C4CF1" : undefined,
                backgroundColor: theme === "light" ? "#ede9fe" : undefined,
                color: theme === "light" ? "#6C4CF1" : undefined,
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 text-sm font-medium select-none",
                theme !== "light" && "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
              )}
            >
              <Sun className="w-4 h-4 shrink-0" />
              <span>Light</span>
              {theme === "light" && <Check className="w-3.5 h-3.5 shrink-0" />}
            </button>

            {/* Dark Mode Button */}
            <button
              onClick={setDark}
              style={{
                borderColor: theme === "dark" ? "#6C4CF1" : undefined,
                backgroundColor: theme === "dark" ? "#2d1f6e" : undefined,
                color: theme === "dark" ? "#a78bfa" : undefined,
              }}
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 text-sm font-medium select-none",
                theme !== "dark" && "border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
              )}
            >
              <Moon className="w-4 h-4 shrink-0" />
              <span>Dark</span>
              {theme === "dark" && <Check className="w-3.5 h-3.5 shrink-0" />}
            </button>
          </div>

          {/* Preview info */}
          <p className="text-xs text-slate-400 dark:text-slate-500 mt-3 text-center">
            Mode aktif:{" "}
            <span className="font-semibold text-[#6C4CF1]">
              {theme === "light" ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </span>
          </p>
        </SectionCard>

        {/* Profile Settings */}
        <SectionCard title="Profile Settings" icon={User}>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <FormField
              label="Username" id="username"
              value={username} onChange={setUsername}
              placeholder="Enter username" error={profileErrors.username}
            />
            <FormField
              label="Display Name" id="displayName"
              value={displayName} onChange={setDisplayName}
              placeholder="Enter display name" error={profileErrors.displayName}
            />
            {profileSuccess && (
              <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl text-sm text-green-700 dark:text-green-400">
                <CheckCircle className="w-4 h-4" />
                Profile updated. Header name updated instantly.
              </div>
            )}
            <button
              type="submit" disabled={profileLoading}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#6C4CF1] text-white text-sm font-semibold rounded-xl hover:bg-[#5a3dd8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {profileLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Save Changes
            </button>
          </form>
        </SectionCard>

        {/* Change Password */}
        <SectionCard title="Change Password" icon={Lock}>
          <form onSubmit={handleSavePassword} className="space-y-4">
            <FormField
              label="Current Password" id="currentPassword"
              type={showCurrent ? "text" : "password"}
              value={currentPassword} onChange={setCurrentPassword}
              placeholder="Enter current password"
              error={passwordErrors.currentPassword}
              rightElement={
                <button type="button" onClick={() => setShowCurrent((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                  {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />
            <FormField
              label="New Password" id="newPassword"
              type={showNew ? "text" : "password"}
              value={newPassword} onChange={setNewPassword}
              placeholder="Min. 8 characters"
              error={passwordErrors.newPassword}
              rightElement={
                <button type="button" onClick={() => setShowNew((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />
            <FormField
              label="Confirm New Password" id="confirmPassword"
              type={showConfirm ? "text" : "password"}
              value={confirmPassword} onChange={setConfirmPassword}
              placeholder="Repeat new password"
              error={passwordErrors.confirmPassword}
              rightElement={
                <button type="button" onClick={() => setShowConfirm((v) => !v)}
                  className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                  {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
            />
            {passwordError && (
              <div className="flex items-center gap-2 p-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-xl text-sm text-red-700 dark:text-red-400">
                <AlertCircle className="w-4 h-4" />{passwordError}
              </div>
            )}
            {passwordSuccess && (
              <div className="flex items-center gap-2 p-3 bg-green-50 dark:bg-green-950/30 border border-green-200 dark:border-green-800 rounded-xl text-sm text-green-700 dark:text-green-400">
                <CheckCircle className="w-4 h-4" />
                Password changed successfully
              </div>
            )}
            <button
              type="submit" disabled={passwordLoading}
              className="flex items-center gap-2 px-5 py-2.5 bg-[#6C4CF1] text-white text-sm font-semibold rounded-xl hover:bg-[#5a3dd8] disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {passwordLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              Update Password
            </button>
          </form>
        </SectionCard>

        {/* Account */}
        <SectionCard title="Account" icon={Shield}>
          <div className="flex items-center justify-between py-2">
            <div>
              <p className="text-sm font-medium text-slate-900 dark:text-white">Sign Out</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Sign out of your Beyond Vision AI account
              </p>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm font-semibold rounded-xl hover:bg-red-100 dark:hover:bg-red-900/30 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </SectionCard>
      </div>
    </DashboardLayout>
  );
}
