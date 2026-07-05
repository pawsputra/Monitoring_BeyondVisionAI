"use client";

import { BatteryCharging, Battery, Zap, Clock } from "lucide-react";
import { cn, getBatteryColor, getBatteryBarColor, getBatteryHealthLabel, timeAgo } from "@/utils";
import type { BatteryData } from "@/types";

interface Props {
  battery: BatteryData;
}

export default function BatteryCard({ battery }: Props) {
  const barColor = getBatteryBarColor(battery.percentage);
  const textColor = getBatteryColor(battery.percentage);

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            {battery.isCharging
              ? <BatteryCharging className="w-5 h-5 text-[#6C4CF1]" />
              : <Battery className={cn("w-5 h-5", textColor)} />
            }
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Device Battery</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {battery.isCharging ? "Currently charging" : "On battery power"}
            </p>
          </div>
        </div>
        <div className="text-right">
          <span className={cn("text-3xl font-black tabular-nums", textColor)}>
            {battery.percentage}
          </span>
          <span className={cn("text-lg font-bold", textColor)}>%</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden mb-4">
        <div
          className={cn("h-full rounded-full transition-all duration-700", barColor)}
          style={{ width: `${battery.percentage}%` }}
        >
          {battery.isCharging && (
            <div className="h-full w-full bg-gradient-to-r from-transparent to-white/20 animate-pulse" />
          )}
        </div>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Health</p>
          <p className={cn("text-sm font-semibold capitalize", textColor)}>
            {getBatteryHealthLabel(battery.health)}
          </p>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Voltage</p>
          <div className="flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-amber-500" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {battery.voltage.toFixed(2)}V
            </p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Status</p>
          <div className="flex items-center gap-1.5">
            <span className={cn("w-1.5 h-1.5 rounded-full", battery.isCharging ? "bg-[#6C4CF1]" : "bg-slate-400")} />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {battery.isCharging ? "Charging" : "Discharging"}
            </p>
          </div>
        </div>

        <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1">Updated</p>
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-slate-400" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              {timeAgo(battery.lastUpdated)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
