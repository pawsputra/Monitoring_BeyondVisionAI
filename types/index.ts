// ============================================================
// Beyond Vision AI — TypeScript Types & Interfaces
// GRED | PRIME
// ============================================================

// ------------------------------------------------------------
// Auth / User
// ------------------------------------------------------------

export interface User {
  id: string;
  username: string;
  displayName: string;
  organization: string; // "GRED | PRIME"
  role: "admin" | "viewer";
  avatar?: string;
  createdAt: string; // ISO 8601
  updatedAt: string;
}

export interface AuthCredentials {
  username: string;
  password: string;
  rememberMe: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
}

// ------------------------------------------------------------
// Device
// ------------------------------------------------------------

export type DeviceConnectionStatus = "online" | "offline" | "connecting";
export type DevicePowerStatus = "on" | "off";

export interface DeviceStatus {
  deviceId: string;
  deviceName: string; // "Beyond Vision AI"
  firmwareVersion: string;
  powerStatus: DevicePowerStatus;
  connectionStatus: DeviceConnectionStatus;
  lastSeen: string; // ISO 8601
  lastSync: string; // ISO 8601
  uptime: number; // seconds
}

// ------------------------------------------------------------
// Battery
// ------------------------------------------------------------

export type BatteryHealth = "good" | "fair" | "poor" | "critical";

export interface BatteryData {
  percentage: number; // 0–100
  health: BatteryHealth;
  isCharging: boolean;
  voltage: number; // e.g. 3.7 (volts)
  temperature?: number; // °C, optional
  lastUpdated: string; // ISO 8601
}

// ------------------------------------------------------------
// Emergency / Safety Status
// ------------------------------------------------------------

export type SafetyLevel = "safe" | "warning" | "danger";

export interface EmergencyStatus {
  level: SafetyLevel;
  message: string;
  triggeredAt: string | null; // ISO 8601 or null when safe
  detectionDistance?: number; // meters, relevant for "warning"
}

// ------------------------------------------------------------
// Dangerous Alert
// ------------------------------------------------------------

export interface DangerousAlert {
  id: string;
  timestamp: string; // ISO 8601
  distance: number; // meters
  direction?: string; // e.g. "front-left"
  resolved: boolean;
}

export interface DangerousAlertSummary {
  totalToday: number;
  lastDetectionTime: string | null; // ISO 8601 or null
}

// ------------------------------------------------------------
// Fall Detection
// ------------------------------------------------------------

export interface FallDetection {
  id: string;
  timestamp: string; // ISO 8601
  severity: "minor" | "moderate" | "severe";
  confirmed: boolean;
}

export interface FallDetectionSummary {
  totalToday: number;
  lastFallTime: string | null; // ISO 8601 or null
}

// ------------------------------------------------------------
// Movement / Speed
// ------------------------------------------------------------

export type MovementStatus =
  | "stationary"
  | "slow_movement"
  | "walking"
  | "fast_walking"
  | "running";

export interface MovementData {
  speedKmh: number;
  status: MovementStatus;
  timestamp: string; // ISO 8601
}

// Movement speed thresholds (km/h)
export const MOVEMENT_THRESHOLDS: Record<MovementStatus, [number, number]> = {
  stationary: [0, 0.5],
  slow_movement: [0.5, 3],
  walking: [3, 6],
  fast_walking: [6, 10],
  running: [10, Infinity],
};

// ------------------------------------------------------------
// GPS / Location
// ------------------------------------------------------------

export interface LocationData {
  latitude: number;
  longitude: number;
  accuracy?: number; // meters
  altitude?: number; // meters
  address?: string; // reverse-geocoded
  lastUpdated: string; // ISO 8601
}

// ------------------------------------------------------------
// Recent Events
// ------------------------------------------------------------

export type EventType = "dangerous_alert" | "fall_detection" | "device_online" | "device_offline" | "battery_low" | "charging_started" | "charging_stopped";

export interface RecentEvent {
  id: string;
  type: EventType;
  label: string; // Human-readable, e.g. "Dangerous Alert"
  timestamp: string; // ISO 8601
  severity: "info" | "warning" | "danger" | "success";
  details?: string;
}

// ------------------------------------------------------------
// Weekly Summary
// ------------------------------------------------------------

export interface WeeklySummary {
  weekStartDate: string; // ISO 8601 (Monday)
  weekEndDate: string;   // ISO 8601 (Sunday)
  totalDangerousAlerts: number;
  totalFallDetections: number;
  averageBatteryLevel: number; // 0–100
  deviceUptimePercentage: number; // 0–100
}

// ------------------------------------------------------------
// History (Daily Record)
// ------------------------------------------------------------

export type HistoryDeviceStatus = "online" | "offline" | "partial";

export interface HistoryRecord {
  id: string;
  date: string; // ISO 8601 date string (YYYY-MM-DD)
  dangerousAlerts: number;
  fallDetections: number;
  averageBattery: number; // 0–100
  movementSpeedAverage: number; // km/h
  deviceStatus: HistoryDeviceStatus;
  /** Detail waktu kejadian per event pada hari itu */
  alertEvents: HistoryEvent[];
  fallEvents: HistoryEvent[];
}

export interface HistoryEvent {
  id: string;
  time: string; // ISO 8601 full timestamp
  detail: string; // e.g. "Object detected at 1.2m"
}

// ------------------------------------------------------------
// Settings
// ------------------------------------------------------------

export type ThemeMode = "light" | "dark";

export interface AppearanceSettings {
  theme: ThemeMode;
}

export interface ProfileSettings {
  username: string;
  displayName: string;
  currentPassword?: string;
  newPassword?: string;
  confirmPassword?: string;
}

export interface AppSettings {
  appearance: AppearanceSettings;
  profile: ProfileSettings;
}

// ------------------------------------------------------------
// API Response Wrapper
// ------------------------------------------------------------

export interface ApiResponse<T> {
  success: boolean;
  data: T | null;
  message: string;
  timestamp: string; // ISO 8601
  error?: string;
}

// ------------------------------------------------------------
// Dashboard Aggregate (single fetch for dashboard)
// ------------------------------------------------------------

export interface DashboardData {
  emergencyStatus: EmergencyStatus;
  battery: BatteryData;
  dangerousAlertSummary: DangerousAlertSummary;
  fallDetectionSummary: FallDetectionSummary;
  movement: MovementData;
  deviceStatus: DeviceStatus;
  location: LocationData;
  recentEvents: RecentEvent[];
  weeklySummary: WeeklySummary;
}
