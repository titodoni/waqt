# waqt. — Web Landing Page (`waqt.asmorodonitito.my.id`)

Official marketing site, privacy policy, and terms of service for **waqt. Prayer Times & Focus** (`id.waqt.app`).

Built with **Next.js 16**, **TypeScript**, and **Tailwind CSS v4**. Supports **English, Bahasa Indonesia, Bahasa Melayu, and Arabic (RTL)** with Obsidian Dark and Alabaster Light themes.

## Routes
- `/` — Product landing page (Android download, feature overview, Prayer Guard architecture, FAQ).
- `/privacy` — Public Privacy Policy (linked in Google Play Console).
- `/terms` — Public Terms of Service, prayer time & Qibla disclaimers, and OpenStreetMap (ODbL) attribution.
- `/app` — Redirects to the browser preview (`NEXT_PUBLIC_WAQT_DEMO_URL`).

## Environment Variables
| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_PLAY_STORE_URL` | Optional Google Play Store listing URL (when live, becomes the primary Android CTA). |
| `NEXT_PUBLIC_WAQT_DEMO_URL` | Optional hosted browser preview URL. |
| `NEXT_PUBLIC_VIDEO_URL` | Optional demo video URL (shows a "Watch Demo" button in the hero when set). |

## Local Development

```bash
npm install
npm run dev
```

## Verification

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## Mobile App Repository
The Expo / React Native app and native Android Prayer Guard (`UsageStatsManager` + `WaqtTakeoverActivity`) live in [`titodoni/waqt-sanctuary`](https://github.com/titodoni/waqt-sanctuary).
