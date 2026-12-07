"use client";

import { useState } from "react";
import { Clock, Flame, History, Shield, Sparkles } from "lucide-react";
import { DICTIONARY, Locale, PRAYER_NAMES, PrayerKey } from "@/lib/i18n";
import { GenderMode, PRAYER_ORDER } from "@/lib/islamic";
import { DataMode, LanternState, TodayPrayerStatus } from "@/lib/storage";
import { PrayerIcon } from "./PrayerIcon";

interface StatsTabProps {
  lang: Locale;
  gender: GenderMode;
  dataMode: DataMode;
  activeDayIndex: number;
  score: number;
  streak: number;
  reclaimedMinutes: number;
  todayStatus: Record<PrayerKey, TodayPrayerStatus>;
  sanctuaryDays: LanternState[][];
  onSwitchDataMode: (mode: DataMode) => void;
}

export function StatsTab({
  lang,
  gender,
  dataMode,
  activeDayIndex,
  score,
  streak,
  reclaimedMinutes,
  todayStatus,
  sanctuaryDays,
  onSwitchDataMode,
}: StatsTabProps) {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const t = DICTIONARY[lang];
  const names = PRAYER_NAMES[lang];

  // Derive real metrics from sanctuaryDays up to activeDayIndex + todayStatus
  const completedRows = sanctuaryDays.slice(0, activeDayIndex + 1);
  const totalSlots = Math.max(1, completedRows.length * 5);
  const flatCompleted = completedRows.flat();

  const litCount = flatCompleted.filter((c) => c !== "empty").length;
  const jamaahCount = flatCompleted.filter((c) => c === "lit-jamaah").length;
  const restProtectedCount = flatCompleted.filter((c) => c === "lit-rest").length;

  const onTimePct = Math.round((litCount / totalSlots) * 100);
  const jamaahOrFirstPct =
    litCount > 0 ? Math.round((jamaahCount / litCount) * 100) : 0;

  const perPrayerPct: Record<PrayerKey, number> = {
    fajr: 0,
    zuhur: 0,
    asr: 0,
    maghrib: 0,
    isha: 0,
  };

  PRAYER_ORDER.forEach((key, pIdx) => {
    const logged = completedRows.filter(
      (row) => row[pIdx] && row[pIdx] !== "empty"
    ).length;
    perPrayerPct[key] = Math.round((logged / completedRows.length) * 100);
  });

  // Ensure today's status is always reflected accurately
  PRAYER_ORDER.forEach((key) => {
    if (todayStatus[key].startsWith("done") && perPrayerPct[key] === 0) {
      perPrayerPct[key] = Math.round((1 / completedRows.length) * 100);
    }
  });

  const strongestKey = PRAYER_ORDER.reduce((best, cur) =>
    perPrayerPct[cur] > perPrayerPct[best] ? cur : best
  , "fajr" as PrayerKey);

  const reclaimedHours = Math.floor(reclaimedMinutes / 60);
  const reclaimedRem = reclaimedMinutes % 60;
  const dashOffset = 238.76 * (1 - onTimePct / 100);

  const selectedDetail =
    selectedDay !== null
      ? (() => {
          const row = sanctuaryDays[selectedDay - 1] ?? [];
          const lit = row.filter((c) => c !== "empty").length;
          const jam = row.filter((c) => c === "lit-jamaah").length;
          const rest = row.filter((c) => c === "lit-rest").length;
          return t.dayInspectText(selectedDay, lit, jam, rest);
        })()
      : t.tapDayHint;

  return (
    <div className="flex flex-col gap-3 p-4 pb-6 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.statsEyebrow}
          </div>
          <h2 className="font-editorial mt-0.5 text-3xl leading-[1.15]">
            {t.statsTitle}
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono-num text-[10.5px] text-[var(--text-muted)]">
          <Shield className="h-3 w-3 text-[var(--success)]" />
          <span>{t.privateLbl}</span>
        </span>
      </div>

      {/* Honest Data Mode Switcher */}
      <div className="grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-pill)] p-1">
        <button
          type="button"
          onClick={() => onSwitchDataMode("sample")}
          className={`min-h-9 rounded-lg py-1 font-mono-num text-[11px] font-semibold transition ${
            dataMode === "sample"
              ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
              : "text-[var(--text-muted)]"
          }`}
        >
          {t.sampleModeLbl}
        </button>
        <button
          type="button"
          onClick={() => onSwitchDataMode("fresh")}
          className={`min-h-9 rounded-lg py-1 font-mono-num text-[11px] font-semibold transition ${
            dataMode === "fresh"
              ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
              : "text-[var(--text-muted)]"
          }`}
        >
          {t.freshModeLbl}
        </button>
      </div>

      {/* 1. On-Time Hero Ring */}
      <div className="flex items-center gap-4 rounded-[22px] border border-[var(--border)] bg-[var(--bg-card)] p-4">
        <div
          className="relative flex h-[92px] w-[92px] shrink-0 items-center justify-center"
          dir="ltr"
        >
          <svg width="92" height="92" viewBox="0 0 92 92">
            <circle
              cx="46"
              cy="46"
              r="38"
              fill="none"
              stroke="var(--border-strong)"
              strokeWidth="7"
            />
            <circle
              cx="46"
              cy="46"
              r="38"
              fill="none"
              stroke="var(--accent)"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="238.76"
              strokeDashoffset={dashOffset}
              transform="rotate(-90 46 46)"
            />
          </svg>
          <div className="absolute text-center">
            <div className="font-mono-num text-lg font-bold">{onTimePct}%</div>
            <div className="font-mono-num text-[8.5px] text-[var(--text-muted)]">
              {t.onTimeSub}
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-col gap-1.5">
          <div className="flex items-center gap-1.5 text-xs font-bold">
            <Flame className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{t.streakLine(streak)}</span>
          </div>
          <div className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-muted)]">
            <Clock className="h-3.5 w-3.5 text-[var(--success)]" />
            <span>{t.firstCallLine(jamaahOrFirstPct)}</span>
          </div>
          <div className="ltr-num font-mono-num text-[11px] text-[var(--text-dim)]">
            {t.consistencyIndexLine(score)}
          </div>
        </div>
      </div>

      {/* 2. Per-Prayer Strength Bars */}
      <div className="rounded-[20px] border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.prayerStrengthTitle}
          </span>
          <span className="font-mono-num text-[10px] text-[var(--accent)]">
            {t.anchorLabel(names[strongestKey], perPrayerPct[strongestKey])}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-5 items-end gap-2">
          {PRAYER_ORDER.map((key) => {
            const pct = perPrayerPct[key];
            return (
              <div key={key} className="flex flex-col items-center gap-1.5">
                <span className="ltr-num font-mono-num text-[10px] text-[var(--text-muted)]">
                  {pct}%
                </span>
                <div className="flex h-[74px] w-6 items-end overflow-hidden rounded-full border border-[var(--border)] bg-[var(--bg-pill)] p-[3px]">
                  <div
                    className={`w-full rounded-full transition-all ${
                      pct >= 85 ? "bg-[var(--success)]" : "bg-[var(--accent)]"
                    }`}
                    style={{ height: `${Math.max(4, pct)}%` }}
                  />
                </div>
                <span className="text-[var(--text-muted)]">
                  <PrayerIcon prayerKey={key} className="h-3.5 w-3.5" />
                </span>
                <span className="w-full truncate text-center text-[10px] font-semibold text-[var(--text-muted)]">
                  {names[key]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* 3. 2-Up Habit Bento */}
      <div className="grid grid-cols-2 gap-2.5">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
          <div className="flex items-center gap-1.5 text-[var(--accent)]">
            <History className="h-3.5 w-3.5" />
            <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.reclaimed}
            </span>
          </div>
          <div className="ltr-num mt-1.5 font-mono-num text-xl font-bold">
            {reclaimedHours}h {reclaimedRem}m
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {t.reclaimedSub}
          </div>
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
          <div className="flex items-center gap-1.5 text-[var(--success)]">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {gender === "brother" ? t.jamaahLbl : t.calmKhushuLbl}
            </span>
          </div>
          <div className="ltr-num mt-1.5 font-mono-num text-xl font-bold">
            {gender === "brother" ? jamaahCount : litCount + restProtectedCount}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {gender === "brother" ? t.jamaahSub : t.calmKhushuSub}
          </div>
        </div>
      </div>

      {/* 4. Compact 6x5 Ramadan / 30-Day Lightscape */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.lightscapeTitle}
          </span>
          <span className="ltr-num rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2 py-0.5 font-mono-num text-[10px] text-[var(--text-muted)]">
            {litCount} / {totalSlots}
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[var(--text-muted)]">
          {selectedDetail}
        </p>

        <div className="mt-3 grid grid-cols-6 gap-1.5">
          {sanctuaryDays.map((row, idx) => {
            const dayNum = idx + 1;
            const isToday = idx === activeDayIndex;
            const isSelected = selectedDay === dayNum;
            const dayLit = row.filter((c) => c !== "empty").length;
            const hasJamaah = row.some((c) => c === "lit-jamaah");
            const hasRest = row.some((c) => c === "lit-rest");
            return (
              <button
                key={dayNum}
                type="button"
                onClick={() => setSelectedDay(dayNum)}
                className={`flex min-h-11 flex-col items-center justify-between rounded-xl border p-1.5 transition ${
                  isSelected || isToday
                    ? "border-[var(--accent)] bg-[var(--bg-phone)]"
                    : "border-[var(--border)] bg-[var(--bg-phone)] hover:border-[var(--border-strong)]"
                }`}
              >
                <span className="ltr-num font-mono-num text-[9.5px] font-semibold text-[var(--text-muted)]">
                  {dayNum}
                </span>
                <div className="mt-1 flex gap-0.5">
                  {row.map((cell, pIdx) => (
                    <span
                      key={pIdx}
                      className={`h-1.5 w-1.5 rounded-full ${
                        cell === "lit-jamaah"
                          ? "bg-[var(--accent)]"
                          : cell === "lit-solo"
                            ? "bg-[var(--accent)]/55"
                            : cell === "lit-rest"
                              ? "bg-[var(--success)]/70"
                              : "bg-[var(--border-strong)]"
                      }`}
                    />
                  ))}
                </div>
                <span className="ltr-num font-mono-num text-[8.5px] text-[var(--text-dim)]">
                  {hasRest && dayLit === 0
                    ? "R"
                    : hasJamaah
                      ? `${dayLit}★`
                      : `${dayLit}/5`}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
