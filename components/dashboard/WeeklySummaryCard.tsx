"use client";

import { BarChart3, AlertTriangle, PersonStanding, Battery, Cpu } from "lucide-react";
import { cn } from "@/utils";
import type { WeeklySummary } from "@/types";

interface Props {
  summary: WeeklySummary;
}

export default function WeeklySummaryCard({ summary }: Props) {
  const stats = [
    {
      icon: AlertTriangle,
      label: "Dangerous Alerts",
      value: summary.totalDangerousAlerts,
      suffix: "this week",
      color: "text-red-500",
      bg: "bg-red-100 dark:bg-red-950/40",
      barColor: "bg-red-500",
      barWidth: Math.min((summary.totalDangerousAlerts / 30) * 100, 100),
    },
    {
      icon: PersonStanding,
      label: "Fall Detections",
      value: summary.totalFallDetections,
      suffix: "this week",
      color: "text-orange-500",
      bg: "bg-orange-100 dark:bg-orange-950/40",
      barColor: "bg-orange-500",
      barWidth: Math.min((summary.totalFallDetections / 15) * 100, 100),
    },
    {
      icon: Battery,
      label: "Avg Battery Level",
      value: `${summary.averageBatteryLevel}%`,
      suffix: "weekly average",
      color: "text-blue-500",
      bg: "bg-blue-100 dark:bg-blue-950/40",
      barColor: "bg-blue-500",
      barWidth: summary.averageBatteryLevel,
    },
    {
      icon: Cpu,
      label: "Device Uptime",
      value: `${summary.deviceUptimePercentage}%`,
      suffix: "availability",
      color: "text-green-500",
      bg: "bg-green-100 dark:bg-green-950/40",
      barColor: "bg-green-500",
      barWidth: summary.deviceUptimePercentage,
    },
  ];

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
          <BarChart3 className="w-5 h-5 text-[#6C4CF1]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Weekly Summary</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">Last 7 days overview</p>
        </div>
      </div>

      <div className="space-y-4">
        {stats.map(({ icon: Icon, label, value, suffix, color, bg, barColor, barWidth }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-1.5">
              <div className="flex items-center gap-2">
                <div className={cn("w-6 h-6 rounded-lg flex items-center justify-center", bg)}>
                  <Icon className={cn("w-3.5 h-3.5", color)} />
                </div>
                <span className="text-sm text-slate-600 dark:text-slate-400">{label}</span>
              </div>
              <div className="text-right">
                <span className={cn("text-sm font-bold", color)}>{value}</span>
                <span className="text-xs text-slate-400 dark:text-slate-600 ml-1">{suffix}</span>
              </div>
            </div>
            <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-700", barColor)}
                style={{ width: `${barWidth}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
