import { useEffect, useState } from "react";
import { Globe, MapPin, Moon, Share2, ShieldCheck, Smartphone, Sun } from "lucide-react";
import { DICTIONARY, Locale } from "@/lib/i18n";
import { CALC_METHODS, GenderMode } from "@/lib/islamic";
import {
  isNativeAndroid,
  WaqtGuard,
  WaqtGuardPermissions,
} from "@/lib/native";
import { ThemeMode, WaqtPersistedState } from "@/lib/storage";

interface YouTabProps {
  lang: Locale;
  theme: ThemeMode;
  gender: GenderMode;
  calcMethod: number;
  fridayPreview: boolean;
  restMode: boolean;
  blockedApps: string[];
  cityLabel: string;
  privacyState: WaqtPersistedState;
  onResetLocalData: () => void;
  onSetLang: (lang: Locale) => void;
  onToggleTheme: () => void;
  onSetGender: (g: GenderMode) => void;
  onSetCalcMethod: (method: number) => void;
  onToggleFridayPreview: () => void;
  onToggleRestMode: () => void;
  onToggleBlockedApp: (app: string) => void;
  onRefreshGps: () => void;
  onInviteFriend: () => void;
}

export function YouTab({
  lang,
  theme,
  gender,
  calcMethod,
  fridayPreview,
  restMode,
  blockedApps,
  cityLabel,
  privacyState,
  onResetLocalData,
  onSetLang,
  onToggleTheme,
  onSetGender,
  onSetCalcMethod,
  onToggleFridayPreview,
  onToggleRestMode,
  onToggleBlockedApp,
  onRefreshGps,
  onInviteFriend,
}: YouTabProps) {
  const t = DICTIONARY[lang];
  const nativeAndroid = isNativeAndroid();
  function exportData() {
    const blob = new Blob([JSON.stringify(privacyState, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "waqt-private-backup.json";
    link.click();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
  const [perms, setPerms] = useState<WaqtGuardPermissions>({
    overlay: false,
    accessibility: false,
    batteryIgnored: false,
    demoForceWindow: false,
  });

  useEffect(() => {
    if (!nativeAndroid) return;
    const refresh = () => {
      WaqtGuard.getPermissions()
        .then(setPerms)
        .catch(() => {});
    };
    refresh();
    const onVis = () => {
      if (document.visibilityState === "visible") refresh();
    };
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, [nativeAndroid]);

  return (
    <div className="flex flex-col gap-3 p-4 pb-6 animate-fade-up">
      {/* Header */}
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.youEyebrow}
          </div>
          <h2 className="font-editorial mt-0.5 text-3xl leading-[1.15]">
            {t.youProfileName}
          </h2>
        </div>
        <button
          type="button"
          data-testid="button-toggle-theme"
          onClick={onToggleTheme}
          aria-label="Toggle theme"
          className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text-muted)]"
        >
          {theme === "dark" ? (
            <Sun className="h-4 w-4" />
          ) : (
            <Moon className="h-4 w-4" />
          )}
        </button>
      </div>

      <h3 data-testid="heading-section-shield-care" className="pt-1 font-mono-num text-[10px] uppercase tracking-wider text-[var(--accent)]">{t.sectionShieldCare}</h3>
      {/* Rest Mode */}
      <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div>
          <div className="text-xs font-bold">{t.youRest}</div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {t.youRestSub}
          </div>
        </div>
        <button
          type="button"
          data-testid="button-toggle-rest-mode"
          onClick={onToggleRestMode}
          className={`min-h-10 min-w-[60px] rounded-full border px-3 py-1.5 text-xs font-semibold ${
            restMode
              ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
              : "border-[var(--border)] bg-[var(--bg-pill)] text-[var(--text-muted)]"
          }`}
        >
          {restMode ? "On" : "Off"}
        </button>
      </div>

      {/* Blocked Apps */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="mb-2 flex items-center gap-1.5">
          <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.youBlocked}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {["Instagram", "TikTok", "YouTube", "X"].map((app) => {
            const active = blockedApps.includes(app);
            return (
              <button
                key={app}
                type="button"
                data-testid={`button-blocked-app-${app.toLowerCase()}`}
                onClick={() => onToggleBlockedApp(app)}
                className={`min-h-10 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                  active
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                    : "border-[var(--border)] bg-[var(--bg-pill)] text-[var(--text-muted)]"
                }`}
              >
                {app}
              </button>
            );
          })}
        </div>
      </div>

      {/* Android Native Blocker Guard (visible inside Capacitor Android APK) */}
      {nativeAndroid && (
        <div className="rounded-2xl border border-[var(--accent-glow)] bg-[var(--bg-card)] p-3.5">
          <div className="mb-2 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono-num text-[10px] uppercase tracking-wider text-[var(--accent)]">
              <Smartphone className="h-3.5 w-3.5" />
              <span>Android App Blocker</span>
            </span>
            <span className="font-mono-num text-[10px] text-[var(--text-muted)]">
              {perms.overlay && perms.accessibility ? "Ready" : "Setup needed"}
            </span>
          </div>

          <p className="text-[11px] leading-relaxed text-[var(--text-muted)]">
            Zero-Content Privacy: Waqt checks only which app opens (never DMs or screen text). On Android 14+, tap App Info → ⋮ → Allow restricted settings first.
          </p>

          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => WaqtGuard.openAppInfo().catch(() => {})}
              className="min-h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-phone)] px-2.5 py-2 text-[11px] font-semibold"
            >
              1. App Info (⋮)
            </button>
            <button
              type="button"
              onClick={() => WaqtGuard.openOverlaySettings().catch(() => {})}
              className={`min-h-10 rounded-xl border px-2.5 py-2 text-[11px] font-semibold ${
                perms.overlay
                  ? "border-[var(--success)]/40 bg-[var(--success-soft)] text-[var(--success)]"
                  : "border-[var(--border)] bg-[var(--bg-phone)]"
              }`}
            >
              2. Overlay {perms.overlay ? "✓" : ""}
            </button>
            <button
              type="button"
              onClick={() => WaqtGuard.openAccessibilitySettings().catch(() => {})}
              className={`min-h-10 rounded-xl border px-2.5 py-2 text-[11px] font-semibold ${
                perms.accessibility
                  ? "border-[var(--success)]/40 bg-[var(--success-soft)] text-[var(--success)]"
                  : "border-[var(--border)] bg-[var(--bg-phone)]"
              }`}
            >
              3. Waqt Guard {perms.accessibility ? "✓" : ""}
            </button>
            <button
              type="button"
              onClick={() => WaqtGuard.openBatterySettings().catch(() => {})}
              className={`min-h-10 rounded-xl border px-2.5 py-2 text-[11px] font-semibold ${
                perms.batteryIgnored
                  ? "border-[var(--success)]/40 bg-[var(--success-soft)] text-[var(--success)]"
                  : "border-[var(--border)] bg-[var(--bg-phone)]"
              }`}
            >
              4. Battery {perms.batteryIgnored ? "✓" : ""}
            </button>
          </div>

          <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border)] pt-2.5">
            <div>
              <div className="text-xs font-semibold">Demo Mode: Force Window</div>
              <div className="text-[10.5px] text-[var(--text-muted)]">
                Block IG/TikTok right now for demo video
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                const next = !perms.demoForceWindow;
                WaqtGuard.setDemoForceWindow({ enabled: next })
                  .then((res) =>
                    setPerms((p) => ({ ...p, demoForceWindow: res.enabled }))
                  )
                  .catch(() => {});
              }}
              className={`min-h-9 rounded-full border px-3 py-1 text-[11px] font-semibold ${
                perms.demoForceWindow
                  ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                  : "border-[var(--border)] bg-[var(--bg-pill)] text-[var(--text-muted)]"
              }`}
            >
              {perms.demoForceWindow ? "On" : "Off"}
            </button>
          </div>
        </div>
      )}

      <h3 data-testid="heading-section-prayer-setup" className="pt-1 font-mono-num text-[10px] uppercase tracking-wider text-[var(--accent)]">{t.sectionPrayerSetup}</h3>
      {/* Profile Mode */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="mb-2 font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
          {t.youScoring}
        </div>
        <div className="grid grid-cols-3 gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-pill)] p-1">
          {(
            [
              { id: "brother", label: t.onbBrother },
              { id: "sister", label: t.onbSister },
              { id: "skip", label: "—" },
            ] as const
          ).map((g) => (
            <button
              key={g.id}
              type="button"
              data-testid={`button-gender-${g.id}`}
              onClick={() => onSetGender(g.id)}
              className={`min-h-10 rounded-lg py-1.5 text-xs font-semibold transition ${
                gender === g.id
                  ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] shadow-sm"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {g.label}
            </button>
          ))}
        </div>
        <p className="mt-2 text-[11px] leading-relaxed text-[var(--text-muted)]">
          {gender === "sister"
            ? t.youScoringSister
            : gender === "brother"
              ? t.youScoringBrother
              : t.youScoringSkip}
        </p>

        <div className="mt-2.5 flex items-center justify-between border-t border-[var(--border)] pt-2.5">
          <div>
            <div className="text-xs font-semibold">{t.fridayPreviewTitle}</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">
              {t.fridayPreviewSub}
            </div>
          </div>
          <button
            type="button"
            data-testid="button-toggle-friday-preview"
            onClick={onToggleFridayPreview}
            className={`min-h-9 rounded-full border px-3 py-1 text-[11px] font-semibold ${
              fridayPreview
                ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--text)]"
                : "border-[var(--border)] bg-[var(--bg-pill)] text-[var(--text-muted)]"
            }`}
          >
            {fridayPreview ? "On" : "Off"}
          </button>
        </div>
      </div>

      {/* Calculation Method */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <label
          htmlFor="calc-method-select"
          className="mb-2 block font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]"
        >
          {t.calcMethodTitle}
        </label>
        <select
          id="calc-method-select"
          data-testid="select-calc-method"
          value={calcMethod}
          onChange={(e) => onSetCalcMethod(Number(e.target.value))}
          className="min-h-10 w-full rounded-xl border border-[var(--border)] bg-[var(--bg-phone)] px-3 py-2 text-xs font-semibold text-[var(--text)]"
        >
          {CALC_METHODS.map((m) => (
            <option key={m.id} value={m.id}>
              {m.label}
            </option>
          ))}
        </select>
      </div>

      {/* GPS Refresh */}
      <div className="flex items-center justify-between gap-2 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[var(--accent)]" />
          <div>
            <div className="text-xs font-bold">{cityLabel}</div>
            <div className="text-[10.5px] text-[var(--text-muted)]">
              {t.gpsSub}
            </div>
          </div>
        </div>
        <button
          type="button"
          data-testid="button-refresh-gps"
          onClick={onRefreshGps}
          className="min-h-10 rounded-full border border-[var(--border-strong)] bg-[var(--bg-pill)] px-3.5 py-1.5 text-[11px] font-semibold"
        >
          {t.syncGpsBtn}
        </button>
      </div>

      <h3 data-testid="heading-section-app-demo" className="pt-1 font-mono-num text-[10px] uppercase tracking-wider text-[var(--accent)]">{t.sectionAppDemo}</h3>
      {/* Language */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="mb-2 flex items-center gap-1.5">
          <Globe className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
            {t.youLang}
          </span>
        </div>
        <div className="grid grid-cols-4 gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-pill)] p-1">
          {(["en", "id", "ms", "ar"] as Locale[]).map((code) => (
            <button
              key={code}
              type="button"
              data-testid={`button-lang-${code}`}
              aria-pressed={lang === code}
              onClick={() => onSetLang(code)}
              className={`min-h-10 rounded-lg py-1.5 font-mono-num text-xs font-semibold uppercase transition ${
                lang === code
                  ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)] shadow-sm"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {code}
            </button>
          ))}
        </div>
      </div>

      {/* Share the app link */}
      <div className="flex items-center justify-between gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="min-w-0">
          <div className="text-xs font-bold">{t.inviteTitle}</div>
          <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
            {t.inviteSub}
          </div>
        </div>
        <button
          type="button"
          data-testid="button-invite-friend"
          onClick={onInviteFriend}
          className="inline-flex min-h-10 shrink-0 items-center gap-1.5 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3.5 py-1.5 text-[11px] font-bold text-[var(--accent)]"
        >
          <Share2 className="h-3.5 w-3.5" />
          <span>{t.inviteBtn}</span>
        </button>
      </div>

      <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-3.5">
        <div className="mb-1 text-xs font-bold">{t.privacyVault}</div>
        <div className="mb-3 text-[10px] leading-relaxed text-[var(--text-muted)]">{t.privateNote}</div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" data-testid="button-export-data" onClick={exportData} className="min-h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-phone)] text-[11px] font-semibold">{t.exportData}</button>
          <button type="button" data-testid="button-reset-data" onClick={onResetLocalData} className="min-h-10 rounded-xl border border-[var(--border)] bg-[var(--bg-phone)] text-[11px] font-semibold text-[var(--warn)]">{t.resetData}</button>
        </div>
      </div>
    </div>
  );
}
