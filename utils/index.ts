// ============================================================
// Beyond Vision AI — Utility Functions
// ============================================================

import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { MovementStatus, BatteryHealth, SafetyLevel, EventType } from "@/types";

/** Merge Tailwind classes safely */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format ISO timestamp to "HH:MM:SS" */
export function formatTime(iso: string): string {
  return new Date(iso).toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

/** Format ISO timestamp to "DD MMM YYYY" */
export function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

/** Format ISO timestamp to "DD MMM YYYY, HH:MM" */
export function formatDateTime(iso: string): string {
  return new Date(iso).toLocaleString("en-US", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

/** Relative time — e.g. "2 minutes ago" */
export function timeAgo(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const seconds = Math.floor(diff / 1000);

  if (seconds < 60) return `${seconds}s ago`;
  const minutes = Math.floor(seconds / 60);
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return `${days}d ago`;
}

/** Format uptime seconds to "Xd Yh Zm" */
export function formatUptime(seconds: number): string {
  const d = Math.floor(seconds / 86400);
  const h = Math.floor((seconds % 86400) / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const parts: string[] = [];
  if (d > 0) parts.push(`${d}d`);
  if (h > 0) parts.push(`${h}h`);
  if (m > 0) parts.push(`${m}m`);
  return parts.length > 0 ? parts.join(" ") : "< 1m";
}

/** Human-readable movement status label */
export function getMovementLabel(status: MovementStatus): string {
  const labels: Record<MovementStatus, string> = {
    stationary: "Stationary",
    slow_movement: "Slow Movement",
    walking: "Walking",
    fast_walking: "Fast Walking",
    running: "Running",
  };
  return labels[status];
}

/** Color class for movement status */
export function getMovementColor(status: MovementStatus): string {
  const colors: Record<MovementStatus, string> = {
    stationary: "text-slate-500",
    slow_movement: "text-blue-500",
    walking: "text-green-500",
    fast_walking: "text-amber-500",
    running: "text-red-500",
  };
  return colors[status];
}

/** Battery health label */
export function getBatteryHealthLabel(health: BatteryHealth): string {
  const labels: Record<BatteryHealth, string> = {
    good: "Good",
    fair: "Fair",
    poor: "Poor",
    critical: "Critical",
  };
  return labels[health];
}

/** Battery color based on percentage */
export function getBatteryColor(percentage: number): string {
  if (percentage > 50) return "text-green-500";
  if (percentage > 20) return "text-amber-500";
  return "text-red-500";
}

/** Battery bar color */
export function getBatteryBarColor(percentage: number): string {
  if (percentage > 50) return "bg-green-500";
  if (percentage > 20) return "bg-amber-500";
  return "bg-red-500";
}

/** Safety level colors */
export function getSafetyColors(level: SafetyLevel): {
  bg: string;
  text: string;
  border: string;
  badge: string;
  icon: string;
} {
  const map: Record<SafetyLevel, { bg: string; text: string; border: string; badge: string; icon: string }> = {
    safe: {
      bg: "bg-green-50 dark:bg-green-950/30",
      text: "text-green-700 dark:text-green-400",
      border: "border-green-200 dark:border-green-800",
      badge: "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300",
      icon: "text-green-500",
    },
    warning: {
      bg: "bg-amber-50 dark:bg-amber-950/30",
      text: "text-amber-700 dark:text-amber-400",
      border: "border-amber-200 dark:border-amber-800",
      badge: "bg-amber-100 text-amber-700 dark:bg-amber-900 dark:text-amber-300",
      icon: "text-amber-500",
    },
    danger: {
      bg: "bg-red-50 dark:bg-red-950/30",
      text: "text-red-700 dark:text-red-400",
      border: "border-red-200 dark:border-red-800",
      badge: "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300",
      icon: "text-red-500",
    },
  };
  return map[level];
}

/** Event type icon and color */
export function getEventStyle(type: EventType): { color: string; dotColor: string } {
  const map: Record<EventType, { color: string; dotColor: string }> = {
    dangerous_alert: { color: "text-red-600 dark:text-red-400", dotColor: "bg-red-500" },
    fall_detection: { color: "text-orange-600 dark:text-orange-400", dotColor: "bg-orange-500" },
    device_online: { color: "text-green-600 dark:text-green-400", dotColor: "bg-green-500" },
    device_offline: { color: "text-slate-600 dark:text-slate-400", dotColor: "bg-slate-500" },
    battery_low: { color: "text-amber-600 dark:text-amber-400", dotColor: "bg-amber-500" },
    charging_started: { color: "text-blue-600 dark:text-blue-400", dotColor: "bg-blue-500" },
    charging_stopped: { color: "text-slate-600 dark:text-slate-400", dotColor: "bg-slate-400" },
  };
  return map[type];
}

/** Truncate a string with ellipsis */
export function truncate(str: string, maxLen: number): string {
  return str.length > maxLen ? str.slice(0, maxLen) + "…" : str;
}

/** Format GPS coordinate to 6 decimal places */
export function formatCoordinate(val: number): string {
  return val.toFixed(6);
}
