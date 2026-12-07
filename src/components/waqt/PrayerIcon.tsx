import { CloudSun, Moon, Sun, Sunrise, Sunset } from "lucide-react";
import { PrayerKey } from "@/lib/i18n";

export function PrayerIcon({
  prayerKey,
  className = "w-4 h-4",
}: {
  prayerKey: PrayerKey;
  className?: string;
}) {
  switch (prayerKey) {
    case "fajr":
      return <Sunrise className={className} strokeWidth={1.7} />;
    case "zuhur":
      return <Sun className={className} strokeWidth={1.7} />;
    case "asr":
      return <CloudSun className={className} strokeWidth={1.7} />;
    case "maghrib":
      return <Sunset className={className} strokeWidth={1.7} />;
    case "isha":
      return <Moon className={className} strokeWidth={1.7} />;
  }
}
