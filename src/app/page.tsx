"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Info,
  Mail,
  Moon,
  Play,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  XCircle,
} from "lucide-react";
import { DICTIONARY, Locale } from "@/lib/i18n";
import { LANDING_COPY } from "@/lib/landing-copy";
import {
  APK_URL,
  GITHUB_URL,
  PLAY_STORE_URL,
  VIDEO_DEMO_URL,
  WEB_DEMO_URL,
} from "@/lib/links";
import { RELEASE_META } from "@/lib/release";
import {
  getWaqtServerSnapshot,
  getWaqtSnapshot,
  saveWaqtState,
  subscribeWaqtState,
  ThemeMode,
} from "@/lib/storage";
import { InteractiveHeroPhone } from "@/components/InteractiveHeroPhone";
import { AppShowcase } from "@/components/AppShowcase";
import { OemBatteryTips } from "@/components/OemBatteryTips";
import { FaqAccordion } from "@/components/FaqAccordion";

const LANG_LABELS: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
  ar: "العربية",
};

export default function LandingPage() {
  const store = useSyncExternalStore(
    subscribeWaqtState,
    getWaqtSnapshot,
    getWaqtServerSnapshot
  );
  const [copiedInvite, setCopiedInvite] = useState(false);
  const [copiedSha, setCopiedSha] = useState(false);
  const [showHeaderCta, setShowHeaderCta] = useState(false);

  const lang = store.lang;
  const theme = store.theme;
  const isRtl = lang === "ar";

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", lang);
  }, [theme, lang, isRtl]);

  useEffect(() => {
    const onScroll = () => {
      setShowHeaderCta(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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
      // Fallback ignored
    }
    setCopiedInvite(true);
    window.setTimeout(() => setCopiedInvite(false), 2200);
  }

  async function handleCopySha() {
    try {
      await navigator.clipboard.writeText(RELEASE_META.apkSha256);
    } catch {
      // Fallback ignored
    }
    setCopiedSha(true);
    window.setTimeout(() => setCopiedSha(false), 2200);
  }

  const t = DICTIONARY[lang];
  const c = LANDING_COPY[lang];
  const primaryAndroidHref = PLAY_STORE_URL || APK_URL;
  const primaryAndroidLabel = PLAY_STORE_URL
    ? c.hero.primaryCtaPlay
    : c.hero.primaryCtaApk;

  const shortSha = `${RELEASE_META.apkSha256.slice(0, 10)}…${RELEASE_META.apkSha256.slice(-8)}`;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={lang}
      className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text)]"
    >
      {/* Sticky Header with Anchor Navigation & Scroll-Aware CTA */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--bg-canvas)]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
          <div className="flex items-center gap-8">
            <Link
              href="/"
              dir="ltr"
              className="inline-block font-editorial text-3xl leading-none tracking-tight text-[var(--text)]"
            >
              waqt<span className="text-[var(--accent)]">.</span>
            </Link>

            <nav
              aria-label="Primary"
              className="hidden items-center gap-6 text-xs font-medium text-[var(--text-muted)] md:flex"
            >
              <a
                href="#how-it-works"
                className="transition hover:text-[var(--text)]"
              >
                {c.nav.howItWorks}
              </a>
              <a
                href="#inside-app"
                className="transition hover:text-[var(--text)]"
              >
                {c.nav.insideApp}
              </a>
              <a href="#trust" className="transition hover:text-[var(--text)]">
                {c.nav.trust}
              </a>
              <a
                href="#install"
                className="transition hover:text-[var(--text)]"
              >
                {c.nav.install}
              </a>
              <a href="#faq" className="transition hover:text-[var(--text)]">
                {c.nav.faq}
              </a>
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <div
              role="group"
              aria-label="Language"
              className="flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-0.5"
            >
              {(["en", "id", "ms", "ar"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  aria-label={LANG_LABELS[code]}
                  onClick={() => updateLang(code)}
                  className={`min-h-9 cursor-pointer rounded-full px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase transition ${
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
              className="flex min-h-10 min-w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>

            <a
              href={primaryAndroidHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-text)] transition-all duration-200 hover:opacity-90 ${
                showHeaderCta
                  ? "translate-y-0 opacity-100"
                  : "pointer-events-none -translate-y-1 opacity-0 lg:w-0 lg:overflow-hidden lg:px-0"
              }`}
              tabIndex={showHeaderCta ? 0 : -1}
              aria-hidden={!showHeaderCta}
            >
              <Download className="h-3.5 w-3.5 shrink-0" />
              <span className="whitespace-nowrap">{primaryAndroidLabel}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-6xl flex-1 px-5">
        {/* 1. Interactive Sanctuary Hero */}
        <section className="grid items-center gap-12 py-12 sm:py-16 lg:grid-cols-[1.12fr_0.88fr] lg:py-20">
          <div>
            <div className="mb-5">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3.5 py-1 font-mono-num text-[11px] font-medium text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                {c.hero.pill}
              </span>
            </div>

            <h1 className="font-editorial text-5xl leading-[1.03] tracking-tight sm:text-6xl lg:text-[4.25rem]">
              {t.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {t.subcopy}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <a
                href={primaryAndroidHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-text)] shadow-lg transition hover:opacity-95"
              >
                <Smartphone className="h-4 w-4" />
                <span>{primaryAndroidLabel}</span>
              </a>

              {PLAY_STORE_URL ? (
                <a
                  href={APK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{c.hero.primaryCtaApk}</span>
                </a>
              ) : null}

              <a
                href={WEB_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <span>{c.hero.secondaryWebCta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)] rtl:rotate-180" />
              </a>

              {VIDEO_DEMO_URL ? (
                <a
                  href={VIDEO_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] px-4 py-3 text-xs font-medium text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  <Play className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{t.optionVideoCta}</span>
                </a>
              ) : null}
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-num text-[11px] text-[var(--text-dim)]">
              <span>{c.hero.releaseInline}</span>
              <span aria-hidden="true">·</span>
              <a
                href="#install"
                className="text-[var(--accent)] underline underline-offset-4 hover:opacity-85"
              >
                SHA-256
              </a>
            </div>

            {/* Honest Scope Note */}
            <div className="mt-6 flex items-start gap-2.5 border-s-2 border-[var(--accent-glow)] ps-3.5 text-xs leading-relaxed text-[var(--text-muted)]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
              <p>{t.honestScope}</p>
            </div>
          </div>

          {/* Interactive Hero Sanctuary Phone */}
          <InteractiveHeroPhone lang={lang} />
        </section>

        {/* 2. How the Pause Works (3-Step Editorial Narrative) */}
        <section
          id="how-it-works"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="max-w-2xl">
            <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
              {c.flow.eyebrow}
            </span>
            <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
              {c.flow.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {c.flow.sub}
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-10">
            {c.flow.steps.map((step) => (
              <div
                key={step.num}
                className="relative flex flex-col border-t border-[var(--border-strong)] pt-6"
              >
                <div className="flex items-center justify-between gap-2 font-mono-num text-xs">
                  <span className="font-semibold text-[var(--accent)]">
                    {step.num}
                  </span>
                  <span className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 text-[10.5px] text-[var(--text-muted)]">
                    {step.tag}
                  </span>
                </div>
                <h3 className="mt-4 text-lg font-bold leading-snug text-[var(--text)]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {step.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 3. Inside waqt. v1.5.0 (Localized Real Android Screenshots) */}
        <section
          id="inside-app"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {c.showcase.eyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
                {c.showcase.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              {c.showcase.sub}
            </p>
          </div>

          <AppShowcase lang={lang} />
        </section>

        {/* 4. Android Trust & Privacy Architecture (Side-by-Side Comparison) */}
        <section
          id="trust"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--success)]">
                {c.trust.eyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
                {c.trust.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              {c.trust.sub}
            </p>
          </div>

          {/* Comparison Table */}
          <div className="mt-10 overflow-hidden rounded-3xl border border-[var(--border)] bg-[var(--bg-card)]">
            <div className="hidden grid-cols-[0.9fr_1.05fr_1.15fr] border-b border-[var(--border)] bg-[var(--bg-panel)] px-6 py-3.5 font-mono-num text-[11px] uppercase tracking-wider text-[var(--text-muted)] md:grid">
              <span>{c.trust.colCriterion}</span>
              <span>{c.trust.colTypical}</span>
              <span className="text-[var(--success)]">{c.trust.colWaqt}</span>
            </div>

            <div className="divide-y divide-[var(--border)]">
              {c.trust.rows.map((row) => (
                <div
                  key={row.criterion}
                  className="grid gap-3 px-5 py-5 md:grid-cols-[0.9fr_1.05fr_1.15fr] md:items-center md:gap-6 md:px-6"
                >
                  <div className="text-sm font-bold text-[var(--text)]">
                    {row.criterion}
                  </div>
                  <div className="flex items-start gap-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-[var(--warn)]/80" />
                    <span>{row.typical}</span>
                  </div>
                  <div className="flex items-start gap-2 text-xs font-medium leading-relaxed text-[var(--text)]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--success)]" />
                    <span>{row.waqt}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Banking Compatibility & Open-Source Audit Strip */}
          <div className="mt-6 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-panel)] p-5 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-[var(--text)]">
                <ShieldCheck className="h-4 w-4 text-[var(--success)]" />
                <span>{c.trust.bankingLabel}</span>
              </div>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {c.trust.bankingApps.map((appName) => (
                  <span
                    key={appName}
                    className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)]"
                  >
                    {appName}
                  </span>
                ))}
              </div>
            </div>

            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-10 shrink-0 items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
            >
              <span>{c.trust.auditCta}</span>
              <ExternalLink className="h-3.5 w-3.5 text-[var(--accent)]" />
            </a>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[var(--text-dim)]">
            {c.trust.sourceNote}
          </p>
        </section>

        {/* 5. Grounded in Sunnah (Editorial Strip with Aligned Baselines) */}
        <section className="border-t border-[var(--border)] py-16 sm:py-24">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {t.sunnahEyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
                {t.sunnahHeading}
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {t.privateNote}
            </p>
          </div>

          <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[var(--border)]">
            {t.sunnahCards.map((card, idx) => (
              <div
                key={card.cite}
                className={`flex flex-col justify-between ${
                  idx === 0 ? "lg:pe-6" : idx === 3 ? "lg:ps-6" : "lg:px-6"
                }`}
              >
                <div>
                  <h3 className="font-editorial text-2xl text-[var(--text)]">
                    {card.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {card.body}
                  </p>
                </div>
                <div className="mt-4 pt-3 font-mono-num text-[11px] text-[var(--accent)]">
                  {card.cite}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 6. Transparent Android Install & Release Metadata */}
        <section
          id="install"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {c.install.eyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
                {c.install.heading}
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
              {c.install.sub}
            </p>
          </div>

          {/* Release Trust Bar */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 sm:flex-row sm:flex-wrap sm:items-center sm:px-5">
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono-num text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--text)]">
                <span className="h-2 w-2 rounded-full bg-[var(--success)]" />
                v{RELEASE_META.version}
              </span>
              <span className="text-[var(--text-muted)]">
                {c.install.releaseLabel}
              </span>
              <span className="text-[var(--text-muted)]">
                {RELEASE_META.apkSize}
              </span>
              <span className="text-[var(--text-muted)]">
                {RELEASE_META.minAndroid}
              </span>
              <span className="rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-0.5 text-[10.5px] text-[var(--accent)]">
                {c.install.playStatus}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={handleCopySha}
                title={RELEASE_META.apkSha256}
                className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-phone)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)] transition hover:border-[var(--accent)] hover:text-[var(--text)]"
              >
                {copiedSha ? (
                  <Check className="h-3.5 w-3.5 text-[var(--success)]" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-[var(--accent)]" />
                )}
                <span className="ltr-num">
                  {copiedSha ? c.install.copiedSha : `SHA-256 ${shortSha}`}
                </span>
              </button>

              <a
                href={primaryAndroidHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-9 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
              >
                <Download className="h-3.5 w-3.5" />
                <span>{primaryAndroidLabel}</span>
              </a>
            </div>
          </div>

          {/* 4-Step Setup */}
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.setupSteps.map((stepText, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-panel)] p-5"
              >
                <div className="font-mono-num text-xs font-semibold text-[var(--accent)]">
                  0{idx + 1}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {stepText}
                </p>
              </div>
            ))}
          </div>

          {/* OEM Battery Optimization Tabs */}
          <OemBatteryTips
            title={c.install.oemTitle}
            subtitle={c.install.oemSub}
            oems={c.install.oems}
          />
        </section>

        {/* 7. FAQ Accordion (2-Column Editorial Split) */}
        <section
          id="faq"
          className="scroll-mt-24 border-t border-[var(--border)] py-16 sm:py-24"
        >
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr]">
            <div>
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
                {c.faq.eyebrow}
              </span>
              <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-5xl">
                {c.faq.heading}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
                {c.faq.sub}
              </p>
            </div>

            <FaqAccordion items={c.faq.items} />
          </div>
        </section>

        {/* 8. Closing Sanctuary CTA */}
        <section className="border-t border-[var(--border)] py-16 text-center sm:py-24">
          <div className="mx-auto max-w-2xl">
            <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
              {c.closing.eyebrow}
            </span>
            <h2 className="font-editorial mt-2 text-4xl leading-[1.08] sm:text-6xl">
              {c.closing.heading}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              {c.closing.sub}
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={primaryAndroidHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl bg-[var(--accent)] px-6 py-3.5 text-sm font-bold text-[var(--accent-text)] shadow-lg transition hover:opacity-95"
              >
                <Smartphone className="h-4 w-4" />
                <span>{primaryAndroidLabel}</span>
              </a>
              <button
                type="button"
                onClick={handleCopyInvite}
                className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Share2 className="h-4 w-4 text-[var(--accent)]" />
                <span>{copiedInvite ? t.inviteCopied : t.inviteTitle}</span>
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Enriched Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--bg-panel)]">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-8 sm:flex-row sm:items-center">
          <div className="text-xs text-[var(--text-muted)]">
            <span
              dir="ltr"
              className="inline-block font-editorial text-xl text-[var(--text)]"
            >
              waqt<span className="text-[var(--accent)]">.</span>
            </span>{" "}
            · {t.footerNote}
            <div
              dir="ltr"
              className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1.5 text-start"
            >
              <span>© 2027 AOS Studio · by titodoni</span>
              <span>·</span>
              <Link
                href="/privacy"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {t.privacyLink}
              </Link>
              <span>·</span>
              <Link
                href="/terms"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {c.footer.termsLink}
              </Link>
              <span>·</span>
              <a
                href={WEB_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {c.footer.webPreviewLink}
              </a>
              <span>·</span>
              <a
                href={APK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:text-[var(--accent)]"
              >
                {c.footer.apkLink}
              </a>
              <span>·</span>
              <a
                href={GITHUB_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--accent)]"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <span>·</span>
              <a
                href={`mailto:${RELEASE_META.contactEmail}`}
                className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--accent)]"
              >
                <Mail className="h-3 w-3" />
                <span>{c.footer.contactLink}</span>
              </a>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCopyInvite}
            className="inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-2 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
          >
            <Share2 className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>{copiedInvite ? t.inviteCopied : t.inviteTitle}</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
