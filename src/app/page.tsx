"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Compass,
  Download,
  ExternalLink,
  HelpCircle,
  Info,
  Lock,
  MapPin,
  Moon,
  Play,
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
  GITHUB_URL,
  PLAY_STORE_URL,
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

const LANG_LABELS: Record<Locale, string> = {
  en: "English",
  id: "Bahasa Indonesia",
  ms: "Bahasa Melayu",
  ar: "العربية",
};

const PREVIEW_AUTHORITY: Record<Locale, string> = {
  en: "KEMENAG · Jakarta",
  id: "KEMENAG · Jakarta",
  ms: "JAKIM · Kuala Lumpur",
  ar: "أم القرى · مكة",
};

const PRODUCT_COPY: Record<
  Locale,
  {
    pill: string;
    primaryCtaPlay: string;
    primaryCtaApk: string;
    secondaryWebCta: string;
    guardEyebrow: string;
    guardHeading: string;
    guardSub: string;
    guardPoints: { title: string; body: string }[];
    faqEyebrow: string;
    faqHeading: string;
    faqs: { q: string; a: string }[];
    termsLink: string;
  }
> = {
  en: {
    pill: "Free · No Ads · Private by Design",
    primaryCtaPlay: "Get it on Google Play",
    primaryCtaApk: "Download Android APK",
    secondaryWebCta: "Try Web Preview",
    guardEyebrow: "Built for Android Trust",
    guardHeading: "Usage Access — never AccessibilityService.",
    guardSub:
      "Most app blockers ask for Accessibility permissions that can read your screen and trigger banking-app warnings. waqt. takes a safer path.",
    guardPoints: [
      {
        title: "Zero screen reading",
        body: "Uses Android Usage Access (PACKAGE_USAGE_STATS) to check only the foreground app package name in memory. Never reads messages, passwords, or screens.",
      },
      {
        title: "Banking-app compatible",
        body: "No AccessibilityService and no persistent floating overlays over other apps. Launches its own calm full-screen pause activity instead.",
      },
      {
        title: "Quiet outside prayer windows",
        body: "Prayer Guard starts at adhan and stops itself automatically as soon as the prayer window or Khushu session ends.",
      },
    ],
    faqEyebrow: "Questions",
    faqHeading: "Clear answers before you install.",
    faqs: [
      {
        q: "Does waqt. work with Indonesian & Malaysian banking apps?",
        a: "Yes. Because waqt. removed AccessibilityService and persistent floating overlays, it avoids the anti-fraud triggers common in Mandiri Livin', BCA Mobile, and BRImo (especially when installed from Google Play).",
      },
      {
        q: "Is my prayer history synced to any server?",
        a: "No. waqt. has no accounts, no ads, and no analytics. Your prayer log, rest days, and chosen apps stay on your phone. Only coordinates are sent to Aladhan (prayer times) and OpenStreetMap Overpass (nearby masjid).",
      },
      {
        q: "Can I use it on iPhone or desktop?",
        a: "You can preview prayer times, Qibla, and Khushu focus in the web preview, but automatic app-pause requires Android.",
      },
      {
        q: "Is waqt. really free?",
        a: "Yes — core prayer times, reminders, Qibla, nearby masjid, Rest Mode, and Prayer Guard are free with zero ads.",
      },
    ],
    termsLink: "Terms",
  },
  id: {
    pill: "Gratis · Tanpa Iklan · Privat",
    primaryCtaPlay: "Unduh di Google Play",
    primaryCtaApk: "Unduh APK Android",
    secondaryWebCta: "Coba Pratinjau Web",
    guardEyebrow: "Aman untuk Android",
    guardHeading: "Akses Penggunaan — bukan Layanan Aksesibilitas.",
    guardSub:
      "Banyak pemblokir aplikasi meminta izin Aksesibilitas yang bisa membaca layar dan memicu peringatan aplikasi perbankan. waqt. memilih cara yang lebih aman.",
    guardPoints: [
      {
        title: "Tidak membaca layar",
        body: "Memakai Akses Penggunaan Android (PACKAGE_USAGE_STATS) hanya untuk memeriksa nama paket aplikasi di memori. Tidak pernah membaca pesan atau kata sandi.",
      },
      {
        title: "Ramah aplikasi perbankan",
        body: "Tanpa AccessibilityService dan tanpa overlay melayang permanen di atas aplikasi lain. Menampilkan layar jeda penuh miliknya sendiri.",
      },
      {
        title: "Berhenti otomatis di luar waktu shalat",
        body: "waqt. Prayer Guard aktif saat waktu shalat masuk dan berhenti sendiri begitu jendela shalat atau sesi khusyuk selesai.",
      },
    ],
    faqEyebrow: "Pertanyaan Umum",
    faqHeading: "Jawaban jujur sebelum memasang.",
    faqs: [
      {
        q: "Apakah waqt. aman untuk aplikasi m-banking?",
        a: "Ya. Karena waqt. tidak memakai AccessibilityService maupun overlay melayang permanen, aplikasi ini menghindari pemicu anti-fraud pada Mandiri Livin', BCA Mobile, atau BRImo (terutama versi Google Play).",
      },
      {
        q: "Apakah catatan shalat saya dikirim ke server?",
        a: "Tidak. Tanpa akun, tanpa iklan, tanpa analitik. Semua catatan tersimpan di ponselmu. Hanya koordinat yang dikirim ke Aladhan (jadwal shalat) dan OpenStreetMap (masjid terdekat).",
      },
      {
        q: "Bisakah dipakai di iPhone atau browser?",
        a: "Kamu bisa mencoba jadwal shalat, kiblat, dan timer khusyuk di pratinjau web, namun jeda aplikasi otomatis hanya tersedia di Android.",
      },
      {
        q: "Apakah waqt. benar-benar gratis?",
        a: "Ya — jadwal shalat, pengingat, kiblat, masjid & musholla terdekat, Mode Uzur, dan Prayer Guard gratis tanpa iklan.",
      },
    ],
    termsLink: "Ketentuan",
  },
  ms: {
    pill: "Percuma · Tiada Iklan · Privasi Utama",
    primaryCtaPlay: "Muat turun di Google Play",
    primaryCtaApk: "Muat turun APK Android",
    secondaryWebCta: "Cuba Pratonton Web",
    guardEyebrow: "Selamat untuk Android",
    guardHeading: "Akses Penggunaan — bukan Perkhidmatan Kebolehcapaian.",
    guardSub:
      "Kebanyakan penyekat aplikasi meminta izin Kebolehcapaian yang boleh membaca skrin dan mencetuskan amaran aplikasi perbankan. waqt. memilih laluan lebih selamat.",
    guardPoints: [
      {
        title: "Tidak membaca skrin",
        body: "Menggunakan Akses Penggunaan Android (PACKAGE_USAGE_STATS) hanya untuk menyemak nama pakej aplikasi dalam memori. Tidak pernah membaca mesej atau kata laluan.",
      },
      {
        title: "Mesra aplikasi perbankan",
        body: "Tiada AccessibilityService dan tiada tindanan terapung kekal di atas aplikasi lain. Memaparkan skrin jeda penuhnya sendiri.",
      },
      {
        title: "Berhenti automatik di luar waktu solat",
        body: "waqt. Prayer Guard bermula apabila azan masuk dan berhenti sendiri sebaik waktu solat atau sesi khusyuk tamat.",
      },
    ],
    faqEyebrow: "Soalan Lazim",
    faqHeading: "Jawapan jelas sebelum memasang.",
    faqs: [
      {
        q: "Adakah waqt. selamat untuk aplikasi perbankan?",
        a: "Ya. Tanpa AccessibilityService dan tanpa tindanan terapung kekal, waqt. mengelakkan amaran anti-penipuan aplikasi perbankan.",
      },
      {
        q: "Adakah rekod solat saya disimpan di pelayan?",
        a: "Tidak. Tiada akaun, tiada iklan, tiada analitik. Semua rekod kekal pada telefon anda. Hanya koordinat dihantar ke Aladhan (waktu solat) dan OpenStreetMap (masjid & surau berhampiran).",
      },
      {
        q: "Bolehkah digunakan pada iPhone atau pelayar web?",
        a: "Anda boleh mencuba waktu solat, kiblat dan pemasa khusyuk dalam pratonton web, namun jeda aplikasi automatik hanya pada Android.",
      },
      {
        q: "Adakah waqt. benar-benar percuma?",
        a: "Ya — waktu solat, peringatan, kiblat, masjid & surau berhampiran, Mod Uzur dan Prayer Guard percuma tanpa iklan.",
      },
    ],
    termsLink: "Terma",
  },
  ar: {
    pill: "مجاني · بلا إعلانات · خصوصية أولاً",
    primaryCtaPlay: "حمّله من Google Play",
    primaryCtaApk: "نزّل تطبيق أندرويد (APK)",
    secondaryWebCta: "جرّب معاينة الويب",
    guardEyebrow: "بنية آمنة على أندرويد",
    guardHeading: "إذن الوصول للاستخدام — دون خدمة إمكانية الوصول.",
    guardSub:
      "معظم تطبيقات الحجب تطلب صلاحية إمكانية الوصول التي تقرأ الشاشة وتثير تحذيرات تطبيقات البنوك. يعتمد waqt. مساراً أكثر أماناً.",
    guardPoints: [
      {
        title: "لا يقرأ الشاشة أبداً",
        body: "يستخدم إذن Usage Access للتحقق من اسم حزمة التطبيق المفتوح في الذاكرة فقط. لا يقرأ الرسائل أو كلمات المرور أو محتوى الشاشة.",
      },
      {
        title: "متوافق مع تطبيقات البنوك",
        body: "لا يستخدم AccessibilityService ولا يرسم نوافذ عائمة دائمة فوق التطبيقات الأخرى، بل يفتح شاشة وقفة كاملة خاصة به.",
      },
      {
        title: "يتوقف تلقائياً خارج أوقات الصلاة",
        body: "يعمل waqt. Prayer Guard عند دخول وقت الصلاة فقط ويتوقف تلقائياً فور انتهاء النافذة أو جلسة الخشوع.",
      },
    ],
    faqEyebrow: "الأسئلة الشائعة",
    faqHeading: "إجابات واضحة قبل التثبيت.",
    faqs: [
      {
        q: "هل يتعارض waqt. مع تطبيقات البنوك؟",
        a: "لا. بإزالة خدمة إمكانية الوصول والنوافذ العائمة الدائمة، يتجنب التطبيق تحذيرات الحماية في تطبيقات البنوك.",
      },
      {
        q: "هل تُرسل سجلات صلاتي إلى أي خادم؟",
        a: "لا. بلا حسابات وبلا إعلانات وبلا تتبع. تبقى بياناتك على هاتفك، وتُرسل الإحداثيات فقط إلى Aladhan لأوقات الصلاة وOpenStreetMap للمساجد القريبة.",
      },
      {
        q: "هل يعمل على آيفون أو المتصفح؟",
        a: "يمكنك معاينة أوقات الصلاة والقبلة ومؤقت الخشوع على الويب، لكن الوقفة التلقائية للتطبيقات تتطلب أندرويد.",
      },
      {
        q: "هل التطبيق مجاني بالكامل؟",
        a: "نعم — أوقات الصلاة، التذكير، القبلة، المساجد القريبة، وضع العذر، وحارس الصلاة مجانية وبلا إعلانات.",
      },
    ],
    termsLink: "الشروط",
  },
};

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
  const p = PRODUCT_COPY[lang];
  const verse = TAKEOVER_SCRIPTURES.regular[0];
  const prayers = PRAYER_NAMES[lang];
  const primaryAndroidHref = PLAY_STORE_URL || APK_URL;
  const primaryAndroidLabel = PLAY_STORE_URL
    ? p.primaryCtaPlay
    : p.primaryCtaApk;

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
            waqt<span className="text-[var(--accent)]">.</span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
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
                  className={`min-h-10 rounded-full px-2.5 py-1 font-mono-num text-[11px] font-semibold uppercase transition ${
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
              href={primaryAndroidHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{primaryAndroidLabel}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto w-full max-w-5xl flex-1 px-5 py-10 sm:py-16">
        {/* Hero */}
        <section className="grid items-center gap-10 lg:grid-cols-[1.12fr_0.88fr]">
          <div>
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3 py-1 font-mono-num text-[11px] font-medium text-[var(--accent)]">
                <Sparkles className="h-3.5 w-3.5" />
                {p.pill}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)]">
                <ShieldCheck className="h-3.5 w-3.5 text-[var(--success)]" />
                {t.antiRiyaaPill}
              </span>
            </div>

            <h1 className="font-editorial text-5xl leading-[1.06] tracking-tight sm:text-6xl">
              {t.tagline}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {t.subcopy}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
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
                  className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  <Download className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span>{p.primaryCtaApk}</span>
                </a>
              ) : null}

              <a
                href={WEB_DEMO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-2xl border border-[var(--border-strong)] bg-[var(--bg-card)] px-4 py-3 text-xs font-semibold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <span>{p.secondaryWebCta}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)] rtl:rotate-180" />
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

          {/* Decorative Phone Preview (aria-hidden so screen readers don't hit static controls) */}
          <div aria-hidden="true" className="mx-auto w-full max-w-[360px]">
            <div className="relative overflow-hidden rounded-[36px] border border-[var(--border-strong)] bg-[var(--bg-phone)] p-5 shadow-2xl">
              <div className="pointer-events-none absolute -top-16 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-[var(--accent-glow)] blur-3xl" />

              <div className="relative mb-3 flex justify-center">
                <span className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-0.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                  {t.previewLabel}
                </span>
              </div>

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

              <div className="relative mt-4 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
                <div className="flex items-center justify-between gap-2 text-[10.5px] font-mono-num">
                  <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-[var(--text)]">
                    {prayers.zuhur}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
                    {t.previewPrayed}
                  </span>
                </div>

                <div className="mt-3 text-center">
                  <div className="ltr-num font-editorial text-4xl leading-none tracking-tight text-[var(--text)]">
                    00:14:22
                  </div>
                </div>

                <div className="mt-3.5 grid grid-cols-5 gap-1">
                  {previewPills.map((item) => (
                    <div
                      key={item.key}
                      className={`rounded-xl border py-1.5 text-center text-[10px] font-medium ${
                        item.active
                          ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--bg-phone)] text-[var(--text-muted)]"
                      }`}
                    >
                      {item.label}
                    </div>
                  ))}
                </div>
              </div>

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
                <div className="flex min-h-11 items-center justify-center gap-2 rounded-full bg-[var(--accent)] py-2.5 text-xs font-bold text-[var(--accent-text)]">
                  <Lock className="h-3.5 w-3.5" />
                  <span>{t.lockIn}</span>
                </div>
                <div className="rounded-full border border-[var(--border)] bg-[var(--bg-card)] py-2 text-center text-xs font-medium text-[var(--text-muted)]">
                  {t.holdSnooze}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Pillars */}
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

        {/* Privacy & Trust Architecture (Usage Access vs AccessibilityService) */}
        <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="font-mono-num text-[11px] uppercase tracking-wider text-[var(--success)]">
                {p.guardEyebrow}
              </span>
              <h2 className="font-editorial mt-1 text-3xl sm:text-4xl">
                {p.guardHeading}
              </h2>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[var(--text-muted)]">
              {p.guardSub}
            </p>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {p.guardPoints.map((pt) => (
              <div
                key={pt.title}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-4"
              >
                <div className="flex items-center gap-2 text-sm font-bold">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[var(--success)]" />
                  <span>{pt.title}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--text-muted)]">
                  {pt.body}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Authentic Sunnah Foundations */}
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

        {/* 2-Minute Android Setup */}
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

        {/* FAQ */}
        <section className="mt-10 rounded-3xl border border-[var(--border)] bg-[var(--bg-card)] p-6 sm:p-8">
          <div className="flex items-center gap-2 font-mono-num text-[11px] uppercase tracking-wider text-[var(--accent)]">
            <HelpCircle className="h-3.5 w-3.5" />
            <span>{p.faqEyebrow}</span>
          </div>
          <h2 className="font-editorial mt-1 text-3xl sm:text-4xl">
            {p.faqHeading}
          </h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {p.faqs.map((item) => (
              <div
                key={item.q}
                className="rounded-2xl border border-[var(--border)] bg-[var(--bg-phone)] p-4"
              >
                <h3 className="text-sm font-bold text-[var(--text)]">
                  {item.q}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.a}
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
            <span
              dir="ltr"
              className="inline-block font-editorial text-lg text-[var(--text)]"
            >
              waqt<span className="text-[var(--accent)]">.</span>
            </span>{" "}
            · {t.footerNote}
            <div dir="ltr" className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-start">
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
                {p.termsLink}
              </Link>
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
            </div>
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
