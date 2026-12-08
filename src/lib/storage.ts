import { Locale } from "./i18n";

/** Landing-page preferences only (language + theme). No prayer data is stored here. */
export type ThemeMode = "dark" | "light";

export interface LandingPrefs {
  lang: Locale;
  theme: ThemeMode;
}

const STORAGE_KEY = "waqt_landing_v1";
const LOCALES: Locale[] = ["en", "id", "ms", "ar"];

const DEFAULT_PREFS: LandingPrefs = { lang: "en", theme: "dark" };

let cache: LandingPrefs | null = null;
const listeners = new Set<() => void>();

function readPrefs(): LandingPrefs {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PREFS;
    const parsed = JSON.parse(raw) as Partial<LandingPrefs>;
    return {
      lang: LOCALES.includes(parsed.lang as Locale) ? (parsed.lang as Locale) : DEFAULT_PREFS.lang,
      theme: parsed.theme === "light" ? "light" : "dark",
    };
  } catch {
    return DEFAULT_PREFS;
  }
}

export function getWaqtSnapshot(): LandingPrefs {
  if (!cache) cache = readPrefs();
  return cache;
}

export function getWaqtServerSnapshot(): LandingPrefs {
  return DEFAULT_PREFS;
}

export function subscribeWaqtState(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function saveWaqtState(next: LandingPrefs): void {
  cache = next;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Storage may be unavailable (private mode); keep the in-memory value.
  }
  listeners.forEach((listener) => listener());
}
