import { useEffect, useRef, useState } from "react";
import { Clock, Compass } from "lucide-react";
import { DICTIONARY, KHUSHU_SCRIPTURES, Locale } from "@/lib/i18n";
import { calculateQiblaBearing, formatCompassDirection } from "@/lib/islamic";

interface KhushuOverlayProps {
  lang: Locale;
  prayerName: string;
  minutes: number;
  lat: number;
  lng: number;
  onFinishToCheckin: () => void;
  onToast: (msg: string) => void;
}

interface OrientationEventWithWebkit extends DeviceOrientationEvent {
  webkitCompassHeading?: number;
}

interface OrientationConstructorWithPerm {
  requestPermission?: () => Promise<"granted" | "denied">;
}

export function KhushuOverlay({
  lang,
  prayerName,
  minutes,
  lat,
  lng,
  onFinishToCheckin,
  onToast,
}: KhushuOverlayProps) {
  const [viewMode, setViewMode] = useState<"timer" | "qibla">("timer");
  const [endTimeMs] = useState(() => Date.now() + minutes * 60 * 1000);
  const [secondsLeft, setSecondsLeft] = useState(minutes * 60);
  const [verseIdx, setVerseIdx] = useState(0);
  const [heading, setHeading] = useState(0);
  const [sensorLive, setSensorLive] = useState(false);
  const [simulateCompass, setSimulateCompass] = useState(false);
  const [leaveWarn, setLeaveWarn] = useState(false);

  const finishCbRef = useRef(onFinishToCheckin);
  const toastCbRef = useRef(onToast);

  useEffect(() => {
    finishCbRef.current = onFinishToCheckin;
    toastCbRef.current = onToast;
  }, [onFinishToCheckin, onToast]);

  // Timestamp-based countdown (accurate across background tab pauses)
  useEffect(() => {
    const id = setInterval(() => {
      const rem = Math.max(0, Math.ceil((endTimeMs - Date.now()) / 1000));
      setSecondsLeft(rem);
      if (rem <= 0) {
        clearInterval(id);
        finishCbRef.current();
      }
    }, 500);
    return () => clearInterval(id);
  }, [endTimeMs]);

  // Real visibilitychange leave detection
  useEffect(() => {
    const t = DICTIONARY[lang];
    const onVisibility = () => {
      if (document.visibilityState === "hidden") {
        setLeaveWarn(true);
      } else if (document.visibilityState === "visible") {
        toastCbRef.current(t.leaveWarningTitle);
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [lang]);

  // Live compass sensors
  useEffect(() => {
    if (viewMode !== "qibla") return;

    const handleOrientation = (ev: Event) => {
      const e = ev as OrientationEventWithWebkit;
      if (typeof e.webkitCompassHeading === "number") {
        setHeading(Math.round(e.webkitCompassHeading));
        setSensorLive(true);
      } else if (typeof e.alpha === "number") {
        setHeading(Math.round((360 - e.alpha) % 360));
        setSensorLive(true);
      }
    };

    window.addEventListener("deviceorientationabsolute", handleOrientation);
    window.addEventListener("deviceorientation", handleOrientation);
    return () => {
      window.removeEventListener("deviceorientationabsolute", handleOrientation);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [viewMode]);

  const t = DICTIONARY[lang];
  const qiblaBearing = calculateQiblaBearing(lat, lng);
  const qiblaCardinal = formatCompassDirection(qiblaBearing, lang);

  const relAngle = (qiblaBearing - heading + 360) % 360;
  const diff = Math.min(relAngle, 360 - relAngle);
  const aligned = diff <= 5;

  const verse = KHUSHU_SCRIPTURES[verseIdx % KHUSHU_SCRIPTURES.length];
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const ss = String(secondsLeft % 60).padStart(2, "0");

  async function enableIosCompass() {
    const ctor = window.DeviceOrientationEvent as unknown as
      | OrientationConstructorWithPerm
      | undefined;
    if (ctor && typeof ctor.requestPermission === "function") {
      try {
        const res = await ctor.requestPermission();
        if (res === "granted") {
          setSensorLive(true);
          onToast(t.sensorActive);
        }
      } catch {
        onToast(t.calibrateDemo);
      }
    } else {
      onToast(t.calibrateDemo);
    }
  }

  return (
    <div className="absolute inset-0 z-30 flex flex-col overflow-hidden bg-[var(--bg-phone)] px-5 pb-3 pt-3 md:pt-10 animate-fade-up">
      <div className="no-scrollbar min-h-0 flex-1 overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-2.5 py-1 font-mono-num text-[10px] font-semibold text-[var(--accent)]">
          <Clock className="h-3 w-3" />
          <span>{t.khushuTag}</span>
        </span>
        <span className="ltr-num rounded-full border border-[var(--border)] bg-[var(--bg-pill)] px-2.5 py-1 font-mono-num text-[10.5px] text-[var(--text-muted)]">
          {t.qiblaTab} {qiblaBearing}° {qiblaCardinal}
        </span>
      </div>

      {/* Mode Switch */}
      <div className="mt-2 text-center">
        <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {prayerName} · {t.lockedInSub}
        </div>

        <div className="mx-auto mt-2 inline-grid grid-cols-2 gap-1 rounded-full border border-[var(--border)] bg-[var(--bg-pill)] p-1">
          <button
            type="button"
            onClick={() => setViewMode("timer")}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "timer"
                ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>{t.timerTab}</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode("qibla")}
            className={`inline-flex min-h-9 items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
              viewMode === "qibla"
                ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
                : "text-[var(--text-muted)]"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            <span>{t.qiblaTab}</span>
          </button>
        </div>

        {viewMode === "qibla" && <div dir="ltr" className="ltr-num mt-2 text-center font-mono-num text-xs text-[var(--text-muted)]">{mm}:{ss} · {t.dunyaPause}</div>}
        {/* Central Ring */}
        {viewMode === "timer" ? (
          <div
            className="relative mx-auto my-2 flex h-[156px] w-[156px] items-center justify-center"
            dir="ltr"
          >
            <div className="absolute inset-0 rounded-full border border-[var(--border-strong)] animate-breathe" />
            <svg className="absolute inset-0 -rotate-90" viewBox="0 0 196 196" aria-hidden="true">
              <circle cx="98" cy="98" r="91" fill="none" stroke="var(--border)" strokeWidth="2" />
              <circle cx="98" cy="98" r="91" fill="none" stroke="var(--accent)" strokeWidth="2.5" strokeLinecap="round" strokeDasharray={2 * Math.PI * 91} strokeDashoffset={(2 * Math.PI * 91) * (1 - secondsLeft / (minutes * 60))} />
            </svg>
            <div>
              <div className="ltr-num font-mono-num text-4xl font-medium tracking-tight">
                {mm}:{ss}
              </div>
              <div className="mt-1 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
                {t.dunyaPause}
              </div>
            </div>
          </div>
        ) : (
          <div className="my-2 flex flex-col items-center" dir="ltr">
            <div
              className={`relative flex h-[192px] w-[192px] items-center justify-center rounded-full border-2 bg-[radial-gradient(circle,var(--bg-card-2)_0%,var(--bg-phone)_78%)] transition ${
                aligned
                  ? "border-[var(--success)] shadow-[0_0_28px_rgba(111,209,158,0.28)]"
                  : "border-[var(--border-strong)]"
              }`}
            >
              {/* Cardinal Rose */}
              <div
                className="absolute inset-2.5 rounded-full transition-transform duration-100"
                style={{ transform: `rotate(${-heading}deg)` }}
              >
                <span className="absolute left-1/2 top-1 -translate-x-1/2 font-mono-num text-[10px] font-bold text-[var(--warn)]">
                  {t.cardinalN}
                </span>
                <span className="absolute bottom-1 left-1/2 -translate-x-1/2 font-mono-num text-[10px] font-bold text-[var(--text-muted)]">
                  {t.cardinalS}
                </span>
                <span className="absolute right-1.5 top-1/2 -translate-y-1/2 font-mono-num text-[10px] font-bold text-[var(--text-muted)]">
                  {t.cardinalE}
                </span>
                <span className="absolute left-1.5 top-1/2 -translate-y-1/2 font-mono-num text-[10px] font-bold text-[var(--text-muted)]">
                  {t.cardinalW}
                </span>
              </div>

              {/* Kaaba Pointer */}
              <div
                className="absolute inset-4 flex justify-center transition-transform duration-100"
                style={{ transform: `rotate(${relAngle}deg)` }}
              >
                <div className="relative h-1/2 w-1 rounded-full bg-gradient-to-t from-transparent to-[var(--accent)]">
                  <div
                    className={`absolute -top-1.5 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rounded border-2 border-[var(--bg-phone)] ${
                      aligned
                        ? "bg-[var(--success)] shadow-[0_0_12px_var(--success)]"
                        : "bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]"
                    }`}
                  />
                </div>
              </div>

              {/* Readout */}
              <div className="relative z-10 rounded-xl border border-[var(--border)] bg-[var(--bg-card)] px-2.5 py-1.5 text-center">
                <div className="font-mono-num text-sm font-bold">
                  {qiblaBearing}°
                </div>
                <div
                  className={`font-mono-num text-[9px] font-semibold ${
                    aligned ? "text-[var(--success)]" : "text-[var(--text-muted)]"
                  }`}
                >
                  {aligned
                    ? t.alignedLbl
                    : relAngle <= 180
                      ? t.turnRight(Math.round(relAngle))
                      : t.turnLeft(Math.round(360 - relAngle))}
                </div>
              </div>
            </div>

            <div className="mt-2 w-full max-w-[230px]">
              <div className="flex items-center justify-between font-mono-num text-[10px] text-[var(--text-muted)]">
                <button
                  type="button"
                  onClick={enableIosCompass}
                  className="underline decoration-dotted"
                >
                  {sensorLive ? t.sensorActive : t.calibrateDemo}
                </button>
                <span>{heading}°</span>
              </div>
              <button type="button" onClick={() => setSimulateCompass((value) => !value)} className="mt-2 min-h-9 rounded-full border border-[var(--border)] px-3 text-[10px] text-[var(--text-muted)]">{t.simulateNoSensor}</button>
              {simulateCompass && <input type="range" aria-label={t.simulateNoSensor} min={0} max={359} value={heading} onChange={(e) => setHeading(Number(e.target.value))} className="mt-1 w-full accent-[var(--accent)]" />}
            </div>
          </div>
        )}
      </div>

      {/* Curated Khushu Verse / Hadith */}
      <div className="mt-1 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3">
        <p
          dir="rtl"
          lang="ar"
          className="font-arabic text-right text-base leading-[1.7]"
        >
          {verse.ar}
        </p>
        {lang !== "ar" && (
          <p className="mt-1 text-[11px] leading-relaxed text-[var(--text-muted)]">
            {verse.tr[lang]}
          </p>
        )}
        <div className="mt-1 flex items-center justify-between font-mono-num text-[10px] text-[var(--accent)]">
          <span>{verse.cite}</span>
          <button
            type="button"
            onClick={() => setVerseIdx((i) => i + 1)}
            className="min-h-8 px-1 text-[var(--text-muted)] hover:text-[var(--text)]"
          >
            {t.nextVerse}
          </button>
        </div>
      </div>

      {leaveWarn && (
        <div className="mt-2.5 rounded-xl border border-[var(--warn)] bg-[var(--warn-soft)] px-3 py-2 text-[11.5px] leading-relaxed">
          <strong>{t.leaveWarningTitle}</strong> {t.leaveWarningBody}
        </div>
      )}
      </div>

      <div className="flex shrink-0 flex-col gap-1 bg-[var(--bg-phone)] pt-2">
        <button
          type="button"
          data-testid="button-khushu-checkin"
          onClick={onFinishToCheckin}
          className="min-h-12 w-full rounded-2xl bg-[var(--accent)] py-3.5 text-sm font-bold text-[var(--accent-text)]"
        >
          {t.ivePrayedCheckIn}
        </button>
        <button
          type="button"
          onClick={() => {
            setLeaveWarn(true);
            onToast(t.leaveWarningTitle);
          }}
          className="min-h-8 w-full py-1 text-[10px] text-[var(--text-dim)]"
        >
          {t.simulateLeaveBtn}
        </button>
      </div>
    </div>
  );
}
