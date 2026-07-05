// ============================================================
// Beyond Vision AI — Mock Data
// Replace with real API calls when backend is ready
// ============================================================

import type {
  User,
  DashboardData,
  HistoryRecord,
  BatteryData,
  EmergencyStatus,
  DeviceStatus,
  MovementData,
  LocationData,
  RecentEvent,
  WeeklySummary,
  DangerousAlertSummary,
  FallDetectionSummary,
} from "@/types";

export const MOCK_USER: User = {
  id: "user-001",
  username: "gred.prime",
  displayName: "GRED | PRIME",
  organization: "GRED | PRIME",
  role: "admin",
  createdAt: "2024-01-01T00:00:00.000Z",
  updatedAt: "2025-07-01T00:00:00.000Z",
};

export const MOCK_BATTERY: BatteryData = {
  percentage: 78,
  health: "good",
  isCharging: false,
  voltage: 3.85,
  temperature: 32,
  lastUpdated: new Date(Date.now() - 2 * 60 * 1000).toISOString(),
};

export const MOCK_EMERGENCY: EmergencyStatus = {
  level: "safe",
  message: "No dangerous activity detected",
  triggeredAt: null,
};

export const MOCK_DEVICE_STATUS: DeviceStatus = {
  deviceId: "BVA-2025-001",
  deviceName: "Beyond Vision AI",
  firmwareVersion: "v2.4.1",
  powerStatus: "on",
  connectionStatus: "online",
  lastSeen: new Date(Date.now() - 30 * 1000).toISOString(),
  lastSync: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  uptime: 86400 * 3 + 14400, // 3 days 4 hours
};

export const MOCK_MOVEMENT: MovementData = {
  speedKmh: 4.2,
  status: "walking",
  timestamp: new Date().toISOString(),
};

export const MOCK_LOCATION: LocationData = {
  latitude: -8.6705,
  longitude: 115.2126,
  accuracy: 5,
  altitude: 10,
  address: "Denpasar, Bali, Indonesia",
  lastUpdated: new Date(Date.now() - 1 * 60 * 1000).toISOString(),
};

export const MOCK_ALERT_SUMMARY: DangerousAlertSummary = {
  totalToday: 4,
  lastDetectionTime: new Date(Date.now() - 37 * 60 * 1000).toISOString(),
};

export const MOCK_FALL_SUMMARY: FallDetectionSummary = {
  totalToday: 2,
  lastFallTime: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
};

export const MOCK_RECENT_EVENTS: RecentEvent[] = [
  {
    id: "evt-001",
    type: "dangerous_alert",
    label: "Dangerous Alert",
    timestamp: new Date(Date.now() - 37 * 60 * 1000).toISOString(),
    severity: "danger",
    details: "Object detected at 0.9m",
  },
  {
    id: "evt-002",
    type: "dangerous_alert",
    label: "Dangerous Alert",
    timestamp: new Date(Date.now() - 61 * 60 * 1000).toISOString(),
    severity: "danger",
    details: "Object detected at 1.2m",
  },
  {
    id: "evt-003",
    type: "fall_detection",
    label: "Fall Detection",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    severity: "danger",
    details: "Moderate fall detected",
  },
  {
    id: "evt-004",
    type: "dangerous_alert",
    label: "Dangerous Alert",
    timestamp: new Date(Date.now() - 2.5 * 60 * 60 * 1000).toISOString(),
    severity: "danger",
    details: "Object detected at 1.4m",
  },
  {
    id: "evt-005",
    type: "fall_detection",
    label: "Fall Detection",
    timestamp: new Date(Date.now() - 3.2 * 60 * 60 * 1000).toISOString(),
    severity: "danger",
    details: "Minor fall detected",
  },
  {
    id: "evt-006",
    type: "charging_started",
    label: "Charging Started",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    severity: "info",
  },
  {
    id: "evt-007",
    type: "device_online",
    label: "Device Online",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    severity: "success",
  },
];

export const MOCK_WEEKLY_SUMMARY: WeeklySummary = {
  weekStartDate: new Date(Date.now() - 6 * 86400 * 1000).toISOString(),
  weekEndDate: new Date().toISOString(),
  totalDangerousAlerts: 21,
  totalFallDetections: 8,
  averageBatteryLevel: 72,
  deviceUptimePercentage: 97.4,
};

export const MOCK_DASHBOARD_DATA: DashboardData = {
  emergencyStatus: MOCK_EMERGENCY,
  battery: MOCK_BATTERY,
  dangerousAlertSummary: MOCK_ALERT_SUMMARY,
  fallDetectionSummary: MOCK_FALL_SUMMARY,
  movement: MOCK_MOVEMENT,
  deviceStatus: MOCK_DEVICE_STATUS,
  location: MOCK_LOCATION,
  recentEvents: MOCK_RECENT_EVENTS,
  weeklySummary: MOCK_WEEKLY_SUMMARY,
};

// Generate 7 days of history records
function generateHistory(): HistoryRecord[] {
  const records: HistoryRecord[] = [];
  const statuses: HistoryRecord["deviceStatus"][] = ["online", "online", "online", "partial", "online", "online", "online"];

  const alertDetails = [
    "Object detected at 0.8m",
    "Object detected at 1.1m",
    "Object detected at 0.6m",
    "Object detected at 1.3m",
    "Object detected at 0.9m",
    "Object detected at 1.4m",
    "Object detected at 0.7m",
    "Object detected at 1.2m",
  ];

  const fallDetails = [
    "Minor fall detected",
    "Moderate fall detected",
    "Severe fall detected",
    "Minor fall — recovered quickly",
  ];

  for (let i = 6; i >= 0; i--) {
    const baseDate = new Date(Date.now() - i * 86400 * 1000);
    const dateStr = baseDate.toISOString().split("T")[0];
    const alertCount = Math.floor(Math.random() * 8) + 1;
    const fallCount = Math.floor(Math.random() * 4);

    // Generate alert event timestamps acak dalam hari itu
    const alertEvents: HistoryRecord["alertEvents"] = Array.from({ length: alertCount }, (_, j) => {
      const hour = Math.floor(Math.random() * 18) + 5; // 05:00–23:00
      const min = Math.floor(Math.random() * 60);
      const sec = Math.floor(Math.random() * 60);
      const t = new Date(baseDate);
      t.setHours(hour, min, sec, 0);
      return {
        id: `ae-${7 - i}-${j}`,
        time: t.toISOString(),
        detail: alertDetails[j % alertDetails.length],
      };
    }).sort((a, b) => a.time.localeCompare(b.time));

    // Generate fall event timestamps acak dalam hari itu
    const fallEvents: HistoryRecord["fallEvents"] = Array.from({ length: fallCount }, (_, j) => {
      const hour = Math.floor(Math.random() * 18) + 5;
      const min = Math.floor(Math.random() * 60);
      const sec = Math.floor(Math.random() * 60);
      const t = new Date(baseDate);
      t.setHours(hour, min, sec, 0);
      return {
        id: `fe-${7 - i}-${j}`,
        time: t.toISOString(),
        detail: fallDetails[j % fallDetails.length],
      };
    }).sort((a, b) => a.time.localeCompare(b.time));

    records.push({
      id: `hist-${7 - i}`,
      date: dateStr,
      dangerousAlerts: alertCount,
      fallDetections: fallCount,
      averageBattery: Math.floor(Math.random() * 30) + 55,
      movementSpeedAverage: parseFloat((Math.random() * 5 + 1).toFixed(1)),
      deviceStatus: statuses[6 - i],
      alertEvents,
      fallEvents,
    });
  }
  return records;
}

export const MOCK_HISTORY: HistoryRecord[] = generateHistory();
