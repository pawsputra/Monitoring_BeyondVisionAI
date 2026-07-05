"use client";

import { useState } from "react";
import { useDashboard } from "@/hooks";
import DashboardLayout from "@/components/layout/DashboardLayout";
import EmergencyStatusCard from "@/components/dashboard/EmergencyStatusCard";
import BatteryCard from "@/components/dashboard/BatteryCard";
import AlertsSummaryCard from "@/components/dashboard/AlertsSummaryCard";
import FallDetectionCard from "@/components/dashboard/FallDetectionCard";
import MovementCard from "@/components/dashboard/MovementCard";
import PowerStatusCard from "@/components/dashboard/PowerStatusCard";
import LocationCard from "@/components/dashboard/LocationCard";
import DeviceInfoCard from "@/components/dashboard/DeviceInfoCard";
import RecentEventsCard from "@/components/dashboard/RecentEventsCard";
import WeeklySummaryCard from "@/components/dashboard/WeeklySummaryCard";
import { Loader2, RefreshCw, AlertTriangle, CheckCircle2 } from "lucide-react";

export default function DashboardPage() {
  const { data, isLoading, error, refetch } = useDashboard(30_000);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshed, setRefreshed] = useState(false);

  async function handleRefresh() {
    if (isRefreshing) return;
    setIsRefreshing(true);
    setRefreshed(false);
    await refetch();
    await new Promise((r) => setTimeout(r, 600));
    setIsRefreshing(false);
    setRefreshed(true);
    setTimeout(() => setRefreshed(false), 2000);
  }

  if (isLoading && !data) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#6C4CF1] to-[#8A6EFF] flex items-center justify-center shadow-lg shadow-[#6C4CF1]/30">
            <Loader2 className="w-7 h-7 text-white animate-spin" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Loading Dashboard</p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">Fetching device data…</p>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (error && !data) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
          <div className="w-14 h-14 rounded-2xl bg-red-100 dark:bg-red-950/40 flex items-center justify-center">
            <AlertTriangle className="w-7 h-7 text-red-500" />
          </div>
          <div className="text-center">
            <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">Failed to Load Data</p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">{error}</p>
          </div>
          <button
            onClick={refetch}
            className="flex items-center gap-2 px-4 py-2 bg-[#6C4CF1] text-white text-sm font-medium rounded-xl hover:bg-[#5a3dd8] transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            Retry
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-xl font-bold text-slate-900 dark:text-white">Dashboard</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
            Real-time monitoring for Beyond Vision AI
          </p>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className="flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-600 dark:text-slate-400 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
        >
          {isRefreshing ? (
            <>
              <Loader2 className="w-3.5 h-3.5 animate-spin text-[#6C4CF1]" />
              <span className="text-[#6C4CF1]">Refreshing…</span>
            </>
          ) : refreshed ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-green-500" />
              <span className="text-green-600 dark:text-green-400">Updated!</span>
            </>
          ) : (
            <>
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh
            </>
          )}
        </button>
      </div>

      {/* Emergency Status — full width */}
      {data && <EmergencyStatusCard status={data.emergencyStatus} />}

      {/* Stats row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mt-4">
        {data && <AlertsSummaryCard summary={data.dangerousAlertSummary} />}
        {data && <FallDetectionCard summary={data.fallDetectionSummary} />}
        {data && <MovementCard movement={data.movement} />}
        {data && <PowerStatusCard device={data.deviceStatus} />}
      </div>

      {/* Battery */}
      {data && (
        <div className="mt-4">
          <BatteryCard battery={data.battery} />
        </div>
      )}

      {/* Location + Device Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {data && <LocationCard location={data.location} />}
        {data && <DeviceInfoCard device={data.deviceStatus} />}
      </div>

      {/* Recent Events + Weekly Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {data && <RecentEventsCard events={data.recentEvents} />}
        {data && <WeeklySummaryCard summary={data.weeklySummary} />}
      </div>
    </DashboardLayout>
  );
}
