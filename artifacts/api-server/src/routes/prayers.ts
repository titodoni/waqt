import { Router, type IRouter } from "express";

interface PrayerScheduleItem {
  key: "fajr" | "zuhur" | "asr" | "maghrib" | "isha";
  time: string;
}

interface AladhanResponse {
  data?: {
    timings?: Record<string, string>;
    date?: {
      hijri?: {
        day?: string;
        month?: { en?: string };
      };
    };
    meta?: { timezone?: string };
  };
}

const DEFAULT_JAKARTA_TIMES: PrayerScheduleItem[] = [
  { key: "fajr", time: "04:39" },
  { key: "zuhur", time: "12:04" },
  { key: "asr", time: "15:21" },
  { key: "maghrib", time: "18:08" },
  { key: "isha", time: "19:20" },
];

function selectCalculationMethod(lat: number, lng: number): number {
  if (lat >= -11 && lat <= 6 && lng >= 95 && lng <= 141) {
    if (lat >= 1 && lat <= 7.5 && lng >= 99 && lng <= 119.5) return 17;
    return 20;
  }
  if (lat >= 12 && lat <= 33 && lng >= 34 && lng <= 60) return 4;
  if (lat >= 15 && lat <= 72 && lng >= -168 && lng <= -52) return 2;
  return 3;
}

function cleanTime(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const match = raw.match(/\d{2}:\d{2}/);
  return match ? match[0] : fallback;
}

const router: IRouter = Router();

router.get("/prayers", async (req, res): Promise<void> => {
  const rawLat = Number(req.query.lat ?? "-6.2088");
  const rawLng = Number(req.query.lng ?? "106.8456");
  const rawMethod = Number(req.query.method ?? "0");
  const validCoords =
    Number.isFinite(rawLat) &&
    Number.isFinite(rawLng) &&
    Math.abs(rawLat) <= 90 &&
    Math.abs(rawLng) <= 180;
  const lat = validCoords ? rawLat : -6.2088;
  const lng = validCoords ? rawLng : 106.8456;
  const method =
    Number.isFinite(rawMethod) && rawMethod > 0
      ? Math.round(rawMethod)
      : selectCalculationMethod(lat, lng);

  const fallback = () => {
    const fallbackDay = Math.min(30, Math.max(1, new Date().getDate()));
    return {
      source: "fallback",
      method,
      timezone: "Asia/Jakarta",
      hijriDay: fallbackDay,
      hijriLabel: `Day ${fallbackDay}`,
      sunrise: "05:55",
      schedule: DEFAULT_JAKARTA_TIMES,
    };
  };

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 5500);
  try {
    const url = new URL("https://api.aladhan.com/v1/timings");
    url.searchParams.set("latitude", lat.toFixed(3));
    url.searchParams.set("longitude", lng.toFixed(3));
    url.searchParams.set("method", String(method));
    const response = await fetch(url, { signal: controller.signal });
    if (!response.ok) throw new Error(`Aladhan HTTP ${response.status}`);

    const json = (await response.json()) as AladhanResponse;
    const timings = json.data?.timings ?? {};
    const schedule: PrayerScheduleItem[] = [
      { key: "fajr", time: cleanTime(timings.Fajr, "04:39") },
      { key: "zuhur", time: cleanTime(timings.Dhuhr, "12:04") },
      { key: "asr", time: cleanTime(timings.Asr, "15:21") },
      { key: "maghrib", time: cleanTime(timings.Maghrib, "18:08") },
      { key: "isha", time: cleanTime(timings.Isha, "19:20") },
    ];
    const hijri = json.data?.date?.hijri;
    const parsedDay = Number(hijri?.day ?? "1");
    const hijriDay =
      Number.isFinite(parsedDay) && parsedDay >= 1 && parsedDay <= 30
        ? parsedDay
        : new Date().getDate();

    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=7200",
    );
    res.json({
      source: "aladhan",
      method,
      timezone: json.data?.meta?.timezone ?? "Asia/Jakarta",
      hijriDay,
      hijriLabel: hijri?.month?.en
        ? `${hijri.month.en} ${hijriDay}`
        : `Hijri Day ${hijriDay}`,
      sunrise: cleanTime(timings.Sunrise, "05:55"),
      schedule,
    });
  } catch (error) {
    req.log.warn({ err: error }, "Prayer-time provider unavailable; using fallback");
    res.setHeader("Cache-Control", "public, s-maxage=300");
    res.json(fallback());
  } finally {
    clearTimeout(timeout);
  }
});

export default router;
