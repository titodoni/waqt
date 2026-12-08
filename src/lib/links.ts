export const APK_URL =
  "https://github.com/titodoni/waqt-sanctuary/releases/download/latest-apk/waqt.apk";

export const WEB_DEMO_URL = (
  process.env.NEXT_PUBLIC_WAQT_DEMO_URL || "https://waqt-sanctuary.replit.app"
).replace(/\/+$/, "");

export const EXPO_GO_URL =
  process.env.NEXT_PUBLIC_EXPO_GO_URL || `${WEB_DEMO_URL}/expo-go`;

export const VIDEO_DEMO_URL = process.env.NEXT_PUBLIC_VIDEO_URL || "";

export const GITHUB_URL = "https://github.com/titodoni/waqt-sanctuary";
