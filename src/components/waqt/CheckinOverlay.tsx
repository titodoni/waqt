"use client";

import { useState } from "react";
import { Check } from "lucide-react";
import { DICTIONARY, Locale, PrayerKey } from "@/lib/i18n";
import {
  calculateFocusScore,
  GenderMode,
  getPlaceBonus,
  PrayerFormat,
  PrayerPlace,
  ScoreBreakdown,
} from "@/lib/islamic";

interface CheckinOverlayProps {
  lang: Locale;
  prayerKey: PrayerKey;
  prayerName: string;
  gender: GenderMode;
  snoozeCount: number;
  onLogPrayer: (
    format: PrayerFormat,
    place: PrayerPlace,
    breakdown: ScoreBreakdown
  ) => void;
  onSnoozeMore: () => void;
  onGoToStats: () => void;
  onGoToNow: () => void;
}

export function CheckinOverlay({
  lang,
  prayerKey,
  prayerName,
  gender,
  snoozeCount,
  onLogPrayer,
  onSnoozeMore,
  onGoToStats,
  onGoToNow,
}: CheckinOverlayProps) {
  const [format, setFormat] = useState<PrayerFormat>("jamaah");
  const [place, setPlace] = useState<PrayerPlace>(
    gender === "sister" ? "home" : "masjid"
  );
  const [submitted, setSubmitted] = useState<ScoreBreakdown | null>(null);

  const t = DICTIONARY[lang];
  const calc = calculateFocusScore({
    snoozeCount,
    format,
    place,
    gender,
    prayerKey,
  });

  const homeBonus = getPlaceBonus(gender, "home");
  const masjidBonus = getPlaceBonus(gender, "masjid");

  return (
    <div className="no-scrollbar absolute inset-0 z-30 flex flex-col overflow-y-auto bg-[var(--bg-phone)] px-5 pb-6 pt-12 animate-fade-up">
      {submitted ? (
        <div className="flex flex-1 flex-col justify-between pt-5 text-center">
          <div>
            <div className="relative mx-auto mb-5 h-20 w-20 rounded-full border border-[var(--accent-glow)] bg-[radial-gradient(circle_at_35%_35%,var(--accent),transparent_72%)]">
              <div className="absolute inset-3.5 rounded-full border border-[var(--border-strong)]" />
            </div>
            <span className="inline-flex rounded-full border border-[var(--success)]/30 bg-[var(--success-soft)] px-3 py-1 font-mono-num text-[11px] text-[var(--success)]">
              {prayerName} · {format === "jamaah" ? t.jamaahLabel : t.soloLabel} ·{" "}
              {place === "masjid" ? t.masjidPlace : t.homePlace}
            </span>
            <h2 className="font-editorial mt-3.5 text-4xl">{t.lanternLit}</h2>
            <div className="ltr-num mt-2 font-mono-num text-3xl font-bold text-[var(--accent)]">
              +{submitted.total}
            </div>
            <p className="mx-auto mt-3 max-w-[260px] text-xs leading-relaxed text-[var(--text-muted)]">
              {t.privateNote}
            </p>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={onGoToStats}
              className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
            >
              {t.viewStatsBtn}
            </button>
            <button
              type="button"
              onClick={onGoToNow}
              className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-pill)] py-3 text-xs font-semibold"
            >
              {t.backToNowBtn}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-between gap-2">
            <span className="ltr-num rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[10.5px] font-semibold text-[var(--accent)]">
              {calc.tierLabel} · +{calc.base}
            </span>
            <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.checkInTag}
            </span>
          </div>

          <h2 className="font-editorial mt-3 text-3xl">
            {t.didYouPray(prayerName)}
          </h2>
          <p className="mt-0.5 text-xs text-[var(--text-muted)]">
            {t.privateReflectionSub}
          </p>

          <div className="mt-3.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.formatLabel}
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setFormat("solo")}
              className={`min-h-12 rounded-2xl border p-3 text-start transition ${
                format === "solo"
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--bg-card)]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{t.soloLabel}</span>
                <span className="ltr-num font-mono-num text-[11px]">×1.0</span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                {t.soloSub}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setFormat("jamaah")}
              className={`min-h-12 rounded-2xl border p-3 text-start transition ${
                format === "jamaah"
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--bg-card)]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{t.jamaahLabel}</span>
                <span className="ltr-num font-mono-num text-[11px] text-[var(--accent)]">
                  ×2.7
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                {t.jamaahBoostSub}
              </div>
            </button>
          </div>

          <div className="mt-3.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.placeLabel}
          </div>
          <div className="mt-1.5 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setPlace("home")}
              className={`min-h-12 rounded-2xl border p-3 text-start transition ${
                place === "home"
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--bg-card)]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{t.homePlace}</span>
                <span className="ltr-num font-mono-num text-[11px]">
                  +{homeBonus}
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                {gender === "sister" ? t.sisterHomeSub : t.quietSpaceSub}
              </div>
            </button>
            <button
              type="button"
              onClick={() => setPlace("masjid")}
              className={`min-h-12 rounded-2xl border p-3 text-start transition ${
                place === "masjid"
                  ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                  : "border-[var(--border)] bg-[var(--bg-card)]"
              }`}
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span>{t.masjidPlace}</span>
                <span className="ltr-num font-mono-num text-[11px]">
                  +{masjidBonus}
                </span>
              </div>
              <div className="mt-0.5 text-[10.5px] text-[var(--text-muted)]">
                {gender === "brother" ? t.brotherMasjidSub : t.houseOfAllahSub}
              </div>
            </button>
          </div>

          {/* Score Breakdown */}
          <div className="mt-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
            <div className="flex justify-between text-[11.5px] text-[var(--text-muted)]">
              <span>{t.timingLine(calc.tierLabel)}</span>
              <span className="ltr-num font-mono-num">+{calc.base}</span>
            </div>
            <div className="mt-1 flex justify-between text-[11.5px] text-[var(--text-muted)]">
              <span>
                {format === "jamaah" ? t.multJamaahLine : t.multSoloLine}
              </span>
              <span className="ltr-num font-mono-num">
                × {calc.multiplier.toFixed(1)} = {calc.baseMultiplied}
              </span>
            </div>
            <div className="mt-1 flex justify-between text-[11.5px] text-[var(--text-muted)]">
              <span>
                {place === "masjid" ? t.masjidPlace : t.homePlace}
              </span>
              <span className="ltr-num font-mono-num">+{calc.placeBonus}</span>
            </div>
            {calc.nightGuardBonus > 0 && (
              <div className="mt-1 flex justify-between text-[11.5px] text-[var(--text-muted)]">
                <span>{t.nightGuardLine}</span>
                <span className="ltr-num font-mono-num">
                  +{calc.nightGuardBonus}
                </span>
              </div>
            )}
            <div className="mt-2.5 flex items-baseline justify-between border-t border-[var(--border)] pt-2.5">
              <span className="text-xs font-bold">{t.focusTotalLine}</span>
              <span className="ltr-num font-mono-num text-xl font-bold text-[var(--accent)]">
                +{calc.total}
              </span>
            </div>
          </div>

          <div className="mt-auto flex flex-col gap-2 pt-3">
            <button
              type="button"
              onClick={() => {
                setSubmitted(calc);
                onLogPrayer(format, place, calc);
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
            >
              <Check className="h-4 w-4" />
              <span>{t.logPrayer}</span>
            </button>
            <button
              type="button"
              onClick={onSnoozeMore}
              className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-pill)] py-2.5 text-xs font-semibold text-[var(--text-muted)]"
            >
              {t.notYetSnooze}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
