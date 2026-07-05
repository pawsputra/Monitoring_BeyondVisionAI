"use client";

import { Activity } from "lucide-react";
import { cn, formatTime, getEventStyle } from "@/utils";
import type { RecentEvent } from "@/types";

interface Props {
  events: RecentEvent[];
}

export default function RecentEventsCard({ events }: Props) {
  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
            <Activity className="w-5 h-5 text-slate-600 dark:text-slate-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white">Recent Events</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">Latest activity log</p>
          </div>
        </div>
        <span className="text-xs font-medium text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-full">
          {events.length} events
        </span>
      </div>

      {/* Scrollable list */}
      <div className="space-y-1 max-h-64 overflow-y-auto pr-1">
        {events.map((event) => {
          const style = getEventStyle(event.type);
          return (
            <div
              key={event.id}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
            >
              {/* Status dot */}
              <span className={cn("w-2 h-2 rounded-full flex-shrink-0", style.dotColor)} />

              {/* Time */}
              <span className="text-xs font-mono text-slate-500 dark:text-slate-400 flex-shrink-0 w-16">
                {formatTime(event.timestamp)}
              </span>

              {/* Label */}
              <span className={cn("text-sm font-medium flex-1", style.color)}>
                {event.label}
              </span>

              {/* Details */}
              {event.details && (
                <span className="text-xs text-slate-400 dark:text-slate-600 truncate max-w-24">
                  {event.details}
                </span>
              )}
            </div>
          );
        })}

        {events.length === 0 && (
          <div className="flex flex-col items-center justify-center py-8 text-center">
            <Activity className="w-8 h-8 text-slate-300 dark:text-slate-700 mb-2" />
            <p className="text-sm text-slate-500 dark:text-slate-400">No recent events</p>
          </div>
        )}
      </div>
    </div>
  );
}
