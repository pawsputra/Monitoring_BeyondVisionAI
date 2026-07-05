"use client";

import { Cpu, Hash, Layers, Activity, RefreshCw, Clock } from "lucide-react";
import { cn, timeAgo, formatUptime, formatDateTime } from "@/utils";
import type { DeviceStatus } from "@/types";

interface Props {
  device: DeviceStatus;
}

const rows = [
  { icon: Cpu, label: "Device Name", key: "deviceName" as const },
  { icon: Hash, label: "Device ID", key: "deviceId" as const },
  { icon: Layers, label: "Firmware", key: "firmwareVersion" as const },
];

export default function DeviceInfoCard({ device }: Props) {
  const isOnline = device.connectionStatus === "online";

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
            <Cpu className="w-5 h-5 text-[#6C4CF1]" />
          </div>
          <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Device Information</h3>
        </div>
        <span className={cn(
          "flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full",
          isOnline
            ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400"
            : "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400"
        )}>
          <span className={cn("w-1.5 h-1.5 rounded-full", isOnline ? "bg-green-500 pulse-dot" : "bg-red-500")} />
          {isOnline ? "Online" : "Offline"}
        </span>
      </div>

      <div className="space-y-3">
        {rows.map(({ icon: Icon, label, key }) => (
          <div key={key} className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800 last:border-0">
            <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
              <Icon className="w-3.5 h-3.5" />
              {label}
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-white font-mono">
              {device[key]}
            </span>
          </div>
        ))}

        <div className="flex items-center justify-between py-2.5 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <Activity className="w-3.5 h-3.5" />
            Uptime
          </div>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            {formatUptime(device.uptime)}
          </span>
        </div>

        <div className="flex items-center justify-between py-2.5">
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <RefreshCw className="w-3.5 h-3.5" />
            Last Sync
          </div>
          <span className="text-sm font-semibold text-slate-900 dark:text-white">
            {timeAgo(device.lastSync)}
          </span>
        </div>
      </div>
    </div>
  );
}
