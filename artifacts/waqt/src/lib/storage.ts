import { Locale, PrayerKey } from "./i18n";
import { GenderMode } from "./islamic";

export type ThemeMode = "dark" | "light";
export type DataMode = "sample" | "fresh";
export type LanternState = "empty" | "lit-solo" | "lit-jamaah" | "lit-rest";
export type TodayPrayerStatus =
  | "upcoming"
  | "pending"
  | "done-solo"
  | "done-jamaah"
  | "done-rest";

export interface WaqtPersistedState {
  hasCompletedOnboarding: boolean;
  dataMode: DataMode;
  lastDate: string;
  theme: ThemeMode;
  lang: Locale;
  gender: GenderMode;
  calcMethod: number; // 0 = auto
  fridayPreview: boolean;
  restMode: boolean;
  primaryTrap: string;
  blockedApps: string[];
  goal: string;
  score: number;
  streak: number;
  reclaimedMinutes: number;
  snoozeCount: number;
  snoozeUntilMs: number | null;
  cityLabel: string;
  lat: number;
  lng: number;
  todayStatus: Record<PrayerKey, TodayPrayerStatus>;
  sanctuaryDays: LanternState[][];
}

const STORAGE_KEY = "waqt_v2_state";

export function getLocalDateKey(now: Date = new Date()): string {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function buildSeededSanctuary(activeDayIndex: number = 12): LanternState[][] {
  const days: LanternState[][] = [];
  for (let d = 0; d < 30; d++) {
    if (d < activeDayIndex) {
      const row: LanternState[] = [];
      for (let p = 0; p < 5; p++) {
        const r = ((d + 1) * 7 + p * 3) % 10;
        row.push(r < 5 ? "lit-jamaah" : r < 9 ? "lit-solo" : "empty");
      }
      days.push(row);
    } else if (d === activeDayIndex) {
      days.push(["lit-jamaah", "empty", "empty", "empty", "empty"]);
    } else {
      days.push(["empty", "empty", "empty", "empty", "empty"]);
    }
  }
  return days;
}

export function buildEmptySanctuary(): LanternState[][] {
  return Array.from({ length: 30 }, () => [
    "empty",
    "empty",
    "empty",
    "empty",
    "empty",
  ]);
}

export function emptyTodayStatus(): Record<PrayerKey, TodayPrayerStatus> {
  return {
    fajr: "upcoming",
    zuhur: "upcoming",
    asr: "upcoming",
    maghrib: "upcoming",
    isha: "upcoming",
  };
}

export function createDefaultState(): WaqtPersistedState {
  return {
    hasCompletedOnboarding: false,
    dataMode: "sample",
    lastDate: getLocalDateKey(),
    theme: "dark",
    lang: "en",
    gender: "brother",
    calcMethod: 0,
    fridayPreview: false,
    restMode: false,
    primaryTrap: "Instagram",
    blockedApps: ["Instagram", "TikTok"],
    goal: "5/5 On Time",
    score: 1240,
    streak: 12,
    reclaimedMinutes: 260,
    snoozeCount: 0,
    snoozeUntilMs: null,
    cityLabel: "Jakarta",
    lat: -6.2088,
    lng: 106.8456,
    todayStatus: {
      fajr: "done-jamaah",
      zuhur: "pending",
      asr: "upcoming",
      maghrib: "upcoming",
      isha: "upcoming",
    },
    sanctuaryDays: buildSeededSanctuary(12),
  };
}

export function createFreshState(
  prev?: Partial<WaqtPersistedState>
): WaqtPersistedState {
  return {
    ...createDefaultState(),
    ...prev,
    hasCompletedOnboarding: prev?.hasCompletedOnboarding ?? true,
    dataMode: "fresh",
    lastDate: getLocalDateKey(),
    score: 0,
    streak: 0,
    reclaimedMinutes: 0,
    snoozeCount: 0,
    snoozeUntilMs: null,
    todayStatus: emptyTodayStatus(),
    sanctuaryDays: buildEmptySanctuary(),
  };
}

export function applyDayRollover(
  state: WaqtPersistedState,
  todayKey: string = getLocalDateKey()
): WaqtPersistedState {
  if (state.lastDate === todayKey) return state;
  return {
    ...state,
    lastDate: todayKey,
    snoozeCount: 0,
    snoozeUntilMs: null,
    todayStatus: emptyTodayStatus(),
  };
}

const SERVER_SNAPSHOT: WaqtPersistedState = createDefaultState();
let cachedClientSnapshot: WaqtPersistedState | null = null;

export function loadWaqtState(): WaqtPersistedState {
  if (typeof window === "undefined") return SERVER_SNAPSHOT;
  if (cachedClientSnapshot) return cachedClientSnapshot;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedClientSnapshot = createDefaultState();
      return cachedClientSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<WaqtPersistedState>;
    const defaults = createDefaultState();
    const merged: WaqtPersistedState = {
      ...defaults,
      ...parsed,
      todayStatus: {
        ...defaults.todayStatus,
        ...(parsed.todayStatus ?? {}),
      },
      sanctuaryDays:
        Array.isArray(parsed.sanctuaryDays) && parsed.sanctuaryDays.length === 30
          ? parsed.sanctuaryDays
          : defaults.sanctuaryDays,
    };
    cachedClientSnapshot = applyDayRollover(merged);
    return cachedClientSnapshot;
  } catch {
    cachedClientSnapshot = createDefaultState();
    return cachedClientSnapshot;
  }
}

export function saveWaqtState(state: WaqtPersistedState): void {
  if (typeof window === "undefined") return;
  cachedClientSnapshot = state;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota / private mode failures gracefully.
  }
  window.dispatchEvent(new Event("waqt-state-change"));
}

export function subscribeWaqtState(listener: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      cachedClientSnapshot = null;
      listener();
    }
  };
  window.addEventListener("waqt-state-change", listener);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("waqt-state-change", listener);
    window.removeEventListener("storage", onStorage);
  };
}

export function getWaqtSnapshot(): WaqtPersistedState {
  return loadWaqtState();
}

export function getWaqtServerSnapshot(): WaqtPersistedState {
  return SERVER_SNAPSHOT;
}

/** Full local wipe: clears prayer history, score, and all preferences; returns to onboarding. */
export function createResetState(): WaqtPersistedState {
  return createFreshState({ hasCompletedOnboarding: false });
}
