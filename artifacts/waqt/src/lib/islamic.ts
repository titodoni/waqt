import { Locale, PrayerKey } from "./i18n";

export type GenderMode = "brother" | "sister" | "skip";
export type PrayerFormat = "solo" | "jamaah";
export type PrayerPlace = "home" | "masjid";

export interface PrayerScheduleItem {
  key: PrayerKey;
  time: string; // HH:mm
}

export interface MosqueItem {
  id: string;
  name: string;
  lat: number;
  lng: number;
  distanceMeters: number;
  walkMinutes: number;
  area: string;
  mapsUrl: string;
}

export interface ScoreBreakdown {
  tierLabel: string;
  base: number;
  multiplier: number;
  baseMultiplied: number;
  placeBonus: number;
  nightGuardBonus: number;
  total: number;
}

export const PRAYER_ORDER: PrayerKey[] = [
  "fajr",
  "zuhur",
  "asr",
  "maghrib",
  "isha",
];

export const DEFAULT_JAKARTA_TIMES: PrayerScheduleItem[] = [
  { key: "fajr", time: "04:39" },
  { key: "zuhur", time: "12:04" },
  { key: "asr", time: "15:21" },
  { key: "maghrib", time: "18:08" },
  { key: "isha", time: "19:20" },
];

export const CALC_METHODS = [
  { id: 0, label: "Auto (By Region)" },
  { id: 20, label: "KEMENAG (Indonesia)" },
  { id: 17, label: "JAKIM (Malaysia)" },
  { id: 4, label: "Umm al-Qura (Makkah)" },
  { id: 5, label: "Egyptian Authority" },
  { id: 2, label: "ISNA (North America)" },
  { id: 3, label: "Muslim World League" },
];

export function selectCalculationMethod(lat: number, lng: number): number {
  // Indonesia
  if (lat >= -11 && lat <= 6 && lng >= 95 && lng <= 141) {
    // Malaysia / Singapore / Brunei overlap check
    if (lat >= 1 && lat <= 7.5 && lng >= 99 && lng <= 119.5) return 17;
    return 20;
  }
  // Arabian Peninsula / Gulf
  if (lat >= 12 && lat <= 33 && lng >= 34 && lng <= 60) return 4;
  // North America
  if (lat >= 15 && lat <= 72 && lng >= -168 && lng <= -52) return 2;
  // Default MWL
  return 3;
}

export function isJumuahActive(
  _gender: GenderMode,
  forceFridayPreview: boolean,
  timezone?: string
): boolean {
  if (forceFridayPreview) return true;
  try {
    const weekday = new Intl.DateTimeFormat("en-US", {
      weekday: "short",
      timeZone: timezone || undefined,
    }).format(new Date());
    return weekday === "Fri";
  } catch {
    return new Date().getDay() === 5;
  }
}

export function getTimingTier(snoozeCount: number): {
  label: string;
  base: number;
} {
  if (snoozeCount <= 0) return { label: "First Call", base: 30 };
  if (snoozeCount === 1) return { label: "On Time", base: 20 };
  if (snoozeCount === 2) return { label: "Last Stretch", base: 10 };
  return { label: "Qada / Late", base: 5 };
}

export function getPlaceBonus(gender: GenderMode, place: PrayerPlace): number {
  if (gender === "sister") {
    return place === "home" ? 15 : 10;
  }
  if (gender === "brother") {
    return place === "masjid" ? 15 : 5;
  }
  return 12;
}

export function calculateFocusScore(params: {
  snoozeCount: number;
  format: PrayerFormat;
  place: PrayerPlace;
  gender: GenderMode;
  prayerKey: PrayerKey;
}): ScoreBreakdown {
  const tier = getTimingTier(params.snoozeCount);
  const multiplier = params.format === "jamaah" ? 2.7 : 1.0;
  const baseMultiplied = Math.round(tier.base * multiplier);
  const placeBonus = getPlaceBonus(params.gender, params.place);
  const isNightPrayer =
    params.prayerKey === "fajr" || params.prayerKey === "isha";
  const nightGuardBonus = isNightPrayer && params.format === "jamaah" ? 10 : 0;

  return {
    tierLabel: tier.label,
    base: tier.base,
    multiplier,
    baseMultiplied,
    placeBonus,
    nightGuardBonus,
    total: baseMultiplied + placeBonus + nightGuardBonus,
  };
}

/** Great-circle initial bearing to the Kaaba (21.4225° N, 39.8262° E). */
export function calculateQiblaBearing(lat: number, lng: number): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const toDeg = (rad: number) => (rad * 180) / Math.PI;

  const phi1 = toRad(lat);
  const phi2 = toRad(21.4225);
  const dLambda = toRad(39.8262 - lng);

  const y = Math.sin(dLambda) * Math.cos(phi2);
  const x =
    Math.cos(phi1) * Math.sin(phi2) -
    Math.sin(phi1) * Math.cos(phi2) * Math.cos(dLambda);
  const theta = Math.atan2(y, x);
  return Math.round((toDeg(theta) + 360) % 360);
}

export function formatCompassDirection(deg: number, locale: Locale = "en"): string {
  const dirsByLocale: Record<Locale, string[]> = {
    en: ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"],
    id: ["U", "UTL", "TL", "TTL", "T", "TTG", "TG", "STG", "S", "SBD", "BD", "BBD", "B", "BBL", "BL", "UBL"],
    ms: ["U", "UTL", "TL", "TTL", "T", "TTG", "TG", "STG", "S", "SBD", "BD", "BBD", "B", "BBL", "BL", "UBL"],
    ar: ["ش", "ش ش ق", "ش ق", "ق ش ق", "ق", "ق ج ق", "ج ق", "ج ج ق", "ج", "ج ج غ", "ج غ", "غ ج غ", "غ", "غ ش غ", "ش غ", "ش ش غ"],
  };
  const dirs = dirsByLocale[locale];
  const idx = Math.round((deg % 360) / 22.5) % 16;
  return dirs[idx];
}

export function haversineMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round(R * c);
}

export function parseTimeToMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map((n) => parseInt(n, 10));
  if (Number.isNaN(h) || Number.isNaN(m)) return 0;
  return h * 60 + m;
}

export function getClockInTimezone(
  now: Date = new Date(),
  timezone?: string
): { hours: number; minutes: number; formatted: string; dateKey: string } {
  try {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: timezone || undefined,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hour12: false,
    }).formatToParts(now);

    const getPart = (type: string) =>
      parts.find((p) => p.type === type)?.value ?? "00";
    const hRaw = Number(getPart("hour"));
    const hours = hRaw === 24 ? 0 : hRaw;
    const minutes = Number(getPart("minute"));
    const formatted = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    const dateKey = `${getPart("year")}-${getPart("month")}-${getPart("day")}`;
    return { hours, minutes, formatted, dateKey };
  } catch {
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const formatted = `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
    const dateKey = now.toISOString().slice(0, 10);
    return { hours, minutes, formatted, dateKey };
  }
}

export function getActivePrayerWindow(
  schedule: PrayerScheduleItem[],
  now: Date = new Date(),
  timezone?: string
): {
  currentIdx: number;
  nextIdx: number;
  progressPct: number;
  minutesElapsed: number;
  minutesRemaining: number;
  clockFormatted: string;
} {
  const clock = getClockInTimezone(now, timezone);
  const minsNow = clock.hours * 60 + clock.minutes;
  const times = schedule.map((s) => parseTimeToMinutes(s.time));

  let currentIdx = 4;
  for (let i = 0; i < times.length; i++) {
    if (minsNow >= times[i]) {
      currentIdx = i;
    }
  }
  if (minsNow < times[0]) {
    currentIdx = 4;
  }

  const nextIdx = (currentIdx + 1) % 5;
  const startMin = times[currentIdx];
  let endMin = times[nextIdx];
  let curMin = minsNow;
  if (endMin <= startMin) {
    endMin += 1440;
    if (curMin < startMin) curMin += 1440;
  }

  const span = Math.max(1, endMin - startMin);
  const minutesElapsed = Math.max(0, curMin - startMin);
  const minutesRemaining = Math.max(0, endMin - curMin);
  const progressPct = Math.min(
    100,
    Math.max(4, Math.round((minutesElapsed / span) * 100))
  );

  return {
    currentIdx,
    nextIdx,
    progressPct,
    minutesElapsed,
    minutesRemaining,
    clockFormatted: clock.formatted,
  };
}
