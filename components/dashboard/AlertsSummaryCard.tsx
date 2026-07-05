"use client";

import { AlertTriangle, Clock } from "lucide-react";
import { timeAgo } from "@/utils";
import type { DangerousAlertSummary } from "@/types";

interface Props {
  summary: DangerousAlertSummary;
}

export default function AlertsSummaryCard({ summary }: Props) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/40 flex items-center justify-center">
          <AlertTriangle className="w-5 h-5 text-red-500" />
        </div>
        <span className="text-4xl font-black text-red-500 tabular-nums">
          {summary.totalToday}
        </span>
      </div>
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
        Dangerous Alerts
      </h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 mb-3">
        Total detections today
      </p>
      {summary.lastDetectionTime && (
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-lg px-2.5 py-1.5">
          <Clock className="w-3 h-3" />
          Last detected {timeAgo(summary.lastDetectionTime)}
        </div>
      )}
      {!summary.lastDetectionTime && (
        <div className="flex items-center gap-1.5 text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-950/30 rounded-lg px-2.5 py-1.5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
          No detections today
        </div>
      )}
    </div>
  );
}
