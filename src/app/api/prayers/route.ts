import { NextRequest, NextResponse } from "next/server";
import {
  DEFAULT_JAKARTA_TIMES,
  PrayerScheduleItem,
  selectCalculationMethod,
} from "@/lib/islamic";

interface AladhanResponse {
  data?: {
    timings?: Record<string, string>;
    date?: {
      hijri?: {
        day?: string;
        month?: { en?: string };
        year?: string;
      };
    };
    meta?: {
      timezone?: string;
    };
  };
}

function cleanTime(raw: string | undefined, fallback: string): string {
  if (!raw) return fallback;
  const match = raw.match(/\d{2}:\d{2}/);
  return match ? match[0] : fallback;
}

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const rawLat = Number(searchParams.get("lat") ?? "-6.2088");
  const rawLng = Number(searchParams.get("lng") ?? "106.8456");
  const rawMethod = Number(searchParams.get("method") ?? "0");

  const validCoords =
    Number.isFinite(rawLat) &&
    Number.isFinite(rawLng) &&
    Math.abs(rawLat) <= 90 &&
    Math.abs(rawLng) <= 180;

  const latNum = validCoords ? rawLat : -6.2088;
  const lngNum = validCoords ? rawLng : 106.8456;
  const targetLat = latNum.toFixed(3);
  const targetLng = lngNum.toFixed(3);

  const method =
    Number.isFinite(rawMethod) && rawMethod > 0
      ? Math.round(rawMethod)
      : selectCalculationMethod(latNum, lngNum);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 5500);

    const res = await fetch(
      `https://api.aladhan.com/v1/timings?latitude=${targetLat}&longitude=${targetLng}&method=${method}`,
      {
        signal: controller.signal,
        next: { revalidate: 3600 },
      }
    );
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`Aladhan HTTP ${res.status}`);
    }

    const json = (await res.json()) as AladhanResponse;
    const t = json.data?.timings ?? {};

    const schedule: PrayerScheduleItem[] = [
      { key: "fajr", time: cleanTime(t.Fajr, "04:39") },
      { key: "zuhur", time: cleanTime(t.Dhuhr, "12:04") },
      { key: "asr", time: cleanTime(t.Asr, "15:21") },
      { key: "maghrib", time: cleanTime(t.Maghrib, "18:08") },
      { key: "isha", time: cleanTime(t.Isha, "19:20") },
    ];

    const hijri = json.data?.date?.hijri;
    const parsedDay = Number(hijri?.day ?? "1");
    const hijriDay =
      Number.isFinite(parsedDay) && parsedDay >= 1 && parsedDay <= 30
        ? parsedDay
        : new Date().getDate();
    const hijriLabel = hijri?.month?.en
      ? `${hijri.month.en} ${hijriDay}`
      : `Hijri Day ${hijriDay}`;
    const timezone = json.data?.meta?.timezone ?? "Asia/Jakarta";

    return NextResponse.json(
      {
        source: "aladhan",
        method,
        timezone,
        hijriDay,
        hijriLabel,
        schedule,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=7200",
        },
      }
    );
  } catch {
    const fallbackDay = Math.min(30, Math.max(1, new Date().getDate()));
    return NextResponse.json(
      {
        source: "fallback",
        method,
        timezone: "Asia/Jakarta",
        hijriDay: fallbackDay,
        hijriLabel: `Day ${fallbackDay}`,
        schedule: DEFAULT_JAKARTA_TIMES,
      },
      {
        headers: {
          "Cache-Control": "public, s-maxage=300",
        },
      }
    );
  }
}
