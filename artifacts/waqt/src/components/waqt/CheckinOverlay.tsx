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

const DHIKR: Record<Locale, { istighfar: string; salam: string; noNewPoints: string }> = {
  en: { istighfar: "Astaghfirullah", salam: "Allahumma anta as-Salam", noNewPoints: "Already logged — details updated, no new points added." },
  id: { istighfar: "Astaghfirullah", salam: "Allahumma antas-Salam", noNewPoints: "Sudah tercatat — detail diperbarui, tanpa poin baru." },
  ms: { istighfar: "Astaghfirullah", salam: "Allahumma antas-Salam", noNewPoints: "Sudah dicatat — butiran dikemas kini, tiada mata baharu." },
  ar: { istighfar: "أَسْتَغْفِرُ اللَّهَ", salam: "اللَّهُمَّ أَنْتَ السَّلَامُ", noNewPoints: "مسجّلة مسبقًا — حُدّثت التفاصيل دون إضافة نقاط جديدة." },
};

interface CheckinOverlayProps {
  lang: Locale;
  prayerKey: PrayerKey;
  prayerName: string;
  gender: GenderMode;
  snoozeCount: number;
  alreadyLogged?: boolean;
  jumuahActive?: boolean;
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
  alreadyLogged: previouslyLogged = false,
  jumuahActive = false,
  onLogPrayer,
  onSnoozeMore,
  onGoToStats,
  onGoToNow,
}: CheckinOverlayProps) {
  // Keep the entry state: saving updates the parent's status before this summary renders.
  const [alreadyLogged] = useState(previouslyLogged);
  const [format, setFormat] = useState<PrayerFormat>(gender === "brother" ? "jamaah" : "solo");
  const [place, setPlace] = useState<PrayerPlace>(
    gender === "sister" ? "home" : "masjid"
  );
  const [submitted, setSubmitted] = useState<ScoreBreakdown | null>(null);
  const [dhikrCount, setDhikrCount] = useState(0);

  const t = DICTIONARY[lang];
  const d = DHIKR[lang];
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
    <div className="no-scrollbar absolute inset-0 z-30 flex flex-col overflow-y-auto bg-[var(--bg-phone)] px-5 pb-6 pt-4 md:pt-12 animate-fade-up">
      {submitted ? (
        <div className="flex flex-1 flex-col justify-between pt-5 text-center">
          <div>
            <div data-testid="img-siraj" className="relative mx-auto mb-5 h-24 w-24">
              <div aria-hidden="true" className="siraj-halo absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--accent-glow)_0%,var(--accent-soft)_45%,transparent_72%)] blur-md" />
            <svg viewBox="0 0 80 80" className="relative h-24 w-24 text-[var(--accent)]" role="img" aria-label={t.lanternLit}>
              <path d="M28 21h24l-3 8v27l7 7H24l7-7V29z" fill="none" stroke="currentColor" strokeWidth="1.5" />
              <path d="M31 29h18v25H31z" fill="currentColor" opacity=".18" />
              <path className="siraj-flame" d="M40 34c-7 8-4 15 0 17 5-4 7-10 0-17z" fill="currentColor" opacity=".95" />
              <path d="M34 18c0-5 12-5 12 0M23 63h34" fill="none" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            </div>
            <span className="inline-flex rounded-full border border-[var(--success)]/30 bg-[var(--success-soft)] px-3 py-1 font-mono-num text-[11px] text-[var(--success)]">
              {prayerName} · {format === "jamaah" ? t.jamaahLabel : t.soloLabel} ·{" "}
              {place === "masjid" ? t.masjidPlace : t.homePlace}
            </span>
            <h2 className="font-editorial mt-3.5 text-4xl">{alreadyLogged ? t.checkinUpdated : t.lanternLit}</h2>
            <p className="mt-2 text-sm font-medium text-[var(--accent)]">
              {t.timingTier(calc.tierLabel)} · {format === "jamaah" ? t.jamaahLabel : t.soloLabel} · {place === "masjid" ? t.masjidPlace : t.homePlace}
              {jumuahActive && prayerKey === "zuhur" && gender === "brother" ? ` · ${t.jumuahName}` : ""}
            </p>
            <button type="button" data-testid="button-dhikr-counter" lang={lang} onClick={() => setDhikrCount((n) => Math.min(3, n + 1))} className={`mt-4 min-h-11 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-4 text-xs font-semibold ${lang === "ar" ? "font-arabic text-sm" : ""}`}>
              {dhikrCount < 3 ? <><span>{d.istighfar} ×3</span> <span className="ltr-num font-mono-num">· {dhikrCount}/3</span></> : d.salam}
            </button>
            <p className="mx-auto mt-3 max-w-[260px] text-xs leading-relaxed text-[var(--text-muted)]">
              {t.privateNote}
            </p>
            <details className="mt-4 text-start">
              <summary className="cursor-pointer py-2 text-xs font-semibold text-[var(--text-muted)]">{t.details}</summary>
              {alreadyLogged ? (
                <p data-testid="text-checkin-no-points" className="mt-2 text-xs text-[var(--text-muted)]">{d.noNewPoints}</p>
              ) : (
              <p data-testid="text-checkin-points" className="mt-2 text-xs text-[var(--text-muted)]">{t.timingLine(t.timingTier(calc.tierLabel))} · +{submitted.base} · {t.multJamaahLine} × {submitted.multiplier.toFixed(1)} · {t.focusTotalLine}: {submitted.total}</p>
              )}
            </details>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              data-testid="button-checkin-stats"
              onClick={onGoToStats}
              className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
            >
              {t.viewStatsBtn}
            </button>
            <button
              type="button"
              data-testid="button-checkin-now"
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
            <span className="rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[10.5px] font-semibold text-[var(--accent)]">{t.timingTier(calc.tierLabel)}</span>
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
          <details className="mt-3.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
            <summary className="cursor-pointer text-xs font-semibold text-[var(--text-muted)]">{t.details}</summary>
            {alreadyLogged ? (
              <p className="mt-2 text-xs text-[var(--text-muted)]">{d.noNewPoints}</p>
            ) : (
            <>
            <div className="flex justify-between text-[11.5px] text-[var(--text-muted)]">
            <span>{t.timingLine(t.timingTier(calc.tierLabel))}</span>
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
            </>
            )}
          </details>

          <div className="mt-auto flex flex-col gap-2 pt-3">
            <button
              type="button"
              data-testid="button-checkin-submit"
              onClick={() => {
                setSubmitted(calc);
                onLogPrayer(format, place, calc);
              }}
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
            >
              <Check className="h-4 w-4" />
              <span>{t.ivePrayedCheckIn}</span>
            </button>
            <button
              type="button"
              data-testid="button-checkin-snooze"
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
