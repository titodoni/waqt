"use client";

import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Check,
  Flame,
  Lock,
  MapPin,
  RotateCcw,
} from "lucide-react";
import {
  DICTIONARY,
  KHUSHU_SCRIPTURES,
  Locale,
  PRAYER_NAMES,
  PrayerKey,
  TAKEOVER_SCRIPTURES,
} from "@/lib/i18n";
import { LANDING_COPY } from "@/lib/landing-copy";

const PREVIEW_AUTHORITY: Record<Locale, string> = {
  en: "KEMENAG · Jakarta",
  id: "KEMENAG · Jakarta",
  ms: "JAKIM · Kuala Lumpur",
  ar: "أم القرى · مكة",
};

const PRAYER_TIMERS: Record<PrayerKey, string> = {
  fajr: "00:38:15",
  zuhur: "00:14:22",
  asr: "00:46:10",
  maghrib: "00:08:45",
  isha: "01:12:30",
};

const HOLD_DURATION_MS = 5000;

interface InteractiveHeroPhoneProps {
  lang: Locale;
}

export function InteractiveHeroPhone({ lang }: InteractiveHeroPhoneProps) {
  const t = DICTIONARY[lang];
  const copy = LANDING_COPY[lang].hero;
  const prayers = PRAYER_NAMES[lang];

  const [activePrayer, setActivePrayer] = useState<PrayerKey>("zuhur");
  const [mode, setMode] = useState<"window" | "khushu" | "snoozed">("window");
  const [prayedCount, setPrayedCount] = useState(2);
  const [prayedToast, setPrayedToast] = useState(false);

  // Hold-to-snooze state
  const [holdProgress, setHoldProgress] = useState(0); // 0..1
  const [isHolding, setIsHolding] = useState(false);
  const [earlyReleaseMsg, setEarlyReleaseMsg] = useState(false);

  // Khushu countdown state (in seconds, starting at 10:00)
  const [khushuSec, setKhushuSec] = useState(600);

  const holdRafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);

  useEffect(() => {
    if (mode !== "khushu") return;
    const id = window.setInterval(() => {
      setKhushuSec((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [mode]);

  useEffect(() => {
    return () => {
      if (holdRafRef.current) cancelAnimationFrame(holdRafRef.current);
    };
  }, []);

  function startHold() {
    if (mode !== "window") return;
    setEarlyReleaseMsg(false);
    setIsHolding(true);
    holdStartRef.current = performance.now();

    const tick = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(1, elapsed / HOLD_DURATION_MS);
      setHoldProgress(pct);
      if (pct >= 1) {
        setIsHolding(false);
        setHoldProgress(0);
        setMode("snoozed");
        return;
      }
      holdRafRef.current = requestAnimationFrame(tick);
    };

    holdRafRef.current = requestAnimationFrame(tick);
  }

  function cancelHold() {
    if (!isHolding) return;
    if (holdRafRef.current) cancelAnimationFrame(holdRafRef.current);
    const wasPartial = holdProgress > 0.06 && holdProgress < 1;
    setIsHolding(false);
    setHoldProgress(0);
    if (wasPartial) {
      setEarlyReleaseMsg(true);
    }
  }

  function enterPrayer() {
    setEarlyReleaseMsg(false);
    setKhushuSec(600);
    setMode("khushu");
  }

  function completePrayer() {
    setPrayedCount((c) => Math.min(5, c + 1));
    setMode("window");
    setPrayedToast(true);
    window.setTimeout(() => setPrayedToast(false), 3200);
  }

  const verse =
    activePrayer === "zuhur"
      ? TAKEOVER_SCRIPTURES.regular[0]
      : TAKEOVER_SCRIPTURES.regular[1];
  const khushuVerse = KHUSHU_SCRIPTURES[0];

  const prayerKeys: PrayerKey[] = ["fajr", "zuhur", "asr", "maghrib", "isha"];
  const remainingHoldSec = Math.max(
    0.1,
    ((1 - holdProgress) * HOLD_DURATION_MS) / 1000
  ).toFixed(1);

  const khushuFormatted = `${String(Math.floor(khushuSec / 60)).padStart(2, "0")}:${String(
    khushuSec % 60
  ).padStart(2, "0")}`;

  return (
    <div className="mx-auto w-full max-w-[372px]">
      <div className="relative overflow-hidden rounded-[38px] border border-[var(--border-strong)] bg-[var(--bg-phone)] p-5 shadow-2xl">
        {/* Warm sanctuary lantern halo */}
        <div className="pointer-events-none absolute -top-20 left-1/2 h-52 w-52 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />

        {/* Top status bar inside device */}
        <div className="relative flex items-center justify-between gap-2">
          <span
            dir="ltr"
            className="inline-block font-editorial text-2xl leading-none tracking-tight text-[var(--text)]"
          >
            waqt<span className="text-[var(--accent)]">.</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-num text-[10.5px] text-[var(--text-muted)]">
            <MapPin className="h-3 w-3 text-[var(--accent)]" />
            {PREVIEW_AUTHORITY[lang]}
          </span>
        </div>

        {/* Mode: Active Prayer Window */}
        {mode === "window" && (
          <div className="relative mt-4 animate-fade-up">
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
              <div className="flex items-center justify-between gap-2 font-mono-num text-[10.5px]">
                <span className="rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-0.5 font-medium text-[var(--accent)]">
                  {prayers[activePrayer]}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                  <span className="ltr-num">{prayedCount}/5</span>
                </span>
              </div>

              <div className="mt-3 text-center">
                <div className="text-[10.5px] font-medium uppercase tracking-wider text-[var(--text-muted)]">
                  {prayers[activePrayer]} {copy.endsIn}
                </div>
                <div className="ltr-num mt-1 font-editorial text-[2.65rem] leading-none tracking-tight text-[var(--text)]">
                  {PRAYER_TIMERS[activePrayer]}
                </div>
              </div>

              {/* Interactive Prayer Switcher */}
              <div
                role="tablist"
                aria-label="Prayer windows"
                className="mt-4 grid grid-cols-5 gap-1"
              >
                {prayerKeys.map((key) => {
                  const selected = activePrayer === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => {
                        setActivePrayer(key);
                        setEarlyReleaseMsg(false);
                      }}
                      className={`rounded-xl border py-1.5 text-center text-[10px] font-medium transition cursor-pointer ${
                        selected
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg-phone)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                      }`}
                    >
                      {prayers[key]}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Verse Card */}
            <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-right text-[15px] leading-[1.85] text-[var(--text)]"
              >
                {verse.ar}
              </p>
              {lang !== "ar" && (
                <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
                  {verse.tr[lang]}
                </p>
              )}
              <div className="mt-2 flex items-center justify-between gap-2 font-mono-num text-[10px] text-[var(--accent)]">
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3 w-3" />
                  <span>{verse.cite}</span>
                </span>
                <span className="text-[var(--text-dim)]">QuranEnc.com</span>
              </div>
            </div>

            {/* Prayed Confirmation Toast or Early Release Gentle Reflection */}
            {prayedToast && (
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-[var(--success)]/30 bg-[var(--success-soft)] px-3 py-2 text-[11px] font-medium text-[var(--success)] animate-fade-up">
                <Check className="h-3.5 w-3.5 shrink-0" />
                <span>{copy.prayedToast}</span>
              </div>
            )}

            {earlyReleaseMsg && !prayedToast && (
              <div className="mt-3 rounded-xl border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3 py-2 text-center text-[11px] font-medium text-[var(--accent)] animate-fade-up">
                {copy.releasedEarly}
              </div>
            )}

            {/* Interactive Action Buttons */}
            <div className="mt-3.5 grid gap-2">
              <button
                type="button"
                onClick={enterPrayer}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-95 active:scale-[0.99]"
              >
                <Lock className="h-3.5 w-3.5" />
                <span>{t.lockIn}</span>
              </button>

              <button
                type="button"
                onPointerDown={startHold}
                onPointerUp={cancelHold}
                onPointerLeave={cancelHold}
                onPointerCancel={cancelHold}
                onKeyDown={(e) => {
                  if ((e.key === " " || e.key === "Enter") && !e.repeat) {
                    e.preventDefault();
                    startHold();
                  }
                }}
                onKeyUp={(e) => {
                  if (e.key === " " || e.key === "Enter") {
                    e.preventDefault();
                    cancelHold();
                  }
                }}
                className="relative flex min-h-11 w-full cursor-pointer select-none items-center justify-center overflow-hidden rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 start-0 bg-[var(--accent-soft)] transition-none"
                  style={{ width: `${holdProgress * 100}%` }}
                />
                <span className="relative z-10">
                  {isHolding
                    ? `${copy.holdProgress} (${remainingHoldSec}s)…`
                    : copy.holdPrompt}
                </span>
              </button>
            </div>
          </div>
        )}

        {/* Mode: Khushu Active */}
        {mode === "khushu" && (
          <div className="relative mt-5 flex flex-col items-center py-4 text-center animate-fade-up">
            <div className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-[var(--accent)] bg-[var(--bg-card)] shadow-[0_0_40px_var(--accent-soft)]">
              <div className="animate-breathe flex flex-col items-center">
                <Flame className="mb-2 h-6 w-6 text-[var(--accent)]" />
                <div className="ltr-num font-editorial text-4xl leading-none text-[var(--text)]">
                  {khushuFormatted}
                </div>
                <span className="mt-1.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  {copy.khushuTitle}
                </span>
              </div>
            </div>

            <p className="mt-4 max-w-[260px] text-xs leading-relaxed text-[var(--text-muted)]">
              {copy.khushuSub}
            </p>

            <div className="mt-4 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3 text-center">
              <p
                dir="rtl"
                lang="ar"
                className="font-arabic text-sm leading-[1.85] text-[var(--text)]"
              >
                {khushuVerse.ar}
              </p>
              <span className="mt-1 inline-block font-mono-num text-[10px] text-[var(--accent)]">
                {khushuVerse.cite}
              </span>
            </div>

            <div className="mt-4 grid w-full gap-2">
              <button
                type="button"
                onClick={completePrayer}
                className="flex min-h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-95"
              >
                <Check className="h-3.5 w-3.5" />
                <span>{copy.ivePrayed}</span>
              </button>
              <button
                type="button"
                onClick={() => setMode("window")}
                className="flex min-h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[var(--border)] py-2 text-xs font-medium text-[var(--text-muted)] transition hover:text-[var(--text)]"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{copy.resetDemo}</span>
              </button>
            </div>
          </div>
        )}

        {/* Mode: Snoozed */}
        {mode === "snoozed" && (
          <div className="relative mt-6 flex flex-col items-center py-8 text-center animate-fade-up">
            <div className="flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] text-[var(--accent)]">
              <RotateCcw className="h-6 w-6" />
            </div>
            <h3 className="font-editorial mt-4 text-3xl text-[var(--text)]">
              {copy.snoozedTitle}
            </h3>
            <p className="mt-2 max-w-[250px] text-xs leading-relaxed text-[var(--text-muted)]">
              {copy.snoozedSub}
            </p>
            <button
              type="button"
              onClick={() => setMode("window")}
              className="mt-6 inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              <RotateCcw className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>{copy.resetDemo}</span>
            </button>
          </div>
        )}
      </div>

      {/* Subtle interactive caption below phone */}
      <p className="mt-3 text-center font-mono-num text-[11px] text-[var(--text-muted)]">
        {copy.interactiveHint}
      </p>
    </div>
  );
}
