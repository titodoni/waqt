# waqt. — Stop the scroll. Make the prayer.

Built for the **Ramadan Global Buildathon 2026** (Productivity Track).

**waqt.** is a calm, private, anti-riyaa prayer-on-time distraction blocker. When the Adhan window opens, it interrupts doomscrolling with a full-screen decision, 5-second hold-to-snooze friction, Khushu countdown + Qibla compass, nearby 500m/1km mosques, and strictly private self-reflection (*Muhasabah*).

## Judge Access (Zero Friction)
- **Sign-in:** **No sign-in needed.** Open `/` for the landing page or `/app` directly (or `/app?demo=ig` to jump straight into the simulated Instagram scroll interruption).
- Works in any private/incognito window on mobile or desktop.

## Deploy on Replit (Recommended)
1. Push the `web/` folder (or repo) to GitHub.
2. In **Replit**, click **Create Repl → Import from GitHub**.
3. If importing the monorepo, set the working directory to `web` (or import `web/` directly as its own repo).
4. Replit uses `.replit` (`npm run build` and `npm run start -- -H 0.0.0.0 -p 3000`) — click **Deploy** (Autoscale / Cloud Run) to publish your live `*.replit.app` URL.

## Local Development
```bash
npm install
npm run dev
```
Open `http://127.0.0.1:3000`.

## Accessibility Notes
- **Phone & Desktop:** Mobile-first `390px` shell that scales cleanly on mobile viewports and desktop browsers.
- **Keyboard:** Full Tab navigation with `:focus-visible` high-contrast outlines, `Space`/`Enter` press-and-hold support on the 5-second snooze button, `Escape` to dismiss modal sheets, and `aria-current` / `aria-live="polite"` status updates.
- **Readable Text:** Obsidian Dark and Warm Alabaster Light themes, `tabular-nums` timers, and generous `Amiri` Arabic typography (`line-height: 1.9`).
- **Languages:** English (`en`), Indonesian (`id`), Malay (`ms`), and Arabic (`ar` with automatic `dir="rtl"` mirroring).

## Tools, Data & Credits
- **Framework:** Next.js (App Router), React, TypeScript, Tailwind CSS, Lucide Icons.
- **Prayer Times:** [Aladhan API](https://aladhan.com/prayer-times-api).
- **Nearby Mosques:** [OpenStreetMap Overpass API](https://overpass-api.de/).
- **Quran Translations & Hadith (in the `waqt.` app):** Fetched at runtime from **[QuranEnc.com](https://quranenc.com)** and **[HadeethEnc.com](https://hadeethenc.com)** and cached locally on the user's device (not stored in the repository; subject to IslamHouse / QuranEnc / HadeethEnc terms, not the code license).
- **Hosting & Build:** Replit, Antigravity.
