"use client";

import { useEffect } from "react";
import { MapPin, Navigation, X } from "lucide-react";
import { DICTIONARY, Locale } from "@/lib/i18n";
import { MosqueItem } from "@/lib/islamic";

interface MosquesSheetProps {
  open: boolean;
  lang: Locale;
  radius: 500 | 1000;
  source: string;
  loading: boolean;
  mosques: MosqueItem[];
  mapsSearchUrl: string;
  onChangeRadius: (radius: 500 | 1000) => void;
  onClose: () => void;
}

export function MosquesSheet({
  open,
  lang,
  radius,
  source,
  loading,
  mosques,
  mapsSearchUrl,
  onChangeRadius,
  onClose,
}: MosquesSheetProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  const t = DICTIONARY[lang];

  const sourceLabel =
    source === "osm"
      ? t.osmLive
      : source === "cached"
        ? t.cachedPreview
        : t.unavailableSource;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mosques-sheet-title"
      className="absolute inset-0 z-40 flex items-end bg-black/65 p-3.5 backdrop-blur-sm"
    >
      <div className="no-scrollbar max-h-[82%] w-full overflow-y-auto rounded-3xl border border-[var(--border-strong)] bg-[var(--bg-card)] p-4 animate-fade-up">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="font-mono-num text-[10px] uppercase tracking-wider text-[var(--text-muted)]">
              {sourceLabel}
            </div>
            <h3 id="mosques-sheet-title" className="font-editorial mt-0.5 text-2xl">
              {t.mosqueSheetTitle}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close mosque sheet"
            className="flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-pill)] text-[var(--text-muted)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-1 rounded-xl border border-[var(--border)] bg-[var(--bg-pill)] p-1">
          {([500, 1000] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => onChangeRadius(r)}
              className={`min-h-10 rounded-lg py-1.5 font-mono-num text-xs font-semibold transition ${
                radius === r
                  ? "border border-[var(--border)] bg-[var(--bg-card)] text-[var(--text)]"
                  : "text-[var(--text-muted)]"
              }`}
            >
              {r === 500 ? t.within500 : t.within1000}
            </button>
          ))}
        </div>

        <div className="mt-3 flex flex-col gap-2">
          {loading ? (
            <div className="py-6 text-center text-xs text-[var(--text-muted)]">
              {t.findingMosques}
            </div>
          ) : mosques.length === 0 ? (
            <div className="rounded-2xl border border-[var(--border)] bg-[var(--bg-card-2)] p-4 text-center">
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {t.noMosquesFallback}
              </p>
              <a
                href={mapsSearchUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-bold text-[var(--accent-text)]"
              >
                <MapPin className="h-3.5 w-3.5" />
                <span>{t.openMapsSearch}</span>
              </a>
            </div>
          ) : (
            mosques.map((m) => (
              <div
                key={m.id}
                className="flex items-center justify-between gap-2.5 rounded-2xl border border-[var(--border)] bg-[var(--bg-card-2)] p-3"
              >
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold">{m.name}</div>
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                    <span className="ltr-num">
                      {m.distanceMeters}m · {t.walkMin(m.walkMinutes)}
                    </span>{" "}
                    · {m.area}
                  </div>
                </div>
                <a
                  href={m.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-10 shrink-0 items-center gap-1 rounded-full border border-[var(--accent-glow)] bg-[var(--accent-soft)] px-3 py-1.5 text-[11px] font-bold text-[var(--accent)]"
                >
                  <Navigation className="h-3 w-3" />
                  <span>{t.goBtn}</span>
                </a>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
