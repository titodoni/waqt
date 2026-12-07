import { WaqtApp } from "@/components/waqt/WaqtApp";

export default function AppPage() {
  const params = new URLSearchParams(window.location.search);
  return <WaqtApp initialDemo={params.get("demo") === "ig"} />;
}
