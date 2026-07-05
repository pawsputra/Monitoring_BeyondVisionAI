"use client";

import { Shield, ShieldAlert, ShieldX, Radio } from "lucide-react";
import { cn, getSafetyColors, timeAgo } from "@/utils";
import type { EmergencyStatus } from "@/types";

interface Props {
  status: EmergencyStatus;
}

const CONFIG = {
  safe: {
    icon: Shield,
    title: "SAFE",
    pulseColor: "bg-green-400",
    ringColor: "ring-green-400/30",
    gradient: "from-green-50 to-emerald-50 dark:from-green-950/30 dark:to-emerald-950/20",
  },
  warning: {
    icon: ShieldAlert,
    title: "WARNING",
    pulseColor: "bg-amber-400",
    ringColor: "ring-amber-400/30",
    gradient: "from-amber-50 to-yellow-50 dark:from-amber-950/30 dark:to-yellow-950/20",
  },
  danger: {
    icon: ShieldX,
    title: "DANGER",
    pulseColor: "bg-red-400",
    ringColor: "ring-red-400/30",
    gradient: "from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/20",
  },
};

export default function EmergencyStatusCard({ status }: Props) {
  const colors = getSafetyColors(status.level);
  const config = CONFIG[status.level];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "rounded-2xl border p-5 bg-gradient-to-r fade-in",
        colors.border,
        config.gradient
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          {/* Icon with pulse ring */}
          <div className={cn("relative w-14 h-14 rounded-2xl flex items-center justify-center ring-4", colors.bg, config.ringColor)}>
            <Icon className={cn("w-7 h-7", colors.icon)} />
            {status.level !== "safe" && (
              <span className={cn("absolute -top-1 -right-1 w-3 h-3 rounded-full border-2 border-white dark:border-slate-900", config.pulseColor, "animate-ping")} />
            )}
          </div>

          <div>
            <div className="flex items-center gap-2 mb-0.5">
              <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
                Emergency Status
              </p>
              {/* Live indicator */}
              <span className="flex items-center gap-1 px-2 py-0.5 bg-white/60 dark:bg-slate-800/60 rounded-full">
                <span className={cn("w-1.5 h-1.5 rounded-full pulse-dot", config.pulseColor)} />
                <span className="text-[10px] font-medium text-slate-600 dark:text-slate-400">LIVE</span>
              </span>
            </div>
            <h2 className={cn("text-3xl font-black tracking-tight", colors.text)}>
              {config.title}
            </h2>
            <p className={cn("text-sm font-medium mt-0.5", colors.text, "opacity-80")}>
              {status.message}
            </p>
          </div>
        </div>

        {/* Right side: trigger time */}
        {status.triggeredAt && (
          <div className="hidden sm:block text-right">
            <p className="text-xs text-slate-500 dark:text-slate-400">Last triggered</p>
            <p className={cn("text-sm font-semibold", colors.text)}>
              {timeAgo(status.triggeredAt)}
            </p>
          </div>
        )}

        {status.level === "safe" && (
          <div className="hidden sm:flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/40 rounded-xl">
            <Radio className="w-4 h-4 text-green-500" />
            <span className="text-sm font-medium text-green-700 dark:text-green-400">Monitoring Active</span>
          </div>
        )}
      </div>

      {status.detectionDistance !== undefined && (
        <div className={cn("mt-3 px-4 py-2 rounded-xl text-sm font-medium", colors.badge)}>
          ⚠ Object detected at {status.detectionDistance}m (threshold: 1.5m)
        </div>
      )}
    </div>
  );
}
