type CapacitorGlobal = { isNativePlatform?: () => boolean; getPlatform?: () => string; registerPlugin?: <T>(name: string) => T };const getCap = (): CapacitorGlobal | undefined => typeof window !== "undefined" ? (window as unknown as { Capacitor?: CapacitorGlobal }).Capacitor : undefined;const Capacitor = { isNativePlatform: () => getCap()?.isNativePlatform?.() ?? false, getPlatform: () => getCap()?.getPlatform?.() ?? "web" };function registerPlugin<T>(name: string): T {  const cap = getCap();  if (cap?.registerPlugin) return cap.registerPlugin<T>(name);  return new Proxy({} as Record<string, unknown>, { get: () => async () => ({}) }) as T;}
import {
  DEFAULT_JAKARTA_TIMES,
  PrayerScheduleItem,
  selectCalculationMethod,
} from "./islamic";

export interface WaqtGuardPermissions {
  overlay: boolean;
  accessibility: boolean;
  batteryIgnored: boolean;
  demoForceWindow: boolean;
}

export interface WaqtPendingUpdates {
  snoozeCountDelta: number;
  snoozeUntilMs: number | null;
  loggedPrayerKey: string | null;
  reclaimedMinutesDelta: number;
}

export interface WaqtGuardPlugin {
  syncState(options: {
    restMode: boolean;
    blockedApps: string[];
    scheduleJson: string;
    theme: string;
    lang: string;
  }): Promise<void>;
  getPermissions(): Promise<WaqtGuardPermissions>;
  consumePendingUpdates(): Promise<WaqtPendingUpdates>;
  openAppInfo(): Promise<void>;
  openOverlaySettings(): Promise<void>;
  openAccessibilitySettings(): Promise<void>;
  openBatterySettings(): Promise<void>;
  setDemoForceWindow(options: { enabled: boolean }): Promise<{ enabled: boolean }>;
}

export const WaqtGuard = registerPlugin<WaqtGuardPlugin>("WaqtGuard");

export function isNativeAndroid(): boolean {
  return Capacitor.isNativePlatform() && Capacitor.getPlatform() === "android";
}

export function getPrayerApiUrl(lat: number, lng: number, calcMethod: number): string {
  if (!isNativeAndroid()) {
    return `/api/prayers?lat=${lat}&lng=${lng}&method=${calcMethod}`;
  }
  const method =
    calcMethod > 0 ? calcMethod : selectCalculationMethod(lat, lng);
  return `https://api.aladhan.com/v1/timings?latitude=${lat.toFixed(3)}&longitude=${lng.toFixed(3)}&method=${method}`;
}

export function getMosqueApiUrl(
  lat: number,
  lng: number,
  radius: 500 | 1000
): string {
  if (!isNativeAndroid()) {
    return `/api/mosques?lat=${lat}&lng=${lng}&radius=${radius}`;
  }
  return `https://waqt-titodoni.replit.app/api/mosques?lat=${lat}&lng=${lng}&radius=${radius}`;
}

interface DirectAladhanPayload {
  data?: {
    timings?: Record<string, string>;
    date?: { hijri?: { day?: string; month?: { en?: string } } };
    meta?: { timezone?: string };
  };
  timezone?: string;
  hijriDay?: number;
  hijriLabel?: string;
  sunrise?: string;
  schedule?: PrayerScheduleItem[];
}

function cleanTime(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const match = raw.match(/\d{2}:\d{2}/);
  return match ? match[0] : fallback;
}

export function normalizePrayerApiResponse(json: unknown): {
  timezone?: string;
  hijriDay?: number;
  hijriLabel?: string;
  sunrise?: string;
  schedule: PrayerScheduleItem[];
} {
  const payload = json as DirectAladhanPayload;
  if (Array.isArray(payload.schedule) && payload.schedule.length === 5) {
    return {
      timezone: payload.timezone,
      hijriDay: payload.hijriDay,
      hijriLabel: payload.hijriLabel,
      sunrise: cleanTime(payload.sunrise, ""),
      schedule: payload.schedule,
    };
  }
  const t = payload.data?.timings ?? {};
  const sunrise = cleanTime(t.Sunrise, "");
  const schedule: PrayerScheduleItem[] = [
    { key: "fajr", time: cleanTime(t.Fajr, DEFAULT_JAKARTA_TIMES[0].time) },
    { key: "zuhur", time: cleanTime(t.Dhuhr, DEFAULT_JAKARTA_TIMES[1].time) },
    { key: "asr", time: cleanTime(t.Asr, DEFAULT_JAKARTA_TIMES[2].time) },
    { key: "maghrib", time: cleanTime(t.Maghrib, DEFAULT_JAKARTA_TIMES[3].time) },
    { key: "isha", time: cleanTime(t.Isha, DEFAULT_JAKARTA_TIMES[4].time) },
  ];
  const hijri = payload.data?.date?.hijri;
  const parsedDay = Number(hijri?.day ?? "1");
  const hijriDay =
    Number.isFinite(parsedDay) && parsedDay >= 1 && parsedDay <= 30
      ? parsedDay
      : undefined;
  const hijriLabel = hijri?.month?.en
    ? `${hijri.month.en} ${hijriDay ?? ""}`.trim()
    : undefined;
  return {
    timezone: payload.data?.meta?.timezone,
    hijriDay,
    hijriLabel,
    sunrise,
    schedule,
  };
}
