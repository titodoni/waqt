import { useEffect, useRef, useState } from "react";
import { Locale } from "@/lib/i18n";

const COUNTDOWN_START = 4;

const COPY: Record<
  Locale,
  {
    demo: (s: number) => string;
    paused: string;
    rest: string;
    fired: string;
    trigger: string;
    exit: string;
    aria: (p: string) => string;
    yourStory: string;
    ago: string;
    reel: string;
    reelTitle: string;
    caption: string;
    sponsored: string;
    carousel: string;
    carouselTitle: string;
  }
> = {
  en: {
    demo: (s) => `Demo · ${s}s`,
    paused: "Demo · paused",
    rest: "Rest Mode · off",
    fired: "Demo · Adhan",
    trigger: "Trigger Now",
    exit: "Exit",
    aria: (p) => `Instagram demo for ${p}`,
    yourStory: "Your story",
    ago: "Senopati · 14m ago",
    reel: "REEL · 0:24",
    reelTitle: "Late night espresso spots for after Taraweeh",
    caption: "Scroll through our top 7 quiet spots...",
    sponsored: "Sponsored",
    carousel: "CAROUSEL",
    carouselTitle: "Just one more reel before you get up...",
  },
  id: {
    demo: (s) => `Demo · ${s}d`,
    paused: "Demo · dijeda",
    rest: "Mode Udzur · nonaktif",
    fired: "Demo · Adzan",
    trigger: "Picu Sekarang",
    exit: "Keluar",
    aria: (p) => `Demo Instagram untuk ${p}`,
    yourStory: "Cerita Anda",
    ago: "Senopati · 14m lalu",
    reel: "REELS · 0:24",
    reelTitle: "Kedai espresso malam setelah Tarawih",
    caption: "Geser 7 tempat paling tenang kami...",
    sponsored: "Bersponsor",
    carousel: "CARROUSEL",
    carouselTitle: "Satu reel lagi sebelum bangun...",
  },
  ms: {
    demo: (s) => `Demo · ${s}s`,
    paused: "Demo · dijeda",
    rest: "Mod Uzur · tutup",
    fired: "Demo · Azan",
    trigger: "Cetus Sekarang",
    exit: "Keluar",
    aria: (p) => `Demo Instagram untuk ${p}`,
    yourStory: "Cerita anda",
    ago: "Senopati · 14m lalu",
    reel: "REEL · 0:24",
    reelTitle: "Kafe espreso lewat malam selepas Tarawih",
    caption: "Leret 7 tempat paling tenang kami...",
    sponsored: "Ditaja",
    carousel: "KARUSEL",
    carouselTitle: "Satu reel lagi sebelum bangun...",
  },
  ar: {
    demo: (s) => `تجربة · ${s} ث`,
    paused: "تجربة · متوقفة",
    rest: "وضع العذر · مفعّل",
    fired: "تجربة · الأذان",
    trigger: "شغّل الآن",
    exit: "خروج",
    aria: (p) => `تجربة إنستغرام لصلاة ${p}`,
    yourStory: "قصتك",
    ago: "سينوباتي · قبل ١٤ د",
    reel: "ريلز · 0:24",
    reelTitle: "مقاهي إسبريسو ليلية بعد التراويح",
    caption: "تصفّح أهدأ ٧ أماكن لدينا...",
    sponsored: "إعلان مموّل",
    carousel: "عرض دوّار",
    carouselTitle: "مقطع واحد آخر قبل أن تقوم...",
  },
};

interface IgSimulatorProps {
  lang: Locale;
  prayerName: string;
  clockFormatted: string;
  restMode: boolean;
  paused: boolean;
  onTriggerTakeover: () => void;
  onExit: () => void;
}

export function IgSimulator({
  lang,
  prayerName,
  clockFormatted,
  restMode,
  paused,
  onTriggerTakeover,
  onExit,
}: IgSimulatorProps) {
  const c = COPY[lang];
  const isRtl = lang === "ar";
  const [secondsLeft, setSecondsLeft] = useState(COUNTDOWN_START);
  const [fired, setFired] = useState(false);
  const triggerCbRef = useRef(onTriggerTakeover);
  const prevPausedRef = useRef(paused);

  useEffect(() => {
    triggerCbRef.current = onTriggerTakeover;
  }, [onTriggerTakeover]);

  // Reset the countdown once a takeover / snooze pause ends (auto or manual).
  useEffect(() => {
    if (prevPausedRef.current && !paused) {
      setSecondsLeft(COUNTDOWN_START);
      setFired(false);
    }
    prevPausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    if (restMode || paused || fired) return;
    if (secondsLeft <= 0) {
      setFired(true);
      triggerCbRef.current();
      return;
    }
    const timer = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, restMode, paused, fired]);

  const pillLabel = restMode
    ? c.rest
    : paused
      ? c.paused
      : fired
        ? c.fired
        : c.demo(Math.max(0, secondsLeft));

  return (
    <div
      dir="ltr"
      aria-label={c.aria(prayerName)}
      className="relative min-h-full bg-[#0c0b0a] text-[#f5f1ea] animate-fade-up"
    >
      {/* Floating pill — anchored inside the phone scroll area */}
      <div className="pointer-events-none sticky top-0 z-20 h-0">
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="pointer-events-auto absolute right-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-black/45 px-2.5 py-1.5 backdrop-blur-md"
        >
          <span
            data-testid="status-ig-countdown"
            aria-live="polite"
            className="flex items-center gap-1.5 font-mono-num text-[10px] tabular-nums text-white/70"
          >
            {!restMode && !paused && !fired && (
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] animate-breathe" />
            )}
            {pillLabel}
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              data-testid="button-ig-trigger"
              onClick={() => {
                if (!restMode) setFired(true);
                onTriggerTakeover();
              }}
              className="min-h-8 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-bold text-[#20150a]"
            >
              {c.trigger}
            </button>
            <button
              type="button"
              data-testid="button-ig-exit"
              onClick={onExit}
              className="min-h-8 rounded-full border border-white/20 px-2.5 py-1 text-[10px] text-white/80"
            >
              {c.exit}
            </button>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 pr-48 text-base font-bold">
        <span>Instagram</span>
        <span className="font-mono-num text-[11px] font-normal text-neutral-400">
          {clockFormatted}
        </span>
      </div>

      <div className="flex gap-3.5 overflow-x-auto border-b border-white/10 px-4 py-3 no-scrollbar">
        {["AB", "ZR", "MK", "HF", "LN"].map((initials, i) => (
          <div
            key={initials}
            className="flex shrink-0 flex-col items-center gap-1 text-[10.5px] text-neutral-400"
          >
            <div className="h-12 w-12 rounded-full bg-gradient-to-tr from-amber-500 via-rose-500 to-fuchsia-600 p-[2px]">
              <div className="flex h-full w-full items-center justify-center rounded-full border-2 border-black bg-neutral-900 text-xs font-bold text-white">
                {initials}
              </div>
            </div>
            <span dir={isRtl && i === 0 ? "rtl" : "ltr"}>
              {i === 0 ? c.yourStory : initials.toLowerCase()}
            </span>
          </div>
        ))}
      </div>

      <div dir={isRtl ? "rtl" : "ltr"}>
        <div className="border-b border-white/10 pb-3.5">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-[10px] font-semibold">
              JS
            </div>
            <div>
              <div dir="ltr">jakarta.slowbar</div>
              <div className="text-[10px] font-normal text-neutral-500">{c.ago}</div>
            </div>
          </div>
          <div className="mx-3 flex h-56 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#1b1c24] via-[#2b2434] to-[#191a21] p-4">
            <span className="font-mono-num text-[10px] tracking-wider text-neutral-400">{c.reel}</span>
            <div className="mt-1 text-lg font-bold leading-snug">{c.reelTitle}</div>
          </div>
          <p className="px-3.5 pt-2.5 text-xs text-neutral-300">
            <strong>jakarta.slowbar</strong> {c.caption}
          </p>
        </div>

        <div className="pb-6">
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-[10px] font-semibold">
              MF
            </div>
            <div>
              <div dir="ltr">minimal.fits</div>
              <div className="text-[10px] font-normal text-neutral-500">{c.sponsored}</div>
            </div>
          </div>
          <div className="mx-3 flex h-52 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#182328] via-[#243239] to-[#141a1d] p-4">
            <span className="font-mono-num text-[10px] tracking-wider text-neutral-400">{c.carousel}</span>
            <div className="mt-1 text-lg font-bold leading-snug">{c.carouselTitle}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
