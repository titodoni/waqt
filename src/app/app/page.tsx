"use client";

import { Suspense, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { WEB_DEMO_URL } from "@/lib/links";

function AppRedirectInner() {
  const searchParams = useSearchParams();
  const isScrollDemo = searchParams.get("demo") === "ig";
  const targetUrl = isScrollDemo ? `${WEB_DEMO_URL}/scroll` : WEB_DEMO_URL;

  useEffect(() => {
    window.location.replace(targetUrl);
  }, [targetUrl]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[var(--bg-canvas)] px-6 text-center text-[var(--text)]">
      <div className="font-editorial text-4xl">waqt.</div>
      <p className="max-w-sm text-sm text-[var(--text-muted)]">
        Redirecting to the live Expo web simulation…
      </p>
      <a
        href={targetUrl}
        className="inline-flex min-h-11 items-center rounded-full bg-[var(--accent)] px-5 py-2.5 text-xs font-bold text-[var(--accent-text)] transition hover:opacity-90"
      >
        Open waqt. web demo →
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
