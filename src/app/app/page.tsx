"use client";

import { Suspense, useEffect } from "react";
import { WEB_DEMO_URL } from "@/lib/links";

function AppRedirectInner() {
  useEffect(() => {
    window.location.replace(WEB_DEMO_URL);
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--bg-canvas)] px-6 text-center text-[var(--text)]">
      <div className="font-editorial text-4xl">waqt.</div>
      <p className="max-w-sm text-sm text-[var(--text-muted)]">
        Opening waqt. web app…
      </p>
      <a
        href={WEB_DEMO_URL}
        className="inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
      >
        Open waqt. →
      </a>
    </main>
  );
}

export default function AppRedirectPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] font-editorial text-3xl text-[var(--text)]">
          waqt.
        </main>
      }
    >
      <AppRedirectInner />
    </Suspense>
  );
}
