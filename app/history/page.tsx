"use client";

import { useState, useMemo } from "react";
import DashboardLayout from "@/components/layout/DashboardLayout";
import { useHistory } from "@/hooks";
import { historyService } from "@/services/api";
import { cn, formatDate } from "@/utils";
import type { HistoryRecord, HistoryEvent } from "@/types";
import {
  Search,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  FileSpreadsheet,
  FileText,
  Loader2,
  History,
  ArrowLeft,
  ArrowRight,
  X,
  AlertTriangle,
  ShieldAlert,
  Clock,
  CalendarDays,
} from "lucide-react";

type SortKey = keyof Omit<HistoryRecord, "id" | "alertEvents" | "fallEvents">;
type SortDir = "asc" | "desc" | null;

const PAGE_SIZE = 5;

const STATUS_STYLES: Record<HistoryRecord["deviceStatus"], string> = {
  online: "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400",
  offline: "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400",
  partial: "bg-amber-100 text-amber-700 dark:bg-amber-950/40 dark:text-amber-400",
};

function SortIcon({ col, sortKey, sortDir }: { col: SortKey; sortKey: SortKey | null; sortDir: SortDir }) {
  if (sortKey !== col) return <ChevronsUpDown className="w-3.5 h-3.5 text-slate-400" />;
  return sortDir === "asc"
    ? <ChevronUp className="w-3.5 h-3.5 text-[#6C4CF1]" />
    : <ChevronDown className="w-3.5 h-3.5 text-[#6C4CF1]" />;
}

// ─── Format jam dari ISO string ───────────────────────────────
function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString("id-ID", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  });
}

function formatDateFull(iso: string) {
  return new Date(iso).toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

// ─── Modal Detail ─────────────────────────────────────────────
interface ModalProps {
  record: HistoryRecord;
  type: "alert" | "fall";
  onClose: () => void;
}

function EventDetailModal({ record, type, onClose }: ModalProps) {
  const events: HistoryEvent[] = type === "alert" ? record.alertEvents : record.fallEvents;
  const isAlert = type === "alert";

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      {/* Blur overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />

      {/* Panel */}
      <div
        className="relative w-full max-w-md rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className={cn(
          "flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-slate-800",
          isAlert ? "bg-red-50 dark:bg-red-950/20" : "bg-orange-50 dark:bg-orange-950/20"
        )}>
          <div className="flex items-center gap-3">
            <div className={cn(
              "w-9 h-9 rounded-xl flex items-center justify-center",
              isAlert ? "bg-red-100 dark:bg-red-900/40" : "bg-orange-100 dark:bg-orange-900/40"
            )}>
              {isAlert
                ? <ShieldAlert className="w-5 h-5 text-red-600 dark:text-red-400" />
                : <AlertTriangle className="w-5 h-5 text-orange-600 dark:text-orange-400" />
              }
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                {isAlert ? "Dangerous Alerts" : "Fall Detections"}
              </h3>
              <div className="flex items-center gap-1.5 mt-0.5">
                <CalendarDays className="w-3 h-3 text-slate-400" />
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {formatDateFull(record.date + "T00:00:00")}
                </p>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Summary badge */}
        <div className="px-5 pt-4 pb-2">
          <span className={cn(
            "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold",
            isAlert
              ? "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400"
              : "bg-orange-100 text-orange-700 dark:bg-orange-950/40 dark:text-orange-400"
          )}>
            <Clock className="w-3 h-3" />
            {events.length} kejadian tercatat hari ini
          </span>
        </div>

        {/* Event list */}
        <div className="px-5 pb-5 max-h-72 overflow-y-auto space-y-2 mt-2">
          {events.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-sm text-slate-400 dark:text-slate-500">Tidak ada kejadian</p>
            </div>
          ) : (
            events.map((ev, idx) => (
              <div
                key={ev.id}
                className={cn(
                  "flex items-start gap-3 p-3 rounded-xl border",
                  isAlert
                    ? "bg-red-50 dark:bg-red-950/10 border-red-100 dark:border-red-900/30"
                    : "bg-orange-50 dark:bg-orange-950/10 border-orange-100 dark:border-orange-900/30"
                )}
              >
                {/* Nomor urut */}
                <span className={cn(
                  "flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold",
                  isAlert
                    ? "bg-red-200 dark:bg-red-800/50 text-red-700 dark:text-red-300"
                    : "bg-orange-200 dark:bg-orange-800/50 text-orange-700 dark:text-orange-300"
                )}>
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-slate-900 dark:text-white">
                    {ev.detail}
                  </p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-mono">
                      {formatTime(ev.time)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────
export default function HistoryPage() {
  const { records, isLoading, error } = useHistory();

  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<SortKey | null>("date");
  const [sortDir, setSortDir] = useState<SortDir>("desc");
  const [page, setPage] = useState(1);

  // Modal state
  const [modal, setModal] = useState<{ record: HistoryRecord; type: "alert" | "fall" } | null>(null);

  // Filter
  const filtered = useMemo(() => {
    if (!search.trim()) return records;
    const q = search.toLowerCase();
    return records.filter(
      (r) =>
        r.date.includes(q) ||
        r.deviceStatus.toLowerCase().includes(q) ||
        String(r.dangerousAlerts).includes(q) ||
        String(r.fallDetections).includes(q)
    );
  }, [records, search]);

  // Sort
  const sorted = useMemo(() => {
    if (!sortKey || !sortDir) return filtered;
    return [...filtered].sort((a, b) => {
      const av = a[sortKey];
      const bv = b[sortKey];
      const dir = sortDir === "asc" ? 1 : -1;
      if (typeof av === "string" && typeof bv === "string") return av.localeCompare(bv) * dir;
      return ((av as number) - (bv as number)) * dir;
    });
  }, [filtered, sortKey, sortDir]);

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / PAGE_SIZE));
  const paged = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSort(key: SortKey) {
    if (sortKey === key) {
      setSortDir((d) => (d === "asc" ? "desc" : d === "desc" ? null : "asc"));
      if (sortDir === null) setSortKey(null);
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
    setPage(1);
  }

  function handleSearch(val: string) {
    setSearch(val);
    setPage(1);
  }

  const COLUMNS: { key: SortKey; label: string; align?: "right" }[] = [
    { key: "date", label: "Date" },
    { key: "dangerousAlerts", label: "Dangerous Alerts", align: "right" },
    { key: "fallDetections", label: "Fall Detections", align: "right" },
    { key: "averageBattery", label: "Avg Battery", align: "right" },
    { key: "movementSpeedAverage", label: "Avg Speed", align: "right" },
    { key: "deviceStatus", label: "Device Status" },
  ];

  return (
    <DashboardLayout>
      {/* Modal */}
      {modal && (
        <EventDetailModal
          record={modal.record}
          type={modal.type}
          onClose={() => setModal(null)}
        />
      )}

      <div className="mb-6">
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">History</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-0.5">
          7-day activity log for Beyond Vision AI
        </p>
      </div>

      <div className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden fade-in">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 p-5 border-b border-slate-200 dark:border-slate-800">
          {/* Search */}
          <div className="relative w-full sm:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by date, status…"
              value={search}
              onChange={(e) => handleSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2.5 text-sm bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl outline-none focus:border-[#6C4CF1] focus:ring-2 focus:ring-[#6C4CF1]/20 text-slate-900 dark:text-white placeholder:text-slate-400"
            />
          </div>

          {/* Export buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => historyService.exportCSV(sorted)}
              className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-green-600" />
              Export CSV
            </button>
            <button
              onClick={() => historyService.exportPDF(sorted)}
              className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-medium text-slate-600 dark:text-slate-400 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <FileText className="w-3.5 h-3.5 text-red-600" />
              Export PDF
            </button>
          </div>
        </div>

        {/* Loading */}
        {isLoading && (
          <div className="flex items-center justify-center py-16 gap-3">
            <Loader2 className="w-5 h-5 animate-spin text-[#6C4CF1]" />
            <p className="text-sm text-slate-500 dark:text-slate-400">Loading history…</p>
          </div>
        )}

        {/* Error */}
        {error && !isLoading && (
          <div className="flex items-center justify-center py-16">
            <p className="text-sm text-red-500">{error}</p>
          </div>
        )}

        {/* Table */}
        {!isLoading && !error && (
          <>
            {/* Hint */}
            <div className="px-5 pt-3 pb-1">
              <p className="text-[11px] text-slate-400 dark:text-slate-500">
                💡 Klik angka pada kolom <span className="font-semibold">Dangerous Alerts</span> atau <span className="font-semibold">Fall Detections</span> untuk melihat detail waktu kejadian.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 dark:bg-slate-800/50">
                    {COLUMNS.map(({ key, label, align }) => (
                      <th
                        key={key}
                        onClick={() => handleSort(key)}
                        className={cn(
                          "px-5 py-3 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer select-none whitespace-nowrap",
                          align === "right" ? "text-right" : "text-left",
                          "hover:text-slate-900 dark:hover:text-slate-200 transition-colors"
                        )}
                      >
                        <span className="inline-flex items-center gap-1">
                          {label}
                          <SortIcon col={key} sortKey={sortKey} sortDir={sortDir} />
                        </span>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {paged.map((record) => (
                    <tr
                      key={record.id}
                      className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors"
                    >
                      {/* Date */}
                      <td className="px-5 py-3.5 font-medium text-slate-900 dark:text-white whitespace-nowrap">
                        {formatDate(record.date)}
                      </td>

                      {/* Dangerous Alerts — klikable */}
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => record.dangerousAlerts > 0 && setModal({ record, type: "alert" })}
                          disabled={record.dangerousAlerts === 0}
                          title={record.dangerousAlerts > 0 ? "Lihat detail waktu kejadian" : "Tidak ada kejadian"}
                          className={cn(
                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all",
                            record.dangerousAlerts > 0
                              ? record.dangerousAlerts > 5
                                ? "bg-red-100 dark:bg-red-950/40 text-red-700 dark:text-red-400 hover:bg-red-200 dark:hover:bg-red-900/60 cursor-pointer"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-100 dark:hover:bg-red-950/30 hover:text-red-700 dark:hover:text-red-400 cursor-pointer"
                              : "text-slate-400 dark:text-slate-600 cursor-default"
                          )}
                        >
                          <ShieldAlert className="w-3 h-3" />
                          {record.dangerousAlerts}
                        </button>
                      </td>

                      {/* Fall Detections — klikable */}
                      <td className="px-5 py-3.5 text-right">
                        <button
                          onClick={() => record.fallDetections > 0 && setModal({ record, type: "fall" })}
                          disabled={record.fallDetections === 0}
                          title={record.fallDetections > 0 ? "Lihat detail waktu kejadian" : "Tidak ada kejadian"}
                          className={cn(
                            "inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold transition-all",
                            record.fallDetections > 0
                              ? record.fallDetections > 2
                                ? "bg-orange-100 dark:bg-orange-950/40 text-orange-700 dark:text-orange-400 hover:bg-orange-200 dark:hover:bg-orange-900/60 cursor-pointer"
                                : "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-orange-100 dark:hover:bg-orange-950/30 hover:text-orange-700 dark:hover:text-orange-400 cursor-pointer"
                              : "text-slate-400 dark:text-slate-600 cursor-default"
                          )}
                        >
                          <AlertTriangle className="w-3 h-3" />
                          {record.fallDetections}
                        </button>
                      </td>

                      {/* Avg Battery */}
                      <td className="px-5 py-3.5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <div className="w-16 h-1.5 bg-slate-100 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className={cn(
                                "h-full rounded-full",
                                record.averageBattery > 50 ? "bg-green-500" : record.averageBattery > 20 ? "bg-amber-500" : "bg-red-500"
                              )}
                              style={{ width: `${record.averageBattery}%` }}
                            />
                          </div>
                          <span className="text-slate-700 dark:text-slate-300 font-medium w-10 text-right">
                            {record.averageBattery}%
                          </span>
                        </div>
                      </td>

                      {/* Avg Speed */}
                      <td className="px-5 py-3.5 text-right text-slate-700 dark:text-slate-300 font-medium">
                        {record.movementSpeedAverage.toFixed(1)} km/h
                      </td>

                      {/* Device Status */}
                      <td className="px-5 py-3.5">
                        <span className={cn("px-2.5 py-1 text-xs font-semibold rounded-full capitalize", STATUS_STYLES[record.deviceStatus])}>
                          {record.deviceStatus}
                        </span>
                      </td>
                    </tr>
                  ))}

                  {paged.length === 0 && (
                    <tr>
                      <td colSpan={6} className="px-5 py-16 text-center">
                        <div className="flex flex-col items-center gap-2">
                          <History className="w-8 h-8 text-slate-300 dark:text-slate-700" />
                          <p className="text-sm text-slate-500 dark:text-slate-400">No records found</p>
                          {search && <p className="text-xs text-slate-400">Try a different search term</p>}
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* Pagination */}
        {!isLoading && sorted.length > 0 && (
          <div className="flex items-center justify-between px-5 py-3.5 border-t border-slate-200 dark:border-slate-800">
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Showing {Math.min((page - 1) * PAGE_SIZE + 1, sorted.length)}–{Math.min(page * PAGE_SIZE, sorted.length)} of {sorted.length} records
            </p>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={cn(
                    "w-8 h-8 rounded-lg text-xs font-medium transition-colors",
                    p === page
                      ? "bg-[#6C4CF1] text-white"
                      : "text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
                  )}
                >
                  {p}
                </button>
              ))}
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page === totalPages}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
