"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles } from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { LANDING_COPY, ShowcaseScreenKey } from "@/lib/landing-copy";

interface AppShowcaseProps {
  lang: Locale;
}

export function AppShowcase({ lang }: AppShowcaseProps) {
  const showcase = LANDING_COPY[lang].showcase;
  const [activeKey, setActiveKey] = useState<ShowcaseScreenKey>("now");

  const activeItem =
    showcase.items.find((item) => item.key === activeKey) ?? showcase.items[0];

  const imgSrc = `/screenshots/${lang}/${activeItem.key}.png`;

  return (
    <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.08fr_0.92fr]">
      {/* Left: Feature Selector List */}
      <div className="space-y-2.5" role="tablist" aria-label={showcase.heading}>
        {showcase.items.map((item, idx) => {
          const isActive = item.key === activeItem.key;
          return (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveKey(item.key)}
              className={`w-full cursor-pointer rounded-2xl border p-4 text-start transition ${
                isActive
                  ? "border-[var(--accent)] bg-[var(--bg-card)] shadow-sm"
                  : "border-transparent bg-transparent hover:border-[var(--border)] hover:bg-[var(--bg-card)]/50"
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span
                    className={`font-mono-num text-xs font-semibold ${
                      isActive ? "text-[var(--accent)]" : "text-[var(--text-dim)]"
                    }`}
                  >
                    0{idx + 1}
                  </span>
                  <span
                    className={`text-sm font-bold ${
                      isActive ? "text-[var(--text)]" : "text-[var(--text-muted)]"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                {isActive && (
                  <span className="hidden sm:inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-[var(--accent)]">
                    <Sparkles className="h-2.5 w-2.5" />
                    {item.highlight}
                  </span>
                )}
              </div>

              {isActive && (
                <div className="mt-2.5 ps-7 animate-fade-up">
                  <div className="font-editorial text-2xl leading-snug text-[var(--text)]">
                    {item.title}
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                    {item.description}
                  </p>
                  <div className="mt-2 sm:hidden">
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-num text-[10px] font-medium text-[var(--accent)]">
                      {item.highlight}
                    </span>
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {/* Right: Real Localized Android Screenshot Frame */}
      <div className="flex flex-col items-center">
        <div className="relative mx-auto w-full max-w-[300px]">
          <div className="pointer-events-none absolute -inset-6 rounded-full bg-[var(--accent-glow)] opacity-35 blur-3xl" />
          <div className="relative overflow-hidden rounded-[36px] border-2 border-[var(--border-strong)] bg-[#0A0A0C] p-2 shadow-2xl">
            <div className="relative aspect-[1080/2460] w-full overflow-hidden rounded-[28px] bg-[#0A0A0C]">
              <Image
                key={imgSrc}
                src={imgSrc}
                alt={`${activeItem.label} — ${activeItem.title}`}
                fill
                sizes="(max-width: 768px) 280px, 300px"
                className="object-cover animate-fade-up"
                priority={activeKey === "now"}
              />
            </div>
          </div>
        </div>
        <span className="mt-4 inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1 font-mono-num text-[11px] text-[var(--text-muted)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
          {showcase.liveLocaleNote}
        </span>
      </div>
    </div>
  );
}
