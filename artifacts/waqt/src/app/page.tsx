import { Link } from "wouter";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  BookOpen,
  Lock,
  MapPin,
  Moon,
  Share2,
  Smartphone,
  Sun,
} from "lucide-react";
import {
  DICTIONARY,
  Locale,
  PRAYER_NAMES,
  TAKEOVER_SCRIPTURES,
} from "@/lib/i18n";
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
  const [previewMode, setPreviewMode] = useState<"takeover" | "arc">("takeover");

  const lang = store.lang;
  const theme = store.theme;
  const isRtl = lang === "ar";
  const previewLabels = {
    en: { takeover: "Takeover", download: "Download Android APK", mobilePrototype: "Open Mobile Prototype" },
    id: { takeover: "Jeda Shalat", download: "Unduh APK Android", mobilePrototype: "Buka Prototipe Mobile" },
    ms: { takeover: "Jeda Solat", download: "Muat Turun APK Android", mobilePrototype: "Buka Prototaip Mudah Alih" },
    ar: { takeover: "وقفة للصلاة", download: "تنزيل تطبيق أندرويد", mobilePrototype: "افتح النموذج المحمول" },
  }[lang];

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
            className="font-editorial text-3xl leading-none tracking-tight text-[var(--text)]"
          >
            waqt.
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-0.5">
              {(["en", "id", "ms", "ar"] as Locale[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  data-testid={`button-landing-lang-${code}`}
                  aria-pressed={lang === code}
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
              aria-label="Toggle theme"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" strokeWidth={1.7} />
              ) : (
                <Moon className="h-4 w-4" strokeWidth={1.7} />
              )}
            </button>

            <Link
              href="/app"
              className="hidden sm:inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
            >
              <span>{t.launchApp}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-14">
        {/* Hero */}
        <section className="relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <svg aria-hidden="true" className="pointer-events-none absolute -left-20 -top-16 h-[360px] w-[760px] max-w-[120vw] opacity-70" viewBox="0 0 760 360" fill="none">
            <defs><radialGradient id="zenith" cx="50%" cy="20%" r="70%"><stop stopColor="var(--accent)" stopOpacity=".22"/><stop offset="1" stopColor="var(--accent)" stopOpacity="0"/></radialGradient></defs>
            <ellipse cx="380" cy="40" rx="310" ry="190" fill="url(#zenith)"/>
            <path d="M20 310 Q380 70 740 310" stroke="var(--accent)" strokeOpacity=".2"/>
            <path d="M80 310 Q380 110 680 310" stroke="var(--text-muted)" strokeOpacity=".12"/>
            <path d="M0 310H760" stroke="var(--border-strong)"/>
          </svg>
          <div className="relative">
            <h1 className="font-editorial max-w-xl text-6xl leading-[.98] tracking-tight sm:text-7xl">
              {lang === "en" ? <><span className="block">Stop the scroll.</span><span className="block italic text-[var(--accent)]">Make the prayer.</span></> : t.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {t.subcopy}
            </p>

            <div className="mt-7 grid max-w-[470px] grid-cols-1 gap-3 sm:grid-cols-2">
              <Link
                href="/app"
                className="btn-primary inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold text-[var(--accent-text)] transition hover:opacity-95"
              >
                <Lock className="h-4 w-4" />
                <span>{lang === "en" ? "Launch waqt." : t.launchApp}</span>
              </Link>

              <Link
                href="/app?demo=ig"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <span>{lang === "en" ? "Try Live IG Demo" : t.tryDemo}</span>
                <ArrowRight className="h-4 w-4 text-[var(--accent)] rtl:rotate-180" />
              </Link>
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href="/downloads/waqt.apk"
                download="waqt.apk"
                className="inline-flex min-h-10 items-center gap-2 px-1 text-xs font-medium text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--text)]"
              >
                <Smartphone className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>{previewLabels.download}</span>
              </a>
              <a
                href="https://waqt-sanctuary.replit.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-10 items-center gap-1.5 px-1 text-xs font-medium text-[var(--text-muted)] underline decoration-[var(--border-strong)] underline-offset-4 transition hover:text-[var(--text)]"
              >
                <span>{previewLabels.mobilePrototype} ↗</span>
              </a>
            </div>
          </div>

          {/* Editorial Mini Phone Preview */}
          <div className="mx-auto w-full max-w-[360px]">
            <div className="mb-3 grid grid-cols-2 gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-card)] p-1">
              {(["takeover", "arc"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  data-testid={`button-preview-${mode}`}
                  aria-pressed={previewMode === mode}
                  onClick={() => setPreviewMode(mode)}
                  className={`min-h-10 rounded-full px-3 text-xs font-semibold transition ${previewMode === mode ? "bg-[var(--accent-soft)] text-[var(--accent)]" : "text-[var(--text-muted)]"}`}
                >
                  {mode === "takeover" ? previewLabels.takeover : t.sunArcLabel}
                </button>
              ))}
            </div>
            <div className="relative overflow-hidden rounded-[40px] border-[7px] border-[#504b43] bg-[var(--bg-phone)] p-4 shadow-[0_32px_80px_rgba(0,0,0,.42),inset_0_1px_2px_rgba(255,255,255,.4)]">
              <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />

              <div className="relative flex items-center justify-between text-[11px] font-mono-num">
                <span className="inline-flex min-h-8 items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 text-[var(--accent)]">
                  <Lock className="h-3 w-3" />
                  {previewMode === "takeover" ? t.takeoverLocked : t.sunArcLabel}
                </span>
                <span className="ltr-num text-[var(--text-muted)]">
                  {PRAYER_NAMES[lang].zuhur}
                </span>
              </div>

              {previewMode === "takeover" ? <>
              <div className="relative mt-6">
                <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t.takeoverTimeFor}
                </div>
                <div className="font-editorial mt-1 text-5xl leading-[1.15]">
                  {PRAYER_NAMES[lang].zuhur}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--text)]">
                  {t.takeoverCopy("Instagram", 10)}
                </p>
              </div>

              <div className="relative mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
                <p
                  dir="rtl"
                  lang="ar"
                  className="font-arabic text-right text-lg leading-[1.85] text-[var(--text)]"
                >
                  {verse.ar}
                </p>
                {lang !== "ar" && (
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                    {verse.tr[lang]}
                  </p>
                )}
                <div className="mt-2 flex items-center gap-1.5 font-mono-num text-[10px] text-[var(--accent)]">
                  <BookOpen className="h-3 w-3" />
                  <span>{verse.cite}</span>
                </div>
              </div>

              <div className="relative mt-4 flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.mosqueSheetTitle} · 500m</span>
              </div>

              <div className="relative mt-4 grid gap-2">
                <Link
                  href="/app?demo=ig"
                  className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-text)]"
                >
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.lockIn} (10m)</span>
                </Link>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-card)] py-2.5 text-center text-xs font-medium text-[var(--text-muted)]">
                  {t.holdSnooze}
                </div>
              </div>
              </> : <div className="relative mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-4">
                <div className="font-mono-num text-[9px] uppercase tracking-wider text-[var(--text-muted)]">{t.sunnahHeading}</div>
                <div className="font-editorial mt-1 text-3xl">{PRAYER_NAMES[lang].zuhur}</div>
                <svg viewBox="0 0 320 90" className="mt-4 h-24 w-full" aria-label="Sun arc illustration">
                  <path d="M16 70 Q160 5 304 70" fill="none" stroke="var(--border-strong)" strokeWidth="1.5" strokeDasharray="4 5"/>
                  <path d="M16 70 Q160 5 304 70" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeDasharray="38 100" pathLength="100"/>
                  <path d="M16 70H304" stroke="var(--border-strong)"/>
                  <circle cx="118" cy="30" r="12" fill="var(--accent-glow)"/><circle cx="118" cy="30" r="5" fill="var(--accent)"/>
                </svg>
                <div className="mt-1 flex justify-between font-mono-num text-[9px] text-[var(--text-dim)]"><span>04:39 · {PRAYER_NAMES[lang].fajr}</span><span>12:04 · {PRAYER_NAMES[lang].zuhur}</span></div>
              </div>}
            </div>
          </div>
        </section>

        <section className="mt-20 border-y border-[var(--border)]">
          {[t.landingPillar1Title, t.landingPillar2Title, t.landingPillar3Title].map((title, index) => {
            const body = [t.landingPillar1Body, t.landingPillar2Body, t.landingPillar3Body][index];
            return <article key={title} className="grid gap-2 border-b border-[var(--border)] py-6 last:border-0 sm:grid-cols-[90px_1fr_1fr] sm:items-baseline">
              <span className="font-mono-num text-xs text-[var(--accent)]">0{index + 1} / 03</span>
              <h2 className="font-editorial text-2xl">{title}</h2>
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{body}</p>
            </article>;
          })}
        </section>

        <section className="relative my-20 overflow-hidden rounded-[28px] border border-[var(--border)] bg-[var(--bg-card)] px-6 py-10 sm:px-10 sm:py-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 h-56 w-56 rounded-full bg-[var(--accent-glow)] blur-3xl" />
          <p className="relative font-mono-num text-[10px] uppercase tracking-[.22em] text-[var(--accent)]">{t.privateLbl}</p>
          <blockquote className="font-editorial relative mt-3 max-w-3xl text-3xl leading-tight sm:text-4xl">
            {t.privateNote}
          </blockquote>
          <div className="relative mt-7 flex items-center gap-3 text-xs text-[var(--text-muted)]">
            <span className="h-px w-10 bg-[var(--accent)]" />
            <span>{t.landingPillar2Title}</span>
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

          <div className="mt-6 divide-y divide-[var(--border)]">
            {t.sunnahCards.map((card, index) => (
              <div
                key={card.cite}
                className="grid gap-2 py-4 sm:grid-cols-[56px_1fr_2fr] sm:items-baseline"
              >
                <div className="font-mono-num text-xs text-[var(--accent)]">0{index + 1}</div>
                <div><div className="text-sm font-bold">{card.title}</div><div className="mt-1 font-mono-num text-[9px] text-[var(--text-dim)]">{card.cite}</div></div>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {card.body}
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
            <span className="font-editorial text-lg text-[var(--text)]">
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
