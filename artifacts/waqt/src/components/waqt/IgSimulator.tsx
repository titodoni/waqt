"use client";

import { useEffect, useRef, useState } from "react";

interface IgSimulatorProps {
  prayerName: string;
  clockFormatted: string;
  restMode: boolean;
  paused: boolean;
  onTriggerTakeover: () => void;
  onExit: () => void;
}

export function IgSimulator({
  prayerName,
  clockFormatted,
  restMode,
  paused,
  onTriggerTakeover,
  onExit,
}: IgSimulatorProps) {
  const [secondsLeft, setSecondsLeft] = useState(3);
  const triggerCbRef = useRef(onTriggerTakeover);
  const hasFiredRef = useRef(false);

  useEffect(() => {
    triggerCbRef.current = onTriggerTakeover;
  }, [onTriggerTakeover]);

  useEffect(() => {
    if (restMode || paused || hasFiredRef.current) return;
    if (secondsLeft <= 0) {
      hasFiredRef.current = true;
        setSecondsLeft(4);
        hasFiredRef.current = false;
      triggerCbRef.current();
      return;
    }
    const timer = setTimeout(() => {
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft, restMode, paused]);

  return (
    <div dir="ltr" aria-label={`Instagram demo for ${prayerName}`} className="min-h-full bg-black text-white animate-fade-up">
      <div className="fixed right-3 top-3 z-20 flex items-center gap-2 rounded-full border border-white/10 bg-black/35 px-2.5 py-1.5 backdrop-blur-md">
        <span className="font-mono-num text-[10px] text-white/65">Demo · 4s</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => {
              hasFiredRef.current = true;
              onTriggerTakeover();
            }}
            className="min-h-8 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[11px] font-bold text-[#20150a]"
          >
            Trigger Now
          </button>
          <button
            type="button"
            onClick={onExit}
            className="min-h-8 rounded-full border border-white/20 px-2.5 py-1 text-[10px] text-white/80"
          >
            Exit
          </button>
        </div>
      </div>

      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-base font-bold">
        <span>Instagram</span>
        <span className="font-mono-num text-[11px] font-normal text-neutral-400">
          {clockFormatted}
        </span>
      </div>

      {/* Stories */}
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
            <span>{i === 0 ? "Your story" : initials.toLowerCase()}</span>
          </div>
        ))}
      </div>

      {/* Feed Posts */}
      <div className="border-b border-white/10 pb-3.5">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-[10px] font-semibold">
            JS
          </div>
          <div>
            <div>jakarta.slowbar</div>
            <div className="text-[10px] font-normal text-neutral-500">
              Senopati · 14m ago
            </div>
          </div>
        </div>
        <div className="mx-3 flex h-56 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#1b1c24] via-[#2b2434] to-[#191a21] p-4">
          <span className="font-mono-num text-[10px] tracking-wider text-neutral-400">
            REEL · 0:24
          </span>
          <div className="mt-1 text-lg font-bold leading-snug">
            Late night espresso spots for after Taraweeh
          </div>
        </div>
        <p className="px-3.5 pt-2.5 text-xs text-neutral-300">
          <strong>jakarta.slowbar</strong> Scroll through our top 7 quiet spots...
        </p>
      </div>

      <div className="pb-6">
        <div className="flex items-center gap-2.5 px-3.5 py-2.5 text-xs font-semibold">
            <div className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-800 text-[10px] font-semibold">
            MF
          </div>
          <div>
            <div>minimal.fits</div>
            <div className="text-[10px] font-normal text-neutral-500">
              Sponsored
            </div>
          </div>
        </div>
        <div className="mx-3 flex h-52 flex-col justify-end rounded-2xl bg-gradient-to-br from-[#182328] via-[#243239] to-[#141a1d] p-4">
          <span className="font-mono-num text-[10px] tracking-wider text-neutral-400">
            CAROUSEL
          </span>
          <div className="mt-1 text-lg font-bold leading-snug">
            Just one more reel before you get up...
          </div>
        </div>
      </div>
    </div>
  );
}
