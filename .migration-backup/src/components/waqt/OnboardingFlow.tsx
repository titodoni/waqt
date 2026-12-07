"use client";

import { useState } from "react";
import { MapPin, Sparkles } from "lucide-react";
import { DICTIONARY, Locale } from "@/lib/i18n";
import { GenderMode } from "@/lib/islamic";

interface OnboardingFlowProps {
  lang: Locale;
  hijriLabel: string;
  gender: GenderMode;
  primaryTrap: string;
  goal: string;
  cityLabel: string;
  onSetGender: (g: GenderMode) => void;
  onSetTrap: (trap: string) => void;
  onSetGoal: (goal: string) => void;
  onComplete: (jumpToDemo: boolean) => void;
}

export function OnboardingFlow({
  lang,
  hijriLabel,
  gender,
  primaryTrap,
  goal,
  cityLabel,
  onSetGender,
  onSetTrap,
  onSetGoal,
  onComplete,
}: OnboardingFlowProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const t = DICTIONARY[lang];

  return (
    <div className="flex min-h-full flex-col justify-between gap-5 p-5 animate-fade-up">
      {/* Progress Dots */}
      <div className="flex gap-1.5">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className={`h-1 flex-1 rounded-full transition-colors ${
              n <= step ? "bg-[var(--accent)]" : "bg-[var(--border-strong)]"
            }`}
          />
        ))}
      </div>

      {step === 1 && (
        <div className="flex flex-1 flex-col justify-between gap-6">
          <div>
            <div className="relative my-3 h-20 w-20 rounded-full border border-[var(--accent-glow)] bg-[radial-gradient(circle_at_35%_35%,var(--accent),transparent_72%)]">
              <div className="absolute inset-3.5 rounded-full border border-[var(--border-strong)]" />
            </div>
            <span className="inline-flex items-center gap-1.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              <Sparkles className="h-3 w-3 text-[var(--accent)]" />
              {hijriLabel}
            </span>
            <h1 className="font-editorial mt-2 text-5xl leading-[1.15]">waqt.</h1>
            <p className="mt-3 text-base font-semibold leading-snug">
              {t.tagline}
            </p>
            <p className="mt-2.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
              {t.subcopy}
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)] transition hover:opacity-95"
            >
              {t.onbStartBtn}
            </button>
            <button
              type="button"
              onClick={() => onComplete(true)}
              className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-pill)] py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--border-strong)]"
            >
              {t.tryDemo}
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.onbStep2Eyebrow}
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl">
              {t.onbStep2Title}
            </h2>

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-3.5 py-2.5">
              <div className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 text-[var(--accent)]" />
                <div>
                  <div className="font-mono-num text-[9.5px] uppercase text-[var(--text-muted)]">
                    {t.onbLocationLbl}
                  </div>
                  <div className="text-xs font-semibold">{cityLabel}</div>
                </div>
              </div>
              <span className="rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-0.5 font-mono-num text-[10px] text-[var(--text-muted)]">
                {t.onbDefaultCity}
              </span>
            </div>

            <div className="mt-3.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.onbSetupLbl}
            </div>
            <div className="mt-2 flex flex-col gap-2">
              {(
                [
                  { id: "brother", title: t.onbBrother, sub: t.onbBrotherSub },
                  { id: "sister", title: t.onbSister, sub: t.onbSisterSub },
                  { id: "skip", title: t.onbSkip, sub: t.onbSkipSub },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSetGender(opt.id)}
                  className={`min-h-12 rounded-2xl border p-3 text-start transition ${
                    gender === opt.id
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--bg-card)]"
                  }`}
                >
                  <div className="text-xs font-bold">{opt.title}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-3.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.onbTrapLbl}
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Instagram", "TikTok", "YouTube", "X"].map((app) => (
                <button
                  key={app}
                  type="button"
                  onClick={() => onSetTrap(app)}
                  className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                    primaryTrap === app
                      ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                      : "border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)]"
                  }`}
                >
                  {app}
                </button>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setStep(3)}
            className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
          >
            {t.onbNextGoal}
          </button>
        </div>
      )}

      {step === 3 && (
        <div className="flex flex-1 flex-col justify-between gap-4">
          <div>
            <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {t.onbStep3Eyebrow}
            </span>
            <h2 className="font-editorial mt-1.5 text-3xl">
              {t.onbStep3Title}
            </h2>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {t.onbStep3Sub}
            </p>

            <div className="mt-4 flex flex-col gap-2">
              {t.onbGoals.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onSetGoal(opt.id)}
                  className={`min-h-12 rounded-2xl border p-3.5 text-start transition ${
                    goal === opt.id
                      ? "border-[var(--accent)] bg-[var(--accent-soft)]"
                      : "border-[var(--border)] bg-[var(--bg-card)]"
                  }`}
                >
                  <div className="text-xs font-bold">{opt.id}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    {opt.sub}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onComplete(true)}
              className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
            >
              {t.tryDemo}
            </button>
            <button
              type="button"
              onClick={() => onComplete(false)}
              className="min-h-11 w-full rounded-2xl border border-[var(--border)] bg-[var(--bg-pill)] py-3 text-xs font-semibold text-[var(--text)]"
            >
              {t.onbGoNow}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
