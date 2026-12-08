"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  BookOpen,
  Compass,
  Info,
  Lock,
  MapPin,
  Moon,
  Play,
  QrCode,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
} from "lucide-react";
import {
  DICTIONARY,
  Locale,
  PRAYER_NAMES,
  TAKEOVER_SCRIPTURES,
} from "@/lib/i18n";
import {
  APK_URL,
  EXPO_GO_URL,
  VIDEO_DEMO_URL,
  WEB_DEMO_URL,
} from "@/lib/links";
import {
  getWaqtServerSnapshot,
  getWaqtSnapshot,
  saveWaqtState,
  subscribeWaqtState,
  ThemeMode,
} from "@/lib/storage";

export default function LandingPage() {
  const store = useSyncExternalStore(
    subscribeWaqtState,
    getWaqtSnapshot,
    getWaqtServerSnapshot
  );
  const [copied, setCopied] = useState(false);

  const lang = store.lang;
  const theme = store.theme;
  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [theme, lang, isRtl]);

  function updateLang(next: Locale) {
    saveWaqtState({ ...store, lang: next });
  }

  function toggleTheme() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    saveWaqtState({ ...store, theme: next });
  }

  async function handleCopyInvite() {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Fallback ignored; show confirmation anyway.
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  }

  const t = DICTIONARY[lang];
  const verse = TAKEOVER_SCRIPTURES.regular[0];
  const prayers = PRAYER_NAMES[lang];
  const previewPills = [
    { key: "fajr", label: prayers.fajr, active: false },
    { key: "zuhur", label: prayers.zuhur, active: true },
    { key: "asr", label: prayers.asr, active: false },
    { key: "maghrib", label: prayers.maghrib, active: false },
    { key: "isha", label: prayers.isha, active: false },
  ];

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text)]"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-5 py-3.5">
          <Link
            href="/"
            dir="ltr"
            className="inline-block font-editorial text-3xl leading-none tracking-tight text-[var(--text)]"
          >
            waqt.
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-0.5">
              {(["en", "id", "ms", "ar"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => updateLang(code)}
                  className={`min-h-9 rounded-full px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase transition ${
                    lang === code
                      ? "bg-[var(--accent)] text-[var(--accent-text)]"
                      : "text-[var(--text-muted)] hover:text-[var(--text)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={t.themeToggle}
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>

            <a
              href={WEB_DEMO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
            >
              <span>{t.launchApp}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-14">
        {/* Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3 py-1 font-mono-num text-[11px] font-medium text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                {t.buildathonPill}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--success)]" />
                {t.antiRiyaaPill}
              </span>
            </div>

            <h1 className="font-editorial text-5xl leading-[1.08] tracking-tight sm:text-6xl">
              {t.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {t.subcopy}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={WEB_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-text)] shadow-lg transition hover:opacity-95"
              >
                <Lock className="h-4 w-4" />
                <span>{t.optionDemoCta}</span>
              </a>

              <a
                href={`${WEB_DEMO_URL}/scroll`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3.5 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <span>{t.igDemoBtn}</span>
                <ArrowRight className="h-4 w-4 text-[var(--accent)] rtl:rotate-180" />
              </a>

              <a
                href={APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{t.optionApkCta}</span>
              </a>

              <a
                href={EXPO_GO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                <QrCode className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{t.expoNote}</span>
              </a>

              {VIDEO_DEMO_URL ? (
                <a
                  href={VIDEO_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <Play className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{t.optionVideoCta}</span>
                </a>
              ) : null}
            </div>

            {/* Honest Scope Callout */}
            <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
              <p>{t.honestScope}</p>
            </div>
          </div>

          {/* Editorial Mini Phone Preview (matches waqt-sanctuary Now + Takeover UI) */}
          <div className="mx-auto w-full max-w-[360px]">
            <div className="relative overflow-hidden rounded-[36px] border border-[var(--border-strong)] bg-[var(--bg-phone)] p-5 shadow-2xl">
              <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />

              {/* Static illustration, not live data */}
              <div className="relative mb-3 flex justify-center">
                <span className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t.previewLabel}
                </span>
              </div>

              {/* App Header */}
              <div className="relative flex items-center justify-between gap-2">
                <span
                  dir="ltr"
                  className="inline-block font-editorial text-2xl leading-none tracking-tight text-[var(--text)]"
                >
                  waqt<span className="text-[var(--accent)]">.</span>
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1 font-mono-num text-[10.5px] text-[var(--text-muted)]">
                  <MapPin className="h-3 w-3 text-[var(--accent)]" />
                  {t.previewLocation}
                </span>
              </div>

              {/* Prayer Status + Countdown Dial Card */}
              <div className="relative mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono-num">
                  <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[var(--text)]">
                    KEMENAG · Jakarta
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                    {t.previewPrayed}
                  </span>
                </div>

                <div className="mt-3 text-center">
                  <div className="text-[11px] text-[var(--text-muted)]">
                    {prayers.zuhur}
                  </div>
                  <div className="ltr-num font-editorial mt-0.5 text-4xl leading-none tracking-tight text-[var(--text)]">
                    00:14:22
                  </div>
                </div>

                {/* 5 Prayer Pills */}
                <div className="mt-3.5 grid grid-cols-5 gap-1">
                  {previewPills.map((p) => (
                    <div
                      key={p.key}
                      className={`rounded-xl border py-1.5 text-center text-[10px] font-medium ${
                        p.active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg-phone)] text-[var(--text-muted)]"
                      }`}
                    >
                      {p.label}
                    </div>
                  ))}
                </div>
              </div>

              {/* Verse Card */}
              <div className="relative mt-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-right text-base leading-[1.85] text-[var(--text)]"
                >
                  {verse.ar}
                </p>
                {lang !== "ar" && (
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
                    {verse.tr[lang]}
                  </p>
                )}
                <div className="mt-1.5 flex items-center gap-1.5 font-mono-num text-[10px] text-[var(--accent)]">
                  <BookOpen className="h-3 w-3" />
                  <span>{verse.cite}</span>
                </div>
              </div>

              <div className="relative mt-3 flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.previewMosque}</span>
              </div>

              <div className="relative mt-3 grid gap-2">
                <a
                  href={`${WEB_DEMO_URL}/takeover`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-95"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.lockIn}</span>
                </a>
                <div className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] py-2 text-center text-xs font-medium text-[var(--text-muted)]">
                  {t.holdSnooze}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Pillars */}
        <section className="mt-16 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Lock className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold">{t.landingPillar1Title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.landingPillar1Body}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--success-soft)] text-[var(--success)]">
              <ShieldCheck className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold">{t.landingPillar2Title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.landingPillar2Body}
            </p>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5">
            <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-soft)] text-[var(--accent)]">
              <Compass className="h-4 w-4" />
            </div>
            <h2 className="text-base font-bold">{t.landingPillar3Title}</h2>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
              {t.landingPillar3Body}
            </p>
          </div>
        </section>

        {/* Authentic Sunnah Hierarchy Card */}
        <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {t.sunnahEyebrow}
              </span>
              <h2 className="font-editorial mt-1 text-3xl sm:text-4xl">
                {t.sunnahHeading}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
              {t.privateNote}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {t.sunnahCards.map((card) => (
              <div
                key={card.cite}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-4"
              >
                <div className="font-mono-num text-xs text-[var(--accent)]">
                  {card.cite}
                </div>
                <div className="mt-1 text-sm font-bold">{card.title}</div>
                <p className="mt-1 text-xs text-[var(--text-muted)]">
                  {card.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Android APK Sideload & Restricted Settings Guide */}
        <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {t.optionApkTitle}
              </span>
              <h2 className="font-editorial mt-1 text-3xl sm:text-4xl">
                {t.setupTitle}
              </h2>
            </div>
            <p className="max-w-sm text-xs leading-relaxed text-[var(--text-muted)]">
              {t.optionApkBody}
            </p>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-4">
            {t.setupSteps.map((stepText, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-4"
              >
                <div className="font-mono-num text-xs text-[var(--accent)]">
                  0{idx + 1}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {stepText}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg-panel)]">
        <div className="mx-auto flex max-w-5xl flex-col items-start justify-between gap-4 px-5 py-6 sm:flex-row sm:items-center">
          <div className="text-xs text-[var(--text-muted)]">
            <span dir="ltr" className="inline-block font-editorial text-lg text-[var(--text)]">
              waqt.
            </span>{" "}
            · {t.footerNote}
          </div>
          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex min-h-11 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            <Share2 className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{copied ? t.inviteCopied : t.inviteTitle}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
