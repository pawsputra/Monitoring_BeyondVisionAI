"use client";

import { Power, Wifi, WifiOff, Clock } from "lucide-react";
import { cn, timeAgo } from "@/utils";
import type { DeviceStatus } from "@/types";

interface Props {
  device: DeviceStatus;
}

export default function PowerStatusCard({ device }: Props) {
  const isOn = device.powerStatus === "on";
  const isOnline = device.connectionStatus === "online";

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className={cn(
          "w-10 h-10 rounded-xl flex items-center justify-center",
          isOn ? "bg-green-100 dark:bg-green-950/40" : "bg-slate-100 dark:bg-slate-800"
        )}>
          <Power className={cn("w-5 h-5", isOn ? "text-green-500" : "text-slate-400")} />
        </div>
        <span className={cn(
          "text-sm font-bold px-2.5 py-1 rounded-lg",
          isOn
            ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400"
            : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400"
        )}>
          {isOn ? "ON" : "OFF"}
        </span>
      </div>

      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
        Power Status
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">Device power &amp; connection</p>

      <div className="space-y-2">
        {/* Connection status */}
        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            {isOnline ? <Wifi className="w-3.5 h-3.5 text-green-500" /> : <WifiOff className="w-3.5 h-3.5 text-red-400" />}
            Connection
          </div>
          <span className={cn(
            "text-xs font-semibold capitalize",
            isOnline ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"
          )}>
            {device.connectionStatus}
          </span>
        </div>

        {/* Last seen */}
        <div className="flex items-center justify-between bg-slate-50 dark:bg-slate-800 rounded-lg px-3 py-2">
          <div className="flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
            <Clock className="w-3.5 h-3.5" />
            Last Seen
          </div>
          <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
            {timeAgo(device.lastSeen)}
          </span>
        </div>
      </div>
    </div>
  );
}
