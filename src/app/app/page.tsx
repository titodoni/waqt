"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { WaqtApp } from "@/components/waqt/WaqtApp";

function AppLoader() {
  const searchParams = useSearchParams();
  return <WaqtApp initialDemo={searchParams.get("demo") === "ig"} />;
}

export default function AppPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] font-editorial text-3xl text-[var(--text)]">
          waqt.
        </div>
      }
    >
      <AppLoader />
    </Suspense>
  );
}
