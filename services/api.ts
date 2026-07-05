// ============================================================
// Beyond Vision AI — API Service Layer
// ============================================================

import type {
  ApiResponse,
  DashboardData,
  HistoryRecord,
  AuthCredentials,
  User,
  AppSettings,
} from "@/types";
import { MOCK_DASHBOARD_DATA, MOCK_HISTORY, MOCK_USER } from "./mockData";

const MOCK_DELAY_MS = 500;

// Storage keys
const STORAGE_USER_KEY = "bva_user";
const STORAGE_PASSWORD_KEY = "bva_password";

function delay(ms: number): Promise<void> {
  return new Promise((r) => setTimeout(r, ms));
}

function ok<T>(data: T, message = "OK"): ApiResponse<T> {
  return { success: true, data, message, timestamp: new Date().toISOString() };
}

function fail<T>(error: string): ApiResponse<T> {
  return { success: false, data: null, message: "Request failed", timestamp: new Date().toISOString(), error };
}

function getStorage(key: string): string | null {
  try { return localStorage.getItem(key); } catch { return null; }
}
function setStorage(key: string, val: string) {
  try { localStorage.setItem(key, val); } catch {}
}
function removeStorage(key: string) {
  try { localStorage.removeItem(key); } catch {}
}

// ─── Auth Service ─────────────────────────────────────────────────────────────

export const authService = {
  async login(credentials: AuthCredentials): Promise<ApiResponse<User>> {
    await delay(MOCK_DELAY_MS);

    // Get saved password (defaults to "password123" for demo)
    const savedPassword = getStorage(STORAGE_PASSWORD_KEY) ?? "password123";
    const savedUserRaw = getStorage(STORAGE_USER_KEY);
    const savedUser: User = savedUserRaw ? JSON.parse(savedUserRaw) : MOCK_USER;

    if (
      credentials.username === savedUser.username &&
      credentials.password === savedPassword
    ) {
      const userToStore = { ...savedUser };
      if (credentials.rememberMe) {
        setStorage(STORAGE_USER_KEY, JSON.stringify(userToStore));
      } else {
        sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(userToStore));
      }
      return ok(userToStore, "Login successful");
    }

    return fail("Invalid username or password. Please try again.");
  },

  async logout(): Promise<void> {
    await delay(200);
    removeStorage(STORAGE_USER_KEY);
    try { sessionStorage.removeItem(STORAGE_USER_KEY); } catch {}
  },

  getCurrentUser(): User | null {
    try {
      const stored =
        getStorage(STORAGE_USER_KEY) ??
        sessionStorage.getItem(STORAGE_USER_KEY);
      return stored ? (JSON.parse(stored) as User) : null;
    } catch {
      return null;
    }
  },

  /** Update username and/or display name. Persists immediately. */
  async updateProfile(
    settings: Partial<AppSettings["profile"]>
  ): Promise<ApiResponse<User>> {
    await delay(MOCK_DELAY_MS);

    const current = this.getCurrentUser();
    if (!current) return fail("Not authenticated");

    const updated: User = {
      ...current,
      username: settings.username?.trim() ?? current.username,
      displayName: settings.displayName?.trim() ?? current.displayName,
      updatedAt: new Date().toISOString(),
    };

    // Persist to whichever storage is active
    const isLocal = !!getStorage(STORAGE_USER_KEY);
    if (isLocal) {
      setStorage(STORAGE_USER_KEY, JSON.stringify(updated));
    } else {
      try { sessionStorage.setItem(STORAGE_USER_KEY, JSON.stringify(updated)); } catch {}
    }

    return ok(updated, "Profile updated successfully");
  },

  /** Change password — validates current password before saving. */
  async changePassword(
    currentPassword: string,
    newPassword: string
  ): Promise<ApiResponse<null>> {
    await delay(MOCK_DELAY_MS);

    const savedPassword = getStorage(STORAGE_PASSWORD_KEY) ?? "password123";

    if (currentPassword !== savedPassword) {
      return fail("Current password is incorrect.");
    }

    if (newPassword.length < 8) {
      return fail("New password must be at least 8 characters.");
    }

    setStorage(STORAGE_PASSWORD_KEY, newPassword);
    return ok(null, "Password changed successfully");
  },
};

// ─── Dashboard Service ────────────────────────────────────────────────────────

export const dashboardService = {
  async getDashboardData(): Promise<ApiResponse<DashboardData>> {
    await delay(MOCK_DELAY_MS);
    const data: DashboardData = {
      ...MOCK_DASHBOARD_DATA,
      battery: { ...MOCK_DASHBOARD_DATA.battery, lastUpdated: new Date().toISOString() },
      movement: { ...MOCK_DASHBOARD_DATA.movement, timestamp: new Date().toISOString() },
    };
    return ok(data);
  },

  subscribeToLiveData(
    _deviceId: string,
    _onData: (data: Partial<DashboardData>) => void,
    _onError: (error: Error) => void
  ): () => void {
    console.info("[WS] WebSocket not yet implemented");
    return () => {};
  },
};

// ─── History Service ──────────────────────────────────────────────────────────

export const historyService = {
  async getHistory(): Promise<ApiResponse<HistoryRecord[]>> {
    await delay(MOCK_DELAY_MS);
    return ok(MOCK_HISTORY);
  },

  exportCSV(records: HistoryRecord[]): void {
    const headers = ["Date", "Dangerous Alerts", "Fall Detections", "Avg Battery (%)", "Avg Speed (km/h)", "Device Status"];
    const rows = records.map((r) => [
      r.date, r.dangerousAlerts, r.fallDetections,
      r.averageBattery, r.movementSpeedAverage, r.deviceStatus,
    ]);
    const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `bva-history-${new Date().toISOString().split("T")[0]}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  },

  async exportPDF(records: HistoryRecord[]): Promise<void> {
    // Dynamic import so jsPDF only loads on client when needed
    const { default: jsPDF } = await import("jspdf");
    const { default: autoTable } = await import("jspdf-autotable");

    const doc = new jsPDF({ orientation: "landscape" });

    // Header
    doc.setFillColor(108, 76, 241);
    doc.rect(0, 0, doc.internal.pageSize.getWidth(), 28, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont("helvetica", "bold");
    doc.text("Beyond Vision AI", 14, 12);

    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("GRED | PRIME — 7-Day Activity History Report", 14, 20);

    doc.setFontSize(8);
    doc.text(
      `Generated: ${new Date().toLocaleString("en-US", { dateStyle: "long", timeStyle: "short" })}`,
      doc.internal.pageSize.getWidth() - 14,
      20,
      { align: "right" }
    );

    // Table
    autoTable(doc, {
      startY: 35,
      head: [["Date", "Dangerous Alerts", "Fall Detections", "Avg Battery (%)", "Avg Speed (km/h)", "Device Status"]],
      body: records.map((r) => [
        r.date,
        r.dangerousAlerts.toString(),
        r.fallDetections.toString(),
        `${r.averageBattery}%`,
        `${r.movementSpeedAverage.toFixed(1)} km/h`,
        r.deviceStatus.charAt(0).toUpperCase() + r.deviceStatus.slice(1),
      ]),
      headStyles: {
        fillColor: [108, 76, 241],
        textColor: 255,
        fontStyle: "bold",
        fontSize: 9,
      },
      bodyStyles: { fontSize: 9 },
      alternateRowStyles: { fillColor: [248, 250, 252] },
      columnStyles: {
        0: { cellWidth: 35 },
        1: { halign: "center" },
        2: { halign: "center" },
        3: { halign: "center" },
        4: { halign: "center" },
        5: { halign: "center" },
      },
      margin: { left: 14, right: 14 },
      didDrawPage: (data) => {
        // Footer
        const pageSize = doc.internal.pageSize;
        doc.setFontSize(7);
        doc.setTextColor(150);
        doc.text(
          `Page ${data.pageNumber} — Beyond Vision AI by GRED | PRIME`,
          pageSize.getWidth() / 2,
          pageSize.getHeight() - 8,
          { align: "center" }
        );
      },
    });

    doc.save(`bva-history-${new Date().toISOString().split("T")[0]}.pdf`);
  },
};
