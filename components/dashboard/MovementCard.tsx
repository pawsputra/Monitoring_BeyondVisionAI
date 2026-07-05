"use client";

import { Footprints } from "lucide-react";
import { cn, getMovementLabel, getMovementColor } from "@/utils";
import type { MovementData, MovementStatus } from "@/types";

interface Props {
  movement: MovementData;
}

const SPEED_STEPS: { status: MovementStatus; label: string; minKmh: number }[] = [
  { status: "stationary", label: "Stationary", minKmh: 0 },
  { status: "slow_movement", label: "Slow", minKmh: 0.5 },
  { status: "walking", label: "Walking", minKmh: 3 },
  { status: "fast_walking", label: "Fast Walk", minKmh: 6 },
  { status: "running", label: "Running", minKmh: 10 },
];

const STATUS_COLORS: Record<MovementStatus, string> = {
  stationary: "bg-slate-400",
  slow_movement: "bg-blue-500",
  walking: "bg-green-500",
  fast_walking: "bg-amber-500",
  running: "bg-red-500",
};

export default function MovementCard({ movement }: Props) {
  const activeIndex = SPEED_STEPS.findIndex((s) => s.status === movement.status);

  return (
    <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 fade-in">
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-950/40 flex items-center justify-center">
          <Footprints className="w-5 h-5 text-[#6C4CF1]" />
        </div>
        <div className="text-right">
          <span className="text-3xl font-black text-slate-900 dark:text-white tabular-nums">
            {movement.speedKmh.toFixed(1)}
          </span>
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 ml-1">km/h</span>
        </div>
      </div>
      <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-1">
        Movement Speed
      </h3>
      <p className={cn("text-xs font-semibold mb-3", getMovementColor(movement.status))}>
        {getMovementLabel(movement.status)}
      </p>

      {/* Step indicator */}
      <div className="flex gap-1">
        {SPEED_STEPS.map((step, i) => (
          <div key={step.status} className="flex-1">
            <div
              className={cn(
                "h-1.5 rounded-full transition-all",
                i <= activeIndex ? STATUS_COLORS[movement.status] : "bg-slate-200 dark:bg-slate-700"
              )}
            />
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-1">
        <span className="text-[9px] text-slate-400">Still</span>
        <span className="text-[9px] text-slate-400">Running</span>
      </div>
    </div>
  );
}
