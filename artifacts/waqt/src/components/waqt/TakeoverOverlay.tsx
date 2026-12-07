"use client";

import { useEffect, useRef, useState } from "react";
import { BellOff, BookOpen, Lock, MapPin } from "lucide-react";
import { DICTIONARY, Locale, TAKEOVER_SCRIPTURES } from "@/lib/i18n";
import { getTimingTier, MosqueItem } from "@/lib/islamic";

interface TakeoverOverlayProps {
  lang: Locale;
  prayerName: string;
  jumuahActive: boolean;
  primaryTrap: string;
  snoozeCount: number;
  minutesRemaining: number;
  selectedMinutes: number;
  nearestMosque: MosqueItem | null;
  mosqueRadius: 500 | 1000;
  onSelectMinutes: (m: number) => void;
  onLockIn: () => void;
  onSnoozeWithReason: (reason: string) => void;
  onOpenMosques: () => void;
  onToast: (msg: string) => void;
}

const HOLD_MS = 5000;

export function TakeoverOverlay({
  lang,
  prayerName,
  jumuahActive,
  primaryTrap,
  snoozeCount,
  minutesRemaining,
  selectedMinutes,
  nearestMosque,
  mosqueRadius,
  onSelectMinutes,
  onLockIn,
  onSnoozeWithReason,
  onOpenMosques,
  onToast,
}: TakeoverOverlayProps) {
  const [verseIdx, setVerseIdx] = useState(0);
  const [holdPct, setHoldPct] = useState(0);
  const [holdRemaining, setHoldRemaining] = useState<string | null>(null);
  const [holdPhase, setHoldPhase] = useState(0);
  const [reasonOpen, setReasonOpen] = useState(false);
  const [shaking, setShaking] = useState(false);

  const rafRef = useRef<number | null>(null);
  const holdStartRef = useRef<number>(0);
  const holdDoneRef = useRef<boolean>(false);
  const lastPhaseRef = useRef(0);

  useEffect(() => {
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  useEffect(() => {
    if (!reasonOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setReasonOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [reasonOpen]);

  const t = DICTIONARY[lang];
  const tier = getTimingTier(snoozeCount);
  const durations = jumuahActive ? [15, 30, 45, 60] : [5, 10, 15, 20, 30];
  const activeMinutes = durations.includes(selectedMinutes)
    ? selectedMinutes
    : jumuahActive
      ? 45
      : 10;

  const versePool = jumuahActive
    ? TAKEOVER_SCRIPTURES.jumuah
    : TAKEOVER_SCRIPTURES.regular;
  const verse = versePool[verseIdx % versePool.length];

  function triggerBounce() {
    setShaking(false);
    requestAnimationFrame(() => setShaking(true));
    onToast(t.feedLockedToast);
  }

  function startHold() {
    holdDoneRef.current = false;
    holdStartRef.current = performance.now();
    lastPhaseRef.current = 0;

    const step = (now: number) => {
      const elapsed = now - holdStartRef.current;
      const pct = Math.min(100, (elapsed / HOLD_MS) * 100);
      const rem = Math.max(0, (HOLD_MS - elapsed) / 1000).toFixed(1);
      const phase = elapsed < 2000 ? 1 : elapsed < 4000 ? 2 : 3;
      if (phase !== lastPhaseRef.current) {
        lastPhaseRef.current = phase;
        setHoldPhase(phase);
        navigator.vibrate?.(12);
      }
      setHoldPct(pct);
      setHoldRemaining(rem);

      if (pct >= 100) {
        holdDoneRef.current = true;
        setHoldPct(0);
        setHoldRemaining(null);
        setReasonOpen(true);
        return;
      }
      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }

  function cancelHold() {
    if (holdDoneRef.current) return;
    if (rafRef.current) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
      const elapsed = performance.now() - holdStartRef.current;
      setHoldPct(0);
      setHoldRemaining(null);
      if (elapsed > 180) {
        onToast(t.holdFullToast);
      }
    }
  }

  return (
    <div
      className={`no-scrollbar absolute inset-0 z-30 flex flex-col overflow-y-auto bg-[var(--bg-phone)] px-5 pb-6 pt-4 md:pt-12 animate-fade-up ${
        shaking ? "animate-shake" : ""
      }`}
      onAnimationEnd={() => setShaking(false)}
    >
      <div className="pointer-events-none absolute -top-16 left-1/2 h-64 w-64 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />

      {/* Top Lock Badges */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[10px] font-semibold text-[var(--accent)]">
          <Lock className="h-3 w-3" />
          <span>{t.takeoverLocked}</span>
        </span>
        <span className="ltr-num rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono-num text-[10.5px] text-[var(--text-muted)]">
          {t.timingTier(tier.label)} · {minutesRemaining}m
        </span>
      </div>

      {/* Main Content */}
      <div className="relative z-10 mt-4 flex flex-1 flex-col">
        <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {t.takeoverTimeFor}
        </div>
        <h1 className="font-editorial mt-1 text-5xl leading-[1.15]">
          {prayerName}
        </h1>
        <p className="mt-2.5 text-sm font-medium leading-relaxed">
          {t.takeoverCopy(primaryTrap, activeMinutes)}
        </p>

        {/* Curated Arabic Quran / Hadith */}
        <div className="mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
          <p
            dir="rtl"
            lang="ar"
            className="font-arabic text-right text-lg leading-[1.9]"
          >
            {verse.ar}
          </p>
          {lang !== "ar" && (
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
              {verse.tr[lang]}
            </p>
          )}
          <div className="mt-2 flex items-center justify-between font-mono-num text-[10px] text-[var(--accent)]">
            <span className="inline-flex items-center gap-1.5">
              <BookOpen className="h-3 w-3" />
              <span>{verse.cite}</span>
            </span>
            {versePool.length > 1 && (
              <button
                type="button"
                onClick={() => setVerseIdx((i) => i + 1)}
                className="min-h-8 px-1 text-[var(--text-muted)] hover:text-[var(--text)]"
              >
                {t.nextVerse}
              </button>
            )}
          </div>
        </div>

        {/* Nearest Mosque Link */}
        <button
          type="button"
          onClick={onOpenMosques}
          className="mt-2.5 inline-flex min-h-9 items-center gap-1.5 text-start text-xs font-semibold text-[var(--accent)]"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0" />
          <span>
            {nearestMosque
              ? `${nearestMosque.name} · ${nearestMosque.distanceMeters}m (${t.walkMin(nearestMosque.walkMinutes)})`
              : t.mosqueSheetTitle}{" "}
            · {mosqueRadius === 1000 ? "1 km" : "500m"} {t.nearbyListHint}
          </span>
        </button>

        {/* Duration Selector */}
        <div className="mt-2.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {t.takeoverDur}
        </div>
        <div className="mt-2 flex flex-wrap gap-1.5">
          {durations.map((mins) => (
            <button
              key={mins}
              type="button"
              onClick={() => onSelectMinutes(mins)}
              className={`min-h-10 min-w-[54px] flex-1 rounded-xl border py-2 font-mono-num text-xs font-semibold transition ${
                activeMinutes === mins
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)]"
              }`}
            >
              {mins}m
            </button>
          ))}
        </div>

        {/* CTAs */}
        <div className="mt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={onLockIn}
            className="flex min-h-12 w-full items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
          >
            <Lock className="h-4 w-4" />
            <span>
              {t.lockIn} ({activeMinutes}m)
            </span>
          </button>

          <button
            type="button"
            aria-label={t.holdSnooze}
            onMouseDown={startHold}
            onMouseUp={cancelHold}
            onMouseLeave={cancelHold}
            onTouchStart={() => {
              startHold();
            }}
            onTouchEnd={cancelHold}
            onTouchCancel={cancelHold}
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
            className="relative min-h-12 w-full touch-none select-none overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] py-3 text-center text-xs font-semibold text-[var(--text-muted)]"
          >
            <span
              role="progressbar"
              aria-label={t.holdSnooze}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(holdPct)}
              className="pointer-events-none absolute inset-y-0 start-0 border-e-2 border-[var(--warn)] bg-[var(--warn-soft)]"
              style={{ width: `${holdPct}%` }}
            />
            <span className="relative z-10 inline-flex items-center gap-1.5">
              <BellOff className="h-3.5 w-3.5" />
              <span>
                {holdRemaining !== null
                  ? `${t.breathPause} · ${holdPhase === 1 ? t.breathPromptOne : holdPhase === 2 ? t.breathPromptTwo : t.breathPromptThree} (${holdRemaining}s)`
                  : t.holdSnooze}
              </span>
            </span>
          </button>
        </div>

        {/* Fake System Back / Home Trap */}
        <div className="mt-auto hidden justify-center gap-6 pt-3 md:flex">
          <button
            type="button"
            onClick={triggerBounce}
            className="min-h-11 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-4 py-2 font-mono-num text-[11px] text-[var(--text-dim)]"
          >
            {t.backLabel}
          </button>
          <button
            type="button"
            onClick={triggerBounce}
            className="min-h-11 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-4 py-2 font-mono-num text-[11px] text-[var(--text-dim)]"
          >
            {t.homeLabel}
          </button>
        </div>
      </div>

      {/* Honest Snooze Reason Sheet */}
      {reasonOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="snooze-reason-title"
          className="absolute inset-0 z-40 flex items-end bg-black/65 p-3.5 backdrop-blur-sm"
          onClick={() => setReasonOpen(false)}
        >
          <div onClick={(event) => event.stopPropagation()} className="w-full rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 animate-fade-up">
            <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.snoozeSheetEyebrow}
            </div>
            <h3 id="snooze-reason-title" className="font-editorial mt-1 text-2xl">
              {t.snoozeSheetTitle}
            </h3>
            <p className="mt-0.5 text-xs text-[var(--text-muted)]">
              {t.snoozeSheetSub}
            </p>
            <div className="mt-3 flex flex-col gap-2">
              {t.snoozeReasons.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setReasonOpen(false);
                    onSnoozeWithReason(r.label);
                  }}
                  className="min-h-12 rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-3 text-start transition hover:border-[var(--accent)]"
                >
                  <div className="text-xs font-bold">{r.label}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {r.sub}
                  </div>
                </button>
              ))}
              <button type="button" onClick={() => { setReasonOpen(false); onLockIn(); }} className="min-h-11 rounded-xl text-xs font-semibold text-[var(--accent)]">
                {t.neverMind}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
