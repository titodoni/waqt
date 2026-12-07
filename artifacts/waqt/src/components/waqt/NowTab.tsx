"use client";

import { Lock, MapPin, MoonStar } from "lucide-react";
import { DICTIONARY, Locale, PRAYER_NAMES, PrayerKey } from "@/lib/i18n";
import {
  getTimingTier,
  MosqueItem,
  PrayerScheduleItem,
} from "@/lib/islamic";
import { TodayPrayerStatus } from "@/lib/storage";
import { PrayerIcon } from "./PrayerIcon";

interface NowTabProps {
  lang: Locale;
  hijriLabel: string;
  sunrise: string;
  sunriseCountdownMinutes: number;
  cityLabel: string;
  calculationAuthority: string;
  qiblaDistanceKm: number;
  streak: number;
  score: number;
  restMode: boolean;
  jumuahActive: boolean;
  primaryTrap: string;
  snoozeCount: number;
  schedule: PrayerScheduleItem[];
  currentIdx: number;
  nextIdx: number;
  progressPct: number;
  minutesRemaining: number;
  todayStatus: Record<PrayerKey, TodayPrayerStatus>;
  nearestMosque: MosqueItem | null;
  mosqueRadius: 500 | 1000;
  onLockInClick: () => void;
  onDemoClick: () => void;
  onOpenMosques: () => void;
  onResumeRest: () => void;
  onPrayerTileClick: (index: number) => void;
}

export function NowTab({
  lang,
  hijriLabel,
  sunrise,
  sunriseCountdownMinutes,
  cityLabel,
  calculationAuthority,
  qiblaDistanceKm,
  streak,
  restMode,
  jumuahActive,
  primaryTrap,
  snoozeCount,
  schedule,
  currentIdx,
  nextIdx,
  progressPct,
  minutesRemaining,
  todayStatus,
  nearestMosque,
  mosqueRadius,
  onLockInClick,
  onDemoClick,
  onOpenMosques,
  onResumeRest,
  onPrayerTileClick,
}: NowTabProps) {
  const t = DICTIONARY[lang];
  const names = PRAYER_NAMES[lang];
  const tier = getTimingTier(snoozeCount);

  const currentPrayer = schedule[currentIdx] ?? schedule[1];
  const nextPrayer = schedule[nextIdx] ?? schedule[2];

  const getSlotName = (idx: number, key: PrayerKey) =>
    idx === 1 && jumuahActive ? names.jumuah : names[key];

  const currentName = getSlotName(currentIdx, currentPrayer.key);
  const nextName = getSlotName(nextIdx, nextPrayer.key);
  const isCurrentDone = todayStatus[currentPrayer.key].startsWith("done");

  const u = Math.min(0.95, Math.max(0.06, progressPct / 100));
  const x = (1 - u) * (1 - u) * 18 + 2 * (1 - u) * u * 160 + u * u * 302;
  const y = (1 - u) * (1 - u) * 70 + 2 * (1 - u) * u * 4 + u * u * 70;

  return (
    <div className="flex flex-col gap-3 p-4 pb-6 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-editorial text-2xl leading-none">waqt.</div>
          <div className="mt-1 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {hijriLabel} · {cityLabel}
            {jumuahActive ? ` · ${names.jumuah}` : ""}
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[11px] font-semibold text-[var(--accent)]">
          <MoonStar className="h-3.5 w-3.5" />
          <span>{t.streak(streak)}</span>
        </span>
      </div>

      {/* Rest Mode Banner OR Sun Arc Card */}
      {restMode ? (
        <div className="rounded-[20px] border border-[var(--accent-glow)] bg-[var(--bg-card)] p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10px] text-[var(--accent)]">
              {t.youRest}
            </span>
            <button
              type="button"
              onClick={onResumeRest}
              className="min-h-9 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3 py-1 text-[11px] font-semibold text-[var(--text)]"
            >
              {t.restResume}
            </button>
          </div>
          <h3 className="font-editorial mt-2.5 text-[26px] leading-tight">
            {t.restProtectedTitle}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">
            {t.restProtectedBody}
          </p>
          <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-3">
            <p
              dir="rtl"
              lang="ar"
              className="font-arabic text-right text-base leading-[1.8]"
            >
              سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ
            </p>
            {lang !== "ar" && (
              <p className="mt-1 text-[11px] text-[var(--text-muted)]">
                {t.restDhikr}
              </p>
            )}
          </div>
        </div>
      ) : (
        <div className="relative overflow-hidden rounded-[22px] border border-[var(--border)] bg-[var(--bg-card)] p-4">
          <div aria-hidden="true" className={`pointer-events-none absolute -right-16 -top-24 h-52 w-52 rounded-full blur-3xl ${
            currentPrayer.key === "fajr" ? "bg-sky-300/10" :
            currentPrayer.key === "zuhur" ? "bg-amber-200/10" :
            currentPrayer.key === "asr" ? "bg-orange-300/10" :
            currentPrayer.key === "maghrib" ? "bg-rose-300/10" : "bg-indigo-300/10"
          }`} />
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.timingTier(tier.label)}
              </span>
              <h2 className="font-editorial mt-0.5 text-4xl leading-[1.15]">
                {currentName}
              </h2>
            </div>
            <span
              className="ltr-num rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[10.5px] font-semibold text-[var(--accent)]"
            >
              {isCurrentDone ? t.loggedBadge : currentPrayer.time}
            </span>
          </div>

          {/* Sun Arc */}
          <div className="relative my-1.5 h-[90px] w-full" dir="ltr">
            <svg viewBox="0 0 320 84" className="h-full w-full">
              <path
                d="M 18 70 Q 160 4 302 70"
                fill="none"
                stroke="var(--border)"
                strokeWidth="1"
              />
              <path d="M 18 70 Q 160 4 302 70" fill="none" stroke="var(--text-dim)" strokeOpacity=".56" strokeWidth="1.5" strokeDasharray="3 5" />
              <path d="M 18 70 Q 160 4 302 70" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset={100 - progressPct} />
              <path d="M 18 70 H 302" fill="none" stroke="var(--border-strong)" strokeWidth="1" />
              <circle className="animate-breathe" cx={x} cy={y} r="13" fill="var(--accent-glow)" />
              <circle cx={x} cy={y} r="10" fill="var(--accent-soft)" />
              <circle cx={x} cy={y} r="5" fill="var(--accent)" />
              <text
                x="18"
                y="82"
                textAnchor="start"
                fill="var(--text-dim)"
                fontFamily="var(--font-mono), monospace"
                fontSize="9"
              >
                {currentPrayer.time} · {currentName}
              </text>
              <text
                x="302"
                y="82"
                textAnchor="end"
                fill="var(--text-dim)"
                fontFamily="var(--font-mono), monospace"
                fontSize="9"
              >
                {nextPrayer.time} · {nextName}
              </text>
            </svg>
          </div>

          <div className="flex items-center justify-between gap-2 text-[11.5px] text-[var(--text-muted)]">
            <span>
              {currentPrayer.key === "fajr"
                ? `${sunrise} · ${t.sunriseIn(sunriseCountdownMinutes)}`
                : isCurrentDone
                ? `${t.nextLabel}: ${nextName} (${nextPrayer.time})`
                : t.windowEndsIn(minutesRemaining)}
            </span>
            <span className="font-mono-num text-[9px] text-[var(--text-dim)]">
              {t.prayedToday(Object.values(todayStatus).filter((st) => st === "done-solo" || st === "done-jamaah").length)}
            </span>
          </div>
          <div className="mt-2 border-t border-[var(--border)] pt-2 font-mono-num text-[9px] tracking-wide text-[var(--text-dim)]">
            {t.calculationAuthority(calculationAuthority, cityLabel)}
          </div>
        </div>
      )}

      {!restMode && (
        <button
          type="button"
          onClick={onLockInClick}
          className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)] transition hover:opacity-95"
        >
          <Lock className="h-4 w-4" />
          <span>{isCurrentDone ? `${t.retest} (${currentName})` : `${t.lockIn} · ${currentName}`}</span>
        </button>
      )}

      {/* 5-Prayer Icon Strip */}
      <div className="grid grid-cols-5 gap-1.5">
        {schedule.map((item, idx) => {
          const st = todayStatus[item.key];
          const done = st.startsWith("done");
          const current = idx === currentIdx && !restMode;
          return (
            <button
              type="button"
              onClick={() => onPrayerTileClick(idx)}
              aria-label={`${getSlotName(idx, item.key)} · ${item.time}`}
              key={item.key}
              className={`flex flex-col items-center gap-1 rounded-2xl border px-1 py-2 text-center ${
                restMode
                  ? "border-[var(--border-strong)] bg-[var(--bg-card)] opacity-80"
                    : current
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : done
                        ? "border-[var(--border)] bg-[var(--bg-card)]"
                      : "border-[var(--border)] bg-[var(--bg-card)]"
              }`}
            >
              <span
                className={
                  current
                      ? "text-[var(--accent)]"
                      : "text-[var(--text-muted)]"
                }
              >
                <PrayerIcon prayerKey={item.key} className="h-3.5 w-3.5" />
              </span>
              <span className="w-full truncate text-[10px] font-semibold">
                {getSlotName(idx, item.key)}
              </span>
              <span className="ltr-num font-mono-num text-[9.5px] text-[var(--text-dim)]">
                {item.time}
              </span>
              {done && <span aria-label={t.prayed} className="h-1 w-1 rounded-full bg-[var(--success)]" />}
            </button>
          );
        })}
      </div>

      {/* Nearby Mosque Card */}
      <button
        type="button"
        onClick={onOpenMosques}
        className={`flex min-h-12 w-full items-center justify-between gap-2.5 rounded-2xl border p-3 text-start transition ${
          jumuahActive
            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
            : "border-[var(--border)] bg-[var(--bg-card)] hover:border-[var(--border-strong)]"
        }`}
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
            <MapPin className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5 text-xs font-bold">
              <span className="truncate">
                {nearestMosque?.name ?? t.mosqueSheetTitle}
              </span>
              {jumuahActive && (
                <span className="rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-1.5 py-0.5 font-mono-num text-[9px] text-[var(--accent)]">
                  {names.jumuah}
                </span>
              )}
            </div>
            <div className="ltr-num truncate text-[11px] text-[var(--text-muted)]">
              {nearestMosque
                ? `${nearestMosque.distanceMeters}m · ${t.walkMin(nearestMosque.walkMinutes)}`
                : t.openMapsSearch}
            </div>
          </div>
        </div>
        <span className="flex shrink-0 items-center gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono-num text-[9px] text-[var(--text-muted)]">
          <span>{t.qiblaTab}</span><span>·</span><span>{t.distanceToMakkah(qiblaDistanceKm)}</span>
        </span>
      </button>

      <button
        type="button"
        onClick={onDemoClick}
        className="flex min-h-10 w-full items-center justify-between gap-2.5 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-3 py-2 text-start transition hover:border-[var(--border-strong)]"
      >
        <div className="min-w-0">
          <div className="text-xs font-bold text-[var(--text)]">
            {t.demoTitle(primaryTrap)}
          </div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {t.demoSub}
          </div>
        </div>
        <span className="shrink-0 whitespace-nowrap rounded-full border border-[var(--accent-glow)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-num text-[10.5px] font-semibold text-[var(--accent)]">
          {t.demoCta}
        </span>
      </button>
    </div>
  );
}
