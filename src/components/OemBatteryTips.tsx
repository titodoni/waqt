"use client";

import { useState } from "react";
import { BatteryCharging } from "lucide-react";
import type { OemTip } from "@/lib/landing-copy";

interface OemBatteryTipsProps {
  title: string;
  subtitle: string;
  oems: OemTip[];
}

export function OemBatteryTips({ title, subtitle, oems }: OemBatteryTipsProps) {
  const [selectedId, setSelectedId] = useState(oems[0]?.id ?? "samsung");
  const active = oems.find((o) => o.id === selectedId) ?? oems[0];

  return (
    <div className="mt-8 rounded-2xl border border-[var(--border)] bg-[var(--bg-card)] p-5 sm:p-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-[var(--text)]">
            <BatteryCharging className="h-4 w-4 text-[var(--accent)]" />
            <span>{title}</span>
          </div>
          <p className="mt-1 text-xs text-[var(--text-muted)]">{subtitle}</p>
        </div>

        <div
          role="tablist"
          aria-label={title}
          className="flex flex-wrap gap-1.5"
        >
          {oems.map((oem) => {
            const isSelected = oem.id === active.id;
            return (
              <button
                key={oem.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(oem.id)}
                className={`cursor-pointer rounded-full border px-3 py-1.5 font-mono-num text-[11px] font-medium transition ${
                  isSelected
                    ? "border-[var(--accent)] bg-[var(--accent-soft)] text-[var(--accent)]"
                    : "border-[var(--border)] bg-[var(--bg-phone)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]"
                }`}
              >
                {oem.brand}
              </button>
            );
          })}
        </div>
      </div>

      <ol className="mt-4 grid gap-2.5 border-t border-[var(--border)] pt-4 sm:grid-cols-3">
        {active.steps.map((step, i) => (
          <li
            key={step}
            className="flex items-start gap-2.5 text-xs leading-relaxed text-[var(--text-muted)]"
          >
            <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--accent-soft)] font-mono-num text-[10px] font-bold text-[var(--accent)]">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
