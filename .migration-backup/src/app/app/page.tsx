import { Suspense } from "react";
import { WaqtApp } from "@/components/waqt/WaqtApp";

async function AppLoader({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  const params = await searchParams;
  return <WaqtApp initialDemo={params.demo === "ig"} />;
}

export default function AppPage({
  searchParams,
}: {
  searchParams: Promise<{ demo?: string }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[var(--bg-canvas)] font-editorial text-3xl text-[var(--text)]">
          waqt.
        </div>
      }
    >
      <AppLoader searchParams={searchParams} />
    </Suspense>
  );
}
