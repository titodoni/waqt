import { Link } from "wouter";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ArrowLeft, BarChart2, Sun, User } from "lucide-react";
import { DICTIONARY, Locale, PRAYER_NAMES } from "@/lib/i18n";
import {
  DEFAULT_JAKARTA_TIMES,
  GenderMode,
  getActivePrayerWindow,
  getClockInTimezone,
  haversineMeters,
  isJumuahActive,
  MosqueItem,
  PrayerFormat,
  PrayerPlace,
  PrayerScheduleItem,
  ScoreBreakdown,
  parseTimeToMinutes,
  selectCalculationMethod,
} from "@/lib/islamic";
import {
  buildSeededSanctuary,
  createDefaultState,
  createFreshState,
  createResetState,
  DataMode,
  getWaqtServerSnapshot,
  getWaqtSnapshot,
  saveWaqtState,
  subscribeWaqtState,
  WaqtPersistedState,
} from "@/lib/storage";
import {
  getMosqueApiUrl,
  getPrayerApiUrl,
  isNativeAndroid,
  normalizePrayerApiResponse,
  WaqtGuard,
} from "@/lib/native";
import { CheckinOverlay } from "./CheckinOverlay";
import { IgSimulator } from "./IgSimulator";
import { KhushuOverlay } from "./KhushuOverlay";
import { MosquesSheet } from "./MosquesSheet";
import { NowTab } from "./NowTab";
import { OnboardingFlow } from "./OnboardingFlow";
import { StatsTab } from "./StatsTab";
import { TakeoverOverlay } from "./TakeoverOverlay";
import { YouTab } from "./YouTab";

type TabName = "now" | "stats" | "you";
type OverlayName = "takeover" | "khushu" | "checkin" | null;

export function WaqtApp({ initialDemo }: { initialDemo: boolean }) {
  const appState = useSyncExternalStore(
    subscribeWaqtState,
    getWaqtSnapshot,
    getWaqtServerSnapshot
  );

  const [tab, setTab] = useState<TabName>("now");
  const [selectedPrayerIdx, setSelectedPrayerIdx] = useState<number | null>(null);
  const [onboardingDismissed, setOnboardingDismissed] = useState(initialDemo);
  const [showIgDemo, setShowIgDemo] = useState(initialDemo);
  const [overlay, setOverlay] = useState<OverlayName>(null);
  const [selectedMinutes, setSelectedMinutes] = useState(10);
  const [toast, setToast] = useState<string | null>(null);
  const [nowTick, setNowTick] = useState(() => new Date());

  // Live API data
  const [schedule, setSchedule] =
    useState<PrayerScheduleItem[]>(DEFAULT_JAKARTA_TIMES);
  const [timezone, setTimezone] = useState("Asia/Jakarta");
  const [hijriDay, setHijriDay] = useState(13);
  const [hijriLabel, setHijriLabel] = useState("Hijri Day 13");
  const [sunrise, setSunrise] = useState("05:55");
  const [mosquesOpen, setMosquesOpen] = useState(false);
  const [mosqueRadius, setMosqueRadius] = useState<500 | 1000>(500);
  const [mosques, setMosques] = useState<MosqueItem[]>([]);
  const [mosqueSource, setMosqueSource] = useState("cached");
  const [mapsSearchUrl, setMapsSearchUrl] = useState(
    "https://www.google.com/maps/search/mosque"
  );
  const [mosquesLoading, setMosquesLoading] = useState(false);

  const showOnboarding =
    !appState.hasCompletedOnboarding && !onboardingDismissed;

  const isRtl = appState.lang === "ar";
  const t = DICTIONARY[appState.lang];

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(id);
  }, [toast]);

  // Sync HTML attributes cleanly (no setState in effect)
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", appState.theme);
    document.documentElement.setAttribute("dir", isRtl ? "rtl" : "ltr");
    document.documentElement.setAttribute("lang", appState.lang);
  }, [appState.theme, appState.lang, isRtl]);

  // Live prayer clock ticker (1s) + snooze wakeup check
  useEffect(() => {
    const id = setInterval(() => {
      setNowTick(new Date());
    }, 1_000);
    return () => clearInterval(id);
  }, []);

  const updateState = useCallback(
    (updater: (prev: WaqtPersistedState) => WaqtPersistedState) => {
      saveWaqtState(updater(getWaqtSnapshot()));
    },
    []
  );

  // Check snooze wakeup timer
  useEffect(() => {
    if (!appState.snoozeUntilMs || appState.restMode) return;
    const delay = appState.snoozeUntilMs - Date.now();
    if (delay <= 0) return;
    const id = setTimeout(() => {
      updateState((prev) => ({ ...prev, snoozeUntilMs: null }));
      setOverlay("takeover");
    }, delay);
    return () => clearTimeout(id);
  }, [appState.snoozeUntilMs, appState.restMode, updateState]);

  // Fetch prayer times for coords + calculation method
  useEffect(() => {
    const controller = new AbortController();
    async function fetchPrayers() {
      try {
        const url = getPrayerApiUrl(
          appState.lat,
          appState.lng,
          appState.calcMethod
        );
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) return;
        const json = (await res.json()) as unknown;
        const data = normalizePrayerApiResponse(json);
        if (data.schedule.length === 5) {
          setSchedule(data.schedule);
        }
        if (data.timezone) setTimezone(data.timezone);
        if (typeof data.hijriDay === "number") setHijriDay(data.hijriDay);
        if (data.hijriLabel) setHijriLabel(data.hijriLabel);
        if (data.sunrise) setSunrise(data.sunrise);
      } catch {
        // Ignore aborted or offline errors gracefully.
      }
    }
    fetchPrayers();
    return () => controller.abort();
  }, [appState.lat, appState.lng, appState.calcMethod]);

  // Sync state to Android native WaqtGuard plugin
  useEffect(() => {
    if (!isNativeAndroid()) return;
    WaqtGuard.syncState({
      restMode: appState.restMode,
      blockedApps: appState.blockedApps,
      scheduleJson: JSON.stringify(schedule),
      theme: appState.theme,
      lang: appState.lang,
    }).catch(() => {});
  }, [
    appState.restMode,
    appState.blockedApps,
    appState.theme,
    appState.lang,
    schedule,
  ]);

  // Reconcile native Android snooze / completion updates back into localStorage
  useEffect(() => {
    if (!isNativeAndroid()) return;
    const syncBack = async () => {
      try {
        const pending = await WaqtGuard.consumePendingUpdates();
        if (
          pending.snoozeCountDelta > 0 ||
          pending.reclaimedMinutesDelta > 0 ||
          pending.snoozeUntilMs
        ) {
          updateState((prev) => ({
            ...prev,
            snoozeCount: prev.snoozeCount + pending.snoozeCountDelta,
            snoozeUntilMs: pending.snoozeUntilMs ?? prev.snoozeUntilMs,
            reclaimedMinutes:
              prev.reclaimedMinutes + pending.reclaimedMinutesDelta,
          }));
        }
      } catch {
        // Ignore bridge errors.
      }
    };
    syncBack();
    const onVis = () => {
      if (document.visibilityState === "visible") syncBack();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [updateState]);

  // Fetch nearby mosques when sheet is opened or radius/coords change
  useEffect(() => {
    if (!mosquesOpen && mosques.length > 0) return;
    const controller = new AbortController();
    async function fetchMosques() {
      setMosquesLoading(true);
      try {
        const url = getMosqueApiUrl(appState.lat, appState.lng, mosqueRadius);
        const res = await fetch(url, { signal: controller.signal });
        if (!res.ok) return;
        const data = (await res.json()) as {
          source?: string;
          mosques?: MosqueItem[];
          mapsSearchUrl?: string;
        };
        setMosqueSource(data.source ?? "cached");
        setMosques(data.mosques ?? []);
        if (data.mapsSearchUrl) setMapsSearchUrl(data.mapsSearchUrl);
      } catch {
        // Ignore aborted fetches.
      } finally {
        setMosquesLoading(false);
      }
    }
    fetchMosques();
    return () => controller.abort();
  }, [mosquesOpen, mosqueRadius, appState.lat, appState.lng, mosques.length]);

  const jumuah = isJumuahActive(
    appState.gender,
    appState.fridayPreview,
    timezone
  );
  const { currentIdx, nextIdx, progressPct, minutesRemaining, clockFormatted } =
    getActivePrayerWindow(schedule, nowTick, timezone);
  const clockForSunrise = getClockInTimezone(nowTick, timezone);
  const secNow =
    clockForSunrise.hours * 3600 + clockForSunrise.minutes * 60 + nowTick.getSeconds();
  const fajrStartSec = parseTimeToMinutes(schedule[0]?.time ?? "04:30") * 60;
  const sunriseSec = parseTimeToMinutes(sunrise) * 60;
  const nextStartSec = parseTimeToMinutes(schedule[nextIdx]?.time ?? "00:00") * 60;
  const nextCountdownSeconds = (nextStartSec - secNow + 86400) % 86400;
  const fajrWindowOpen = currentIdx === 0 && secNow < sunriseSec;
  const fajrClosed = currentIdx === 0 && !fajrWindowOpen;
  const sunriseCountdownSeconds = Math.max(0, sunriseSec - secNow);
  const heroProgressPct = fajrWindowOpen
    ? Math.min(100, Math.max(0, ((secNow - fajrStartSec) / Math.max(1, sunriseSec - fajrStartSec)) * 100))
    : fajrClosed
      ? Math.min(100, Math.max(0, ((secNow - sunriseSec) / Math.max(1, nextStartSec - sunriseSec)) * 100))
      : progressPct;

  const prayerIdx = selectedPrayerIdx ?? currentIdx;
  // Friday presence is universal; only Brothers' Dhuhr check-in becomes Jumu'ah.
  const jumuahCheckin = jumuah && appState.gender === "brother";
  const activePrayer = schedule[prayerIdx] ?? schedule[1];
  const authorityMethod = appState.calcMethod || selectCalculationMethod(appState.lat, appState.lng);
  const calculationAuthority =
    authorityMethod === 20 ? "KEMENAG" :
    authorityMethod === 17 ? "JAKIM" :
    authorityMethod === 4 ? "Umm al-Qura" :
    authorityMethod === 5 ? "Egyptian Authority" :
    authorityMethod === 2 ? "ISNA" : "Muslim World League";
  const qiblaDistanceKm = Math.round(haversineMeters(appState.lat, appState.lng, 21.4225, 39.8262) / 1000);
  const prayerNames = PRAYER_NAMES[appState.lang];
  const activePrayerName =
    prayerIdx === 1 && jumuahCheckin
      ? prayerNames.jumuah
      : prayerNames[activePrayer.key];

  const activeDayIndex = Math.max(0, Math.min(29, hijriDay - 1));

  const targetMinutes = prayerIdx === 1 && jumuahCheckin ? 45 : 10;

  function handleResetLocalData() {
    if (!window.confirm(t.resetConfirm)) return;
    setOverlay(null);
    setShowIgDemo(false);
    setMosquesOpen(false);
    setSelectedPrayerIdx(null);
    setTab("now");
    setOnboardingDismissed(false);
    saveWaqtState(createResetState());
    showToast(t.resetData);
  }

  function handleRefreshGps() {
    if (!("geolocation" in navigator)) {
      showToast(t.gpsUnavailableToast);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        updateState((prev) => ({
          ...prev,
          lat: Number(pos.coords.latitude.toFixed(4)),
          lng: Number(pos.coords.longitude.toFixed(4)),
          cityLabel: "GPS Synced",
        }));
        showToast(t.gpsSyncedToast);
      },
      () => {
        showToast(t.gpsDeniedToast);
      },
      { timeout: 5000 }
    );
  }

  function handleToggleRestMode() {
    updateState((prev) => {
      const nextRest = !prev.restMode;
      if (!nextRest) {
        return { ...prev, restMode: false };
      }
      // Persist "lit-rest" on unlogged slots of the current day so streak stays protected
      const nextSanctuary = prev.sanctuaryDays.map((row, idx) => {
        if (idx !== activeDayIndex) return row;
        return row.map((cell) => (cell === "empty" ? "lit-rest" : cell));
      });
      return {
        ...prev,
        restMode: true,
        sanctuaryDays: nextSanctuary,
      };
    });
  }

  function handleSwitchDataMode(mode: DataMode) {
    if (mode === "fresh") {
      updateState((prev) => createFreshState(prev));
    } else {
      updateState((prev) => ({
        ...createDefaultState(),
        hasCompletedOnboarding: prev.hasCompletedOnboarding,
        theme: prev.theme,
        lang: prev.lang,
        gender: prev.gender,
        calcMethod: prev.calcMethod,
        sanctuaryDays: buildSeededSanctuary(activeDayIndex),
      }));
    }
  }

  function handleLogPrayer(
    format: PrayerFormat,
    _place: PrayerPlace,
    breakdown: ScoreBreakdown
  ) {
    updateState((prev) => {
      const alreadyDone = prev.todayStatus[activePrayer.key].startsWith("done");
      const nextSanctuary = prev.sanctuaryDays.map((row, idx) => {
        if (idx !== activeDayIndex) return row;
        const copy = [...row];
        copy[prayerIdx] = format === "jamaah" ? "lit-jamaah" : "lit-solo";
        return copy;
      });
      return {
        ...prev,
        score: alreadyDone ? prev.score : prev.score + breakdown.total,
        reclaimedMinutes: alreadyDone
          ? prev.reclaimedMinutes
          : prev.reclaimedMinutes + selectedMinutes,
        snoozeCount: 0,
        snoozeUntilMs: null,
        todayStatus: {
          ...prev.todayStatus,
          [activePrayer.key]: format === "jamaah" ? "done-jamaah" : "done-solo",
        },
        sanctuaryDays: nextSanctuary,
      };
    });
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={appState.lang}
      className="min-h-dvh bg-[var(--bg-canvas)] text-[var(--text)] md:px-4 md:py-5"
    >
      {/* Desktop Studio Bar (hidden on mobile to eliminate nested chrome) */}
      <div className="mx-auto mb-4 hidden max-w-md items-center justify-between gap-2 md:flex">
        <Link
          href="/"
          className="inline-flex min-h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-semibold text-[var(--text-muted)] transition hover:border-[var(--border-strong)] hover:text-[var(--text)]"
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{t.homeNav}</span>
        </Link>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              setOverlay(null);
              setOnboardingDismissed(true);
              setShowIgDemo(true);
            }}
            className="min-h-9 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3 py-1.5 font-mono-num text-[11px] font-semibold text-[var(--accent)]"
          >
            {t.igDemoBtn}
          </button>
          <button
            type="button"
            onClick={() => {
              setOverlay(null);
              setShowIgDemo(false);
              setOnboardingDismissed(false);
              updateState((prev) => ({
                ...prev,
                hasCompletedOnboarding: false,
              }));
            }}
            className="min-h-9 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 font-mono-num text-[11px] text-[var(--text-muted)]"
          >
            {t.onboardingBtn}
          </button>
        </div>
      </div>

      {/* App Shell: Full-screen native feel on mobile, 390px showcase frame on desktop */}
      <div className="relative mx-auto flex h-dvh w-full flex-col overflow-hidden bg-[var(--bg-phone)] md:h-[790px] md:max-h-[calc(100vh-90px)] md:min-h-[620px] md:max-w-[390px] md:rounded-[44px] md:border-[8px] md:border-[#514c45] md:shadow-[0_32px_80px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,.2)]">
        {/* Toast */}
        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="absolute left-1/2 top-4 z-50 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--text)] px-3.5 py-2 text-xs font-semibold text-[var(--bg-phone)] shadow-xl md:top-12"
          >
            {toast}
          </div>
        )}

        {/* Desktop-only Fake Status Bar */}
        <div
          dir="ltr"
          className="relative z-30 hidden h-11 shrink-0 items-center justify-between px-6 pt-2 font-mono-num text-xs font-semibold md:flex"
        >
          <span>{clockFormatted}</span>
          <div className="absolute left-1/2 top-2.5 h-6 w-24 -translate-x-1/2 rounded-full bg-black" />
          <div className="flex items-center gap-1.5 text-[11px]">
            <span>5G</span>
            <span>{timezone.split("/")[1] ?? "Local"}</span>
          </div>
        </div>

        {/* Main Viewport */}
        <div className="flex-1 overflow-y-auto no-scrollbar">
          {showOnboarding ? (
            <OnboardingFlow
              lang={appState.lang}
              hijriLabel={hijriLabel}
              gender={appState.gender}
              primaryTrap={appState.primaryTrap}
              goal={appState.goal}
              cityLabel={appState.cityLabel}
              onSetGender={(gender) =>
                updateState((prev) => ({ ...prev, gender }))
              }
              onSetTrap={(trap) =>
                updateState((prev) => ({
                  ...prev,
                  primaryTrap: trap,
                  blockedApps: prev.blockedApps.includes(trap)
                    ? prev.blockedApps
                    : [...prev.blockedApps, trap],
                }))
              }
              onSetGoal={(goal) => updateState((prev) => ({ ...prev, goal }))}
              onComplete={(jumpDemo) => {
                updateState((prev) => ({
                  ...prev,
                  hasCompletedOnboarding: true,
                }));
                setOnboardingDismissed(true);
                if (jumpDemo) setShowIgDemo(true);
              }}
            />
          ) : showIgDemo ? (
            <IgSimulator
              lang={appState.lang}
              prayerName={activePrayerName}
              clockFormatted={clockFormatted}
              restMode={appState.restMode}
              paused={
                overlay !== null ||
                Boolean(appState.snoozeUntilMs && appState.snoozeUntilMs > Date.now())
              }
              onTriggerTakeover={() => {
                if (appState.restMode) {
                  showToast(t.restOnToast);
                  return;
                }
                setSelectedMinutes(targetMinutes);
                setOverlay("takeover");
              }}
              onExit={() => setShowIgDemo(false)}
            />
          ) : tab === "now" ? (
            <NowTab
              lang={appState.lang}
              hijriLabel={hijriLabel}
              sunrise={sunrise}
              cityLabel={appState.cityLabel}
              calculationAuthority={calculationAuthority}
              qiblaDistanceKm={qiblaDistanceKm}
              streak={appState.streak}
              restMode={appState.restMode}
              jumuahActive={jumuah}
              primaryTrap={appState.primaryTrap}
              snoozeCount={appState.snoozeCount}
              schedule={schedule}
              currentIdx={currentIdx}
              nextIdx={nextIdx}
              selectedIdx={selectedPrayerIdx}
              jumuahCheckin={jumuahCheckin}
              progressPct={heroProgressPct}
              nextCountdownSeconds={nextCountdownSeconds}
              sunriseCountdownSeconds={sunriseCountdownSeconds}
              fajrWindowOpen={fajrWindowOpen}
              fajrClosed={fajrClosed}
              todayStatus={appState.todayStatus}
              nearestMosque={mosques[0] ?? null}
              mosqueRadius={mosqueRadius}
              onLockInClick={() => {
                if (appState.todayStatus[activePrayer.key].startsWith("done")) {
                  setOverlay("checkin");
                } else {
                  setSelectedMinutes(targetMinutes);
                  setOverlay("takeover");
                }
              }}
              onDemoClick={() => setShowIgDemo(true)}
              onOpenMosques={() => setMosquesOpen(true)}
              onResumeRest={handleToggleRestMode}
              onPrayerTileClick={(idx) =>
                setSelectedPrayerIdx((prev) =>
                  prev === idx || idx === currentIdx ? null : idx
                )
              }
              onClearSelection={() => setSelectedPrayerIdx(null)}
            />
          ) : tab === "stats" ? (
            <StatsTab
              lang={appState.lang}
              gender={appState.gender}
              dataMode={appState.dataMode}
              activeDayIndex={activeDayIndex}
              score={appState.score}
              streak={appState.streak}
              reclaimedMinutes={appState.reclaimedMinutes}
              todayStatus={appState.todayStatus}
              sanctuaryDays={appState.sanctuaryDays}
              onSwitchDataMode={handleSwitchDataMode}
            />
          ) : (
            <YouTab
              lang={appState.lang}
              theme={appState.theme}
              gender={appState.gender}
              calcMethod={appState.calcMethod}
              fridayPreview={appState.fridayPreview}
              restMode={appState.restMode}
              blockedApps={appState.blockedApps}
              cityLabel={appState.cityLabel}
              privacyState={appState}
              onResetLocalData={handleResetLocalData}
              onSetLang={(lang: Locale) =>
                updateState((prev) => ({ ...prev, lang }))
              }
              onToggleTheme={() =>
                updateState((prev) => ({
                  ...prev,
                  theme: prev.theme === "dark" ? "light" : "dark",
                }))
              }
              onSetGender={(gender: GenderMode) =>
                updateState((prev) => ({ ...prev, gender }))
              }
              onSetCalcMethod={(calcMethod: number) =>
                updateState((prev) => ({ ...prev, calcMethod }))
              }
              onToggleFridayPreview={() =>
                updateState((prev) => ({
                  ...prev,
                  fridayPreview: !prev.fridayPreview,
                }))
              }
              onToggleRestMode={handleToggleRestMode}
              onToggleBlockedApp={(app) =>
                updateState((prev) => {
                  const has = prev.blockedApps.includes(app);
                  if (has && prev.blockedApps.length === 1) {
                    showToast(t.keepOneAppToast);
                    return prev;
                  }
                  const nextApps = has
                    ? prev.blockedApps.filter((a) => a !== app)
                    : [...prev.blockedApps, app];
                  return {
                    ...prev,
                    blockedApps: nextApps,
                    primaryTrap: nextApps[0],
                  };
                })
              }
              onRefreshGps={handleRefreshGps}
              onInviteFriend={async () => {
                try {
                  await navigator.clipboard.writeText(window.location.origin);
                } catch {
                  // Ignore clipboard errors.
                }
                showToast(t.inviteCopiedToast);
              }}
            />
          )}
        </div>

        {/* Conditional Overlays (clean mount resets state with zero useEffect setState) */}
        {overlay === "takeover" && (
          <TakeoverOverlay
            lang={appState.lang}
            prayerName={activePrayerName}
            jumuahActive={jumuahCheckin && prayerIdx === 1}
            primaryTrap={appState.primaryTrap}
            snoozeCount={appState.snoozeCount}
            minutesRemaining={minutesRemaining}
            selectedMinutes={selectedMinutes}
            nearestMosque={mosques[0] ?? null}
            mosqueRadius={mosqueRadius}
            onSelectMinutes={setSelectedMinutes}
            onLockIn={() => setOverlay("khushu")}
            onSnoozeWithReason={(reason) => {
              updateState((prev) => ({
                ...prev,
                snoozeCount: prev.snoozeCount + 1,
                snoozeUntilMs: Date.now() + 5 * 60 * 1000,
              }));
              setOverlay(null);
              showToast(t.snoozedToast(reason));
            }}
            onOpenMosques={() => setMosquesOpen(true)}
            onToast={showToast}
          />
        )}

        {overlay === "khushu" && (
          <KhushuOverlay
            key={`khushu-${selectedMinutes}`}
            lang={appState.lang}
            prayerName={activePrayerName}
            minutes={selectedMinutes}
            lat={appState.lat}
            lng={appState.lng}
            onFinishToCheckin={() => setOverlay("checkin")}
            onToast={showToast}
          />
        )}

        {overlay === "checkin" && (
          <CheckinOverlay
            key={`checkin-${activePrayer.key}-${appState.gender}`}
            lang={appState.lang}
            prayerKey={activePrayer.key}
            prayerName={activePrayerName}
            gender={appState.gender}
            snoozeCount={appState.snoozeCount}
            alreadyLogged={appState.todayStatus[activePrayer.key].startsWith("done")}
            jumuahActive={jumuahCheckin && prayerIdx === 1}
            onLogPrayer={handleLogPrayer}
            onSnoozeMore={() => {
              updateState((prev) => ({
                ...prev,
                snoozeCount: prev.snoozeCount + 1,
                snoozeUntilMs: Date.now() + 5 * 60 * 1000,
              }));
              setOverlay(null);
              showToast(t.snoozedToast("Snooze"));
            }}
            onGoToStats={() => {
              setOverlay(null);
              setShowIgDemo(false);
              setTab("stats");
            }}
            onGoToNow={() => {
              setOverlay(null);
              setShowIgDemo(false);
              setSelectedPrayerIdx(null);
              setTab("now");
            }}
          />
        )}

        <MosquesSheet
          open={mosquesOpen}
          lang={appState.lang}
          radius={mosqueRadius}
          source={mosqueSource}
          loading={mosquesLoading}
          mosques={mosques}
          mapsSearchUrl={mapsSearchUrl}
          onChangeRadius={setMosqueRadius}
          onClose={() => setMosquesOpen(false)}
        />

        {/* Bottom Nav (3 Tabs) */}
        {!showOnboarding && !showIgDemo && overlay === null && (
          <nav
            aria-label="Primary"
            className="relative grid h-[calc(68px+env(safe-area-inset-bottom))] shrink-0 grid-cols-3 gap-2 border-t border-[var(--border)] bg-[var(--bg-phone)]/85 px-4 pb-[calc(12px+env(safe-area-inset-bottom))] pt-1.5 backdrop-blur-xl"
          >
            <button
              type="button"
              aria-current={tab === "now" ? "page" : undefined}
              onClick={() => setTab("now")}
                 className={`relative flex flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition ${
                tab === "now"
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {tab === "now" && <span className="absolute top-0.5 h-0.5 w-7 rounded-full bg-[var(--accent)]" />}
              <Sun className="h-[18px] w-[18px]" strokeWidth={1.7} />
              <span>{t.navNow}</span>
            </button>
            <button
              type="button"
              aria-current={tab === "stats" ? "page" : undefined}
              onClick={() => setTab("stats")}
                 className={`relative flex flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition ${
                tab === "stats"
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {tab === "stats" && <span className="absolute top-0.5 h-0.5 w-7 rounded-full bg-[var(--accent)]" />}
              <BarChart2 className="h-[18px] w-[18px]" strokeWidth={1.7} />
              <span>{t.navStats}</span>
            </button>
            <button
              type="button"
              aria-current={tab === "you" ? "page" : undefined}
              onClick={() => setTab("you")}
                 className={`relative flex flex-col items-center justify-center gap-1 rounded-xl text-[11px] font-semibold transition ${
                tab === "you"
                  ? "text-[var(--accent)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {tab === "you" && <span className="absolute top-0.5 h-0.5 w-7 rounded-full bg-[var(--accent)]" />}
              <User className="h-[18px] w-[18px]" strokeWidth={1.7} />
              <span>{t.navYou}</span>
            </button>
          </nav>
        )}

        {/* Desktop-only Home Indicator */}
        <div className="hidden h-5 shrink-0 items-center justify-center md:flex">
          <div className="h-1 w-28 rounded-full bg-[var(--text)] opacity-25" />
        </div>
      </div>
    </div>
  );
}
