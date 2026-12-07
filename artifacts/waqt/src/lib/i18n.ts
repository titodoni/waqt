export type Locale = "en" | "id" | "ms" | "ar";
export type PrayerKey = "fajr" | "zuhur" | "asr" | "maghrib" | "isha";

export interface ScriptureItem {
  id: string;
  ar: string;
  cite: string;
  tr: Record<Locale, string>;
}

export const PRAYER_NAMES: Record<
  Locale,
  Record<PrayerKey | "jumuah", string>
> = {
  en: {
    fajr: "Fajr",
    zuhur: "Dhuhr",
    jumuah: "Jumu'ah",
    asr: "Asr",
    maghrib: "Maghrib",
    isha: "Isha",
  },
  id: {
    fajr: "Subuh",
    zuhur: "Dzuhur",
    jumuah: "Jumat",
    asr: "Ashar",
    maghrib: "Maghrib",
    isha: "Isya",
  },
  ms: {
    fajr: "Subuh",
    zuhur: "Zohor",
    jumuah: "Jumaat",
    asr: "Asar",
    maghrib: "Maghrib",
    isha: "Isyak",
  },
  ar: {
    fajr: "الفجر",
    zuhur: "الظهر",
    jumuah: "الجمعة",
    asr: "العصر",
    maghrib: "المغرب",
    isha: "العشاء",
  },
};

export const TAKEOVER_SCRIPTURES: {
  regular: ScriptureItem[];
  jumuah: ScriptureItem[];
} = {
  regular: [
    {
      id: "nisa-4-103",
      ar: "إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا",
      cite: "Surah An-Nisa 4:103",
      tr: {
        en: '"Indeed, prayer has been decreed upon the believers at specified times."',
        id: '"Sesungguhnya shalat itu adalah kewajiban yang ditentukan waktunya atas orang-orang yang beriman."',
        ms: '"Sesungguhnya solat itu adalah satu ketetapan yang diwajibkan atas orang-orang yang beriman pada waktu yang tertentu."',
        ar: "",
      },
    },
    {
      id: "bukhari-527",
      ar: "أَيُّ الْعَمَلِ أَحَبُّ إِلَى اللَّهِ؟ قَالَ: «الصَّلَاةُ عَلَى وَقْتِهَا»",
      cite: "Sahih al-Bukhari 527",
      tr: {
        en: '"Which deed is most beloved to Allah?" He (ﷺ) replied: "Prayer at its appointed time."',
        id: '"Amalan apakah yang paling dicintai Allah?" Beliau ﷺ menjawab: "Shalat tepat pada waktunya."',
        ms: '"Amalan manakah yang paling disukai Allah?" Baginda ﷺ bersabda: "Solat pada waktunya."',
        ar: "",
      },
    },
  ],
  jumuah: [
    {
      id: "jumuah-62-9",
      ar: "يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا نُودِيَ لِلصَّلَاةِ مِن يَوْمِ الْجُمُعَةِ فَاسْعَوْا إِلَىٰ ذِكْرِ اللَّهِ وَذَرُوا الْبَيْعَ",
      cite: "Surah Al-Jumu'ah 62:9",
      tr: {
        en: '"When the call to prayer is made on Friday, hasten to the remembrance of Allah and leave off trade."',
        id: '"Apabila diseru untuk menunaikan shalat pada hari Jumat, bersegeralah mengingat Allah dan tinggalkan jual beli."',
        ms: '"Apabila diserukan azan untuk solat pada hari Jumaat, segeralah menuju zikirullah dan tinggalkanlah jual beli."',
        ar: "",
      },
    },
  ],
};

export const KHUSHU_SCRIPTURES: ScriptureItem[] = [
  {
    id: "muminun-23-1-2",
    ar: "قَدْ أَفْلَحَ الْمُؤْمِنُونَ ۝ الَّذِينَ هُمْ فِي صَلَاتِهِمْ خَاشِعُونَ",
    cite: "Surah Al-Mu'minun 23:1–2",
    tr: {
      en: '"Successful indeed are the believers—those who are humbly focused in their prayers."',
      id: '"Sungguh beruntung orang-orang beriman, yaitu mereka yang khusyuk dalam shalatnya."',
      ms: '"Sesungguhnya berjayalah orang-orang yang beriman, iaitu mereka yang khusyuk dalam solatnya."',
      ar: "",
    },
  },
  {
    id: "muslim-482",
    ar: "«أَقْرَبُ مَا يَكُونُ الْعَبْدُ مِنْ رَبِّهِ وَهُوَ سَاجِدٌ، فَأَكْثِرُوا الدُّعَاءَ»",
    cite: "Sahih Muslim 482",
    tr: {
      en: '"The closest a servant is to his Lord is while prostrating, so increase in dua."',
      id: '"Sedekat-dekatnya hamba dengan Tuhannya adalah saat bersujud, maka perbanyaklah doa."',
      ms: '"Keadaan hamba paling hampir dengan Tuhannya ialah ketika sujud, maka perbanyakkanlah doa."',
      ar: "",
    },
  },
];

export interface Dictionary {
  navNow: string;
  navStats: string;
  navYou: string;
  tagline: string;
  subcopy: string;
  launchApp: string;
  tryDemo: string;
  apkBadge: string;
  antiRiyaaPill: string;
  buildathonPill: string;
  // Landing Sunnah Section
  sunnahEyebrow: string;
  sunnahHeading: string;
  sunnahCards: { cite: string; title: string; body: string }[];
  footerNote: string;
  inviteCopied: string;
  sunArcLabel: string;
  // Onboarding
  onbStartBtn: string;
  onbStep2Eyebrow: string;
  onbStep2Title: string;
  onbLocationLbl: string;
  onbDefaultCity: string;
  onbSetupLbl: string;
  onbBrother: string;
  onbBrotherSub: string;
  onbSister: string;
  onbSisterSub: string;
  onbSkip: string;
  onbSkipSub: string;
  onbTrapLbl: string;
  onbNextGoal: string;
  onbStep3Eyebrow: string;
  onbStep3Title: string;
  onbStep3Sub: string;
  onbGoals: { id: string; sub: string }[];
  onbGoNow: string;
  // Now Tab
  streak: (days: number) => string;
  restProtectedTitle: string;
  restProtectedBody: string;
  restResume: string;
  loggedBadge: string;
  nextLabel: string;
  windowEndsIn: (mins: number) => string;
  sunriseIn: (mins: number) => string;
  prayedToday: (count: number) => string;
  calculationAuthority: (authority: string, city: string) => string;
  timingTier: (tier: string) => string;
  distanceToMakkah: (km: number) => string;
  prayed: string;
  restDhikr: string;
  lockIn: string;
  retest: string;
  demoTitle: (trap: string) => string;
  demoSub: string;
  demoCta: string;
  nearbyListHint: string;
  walkMin: (mins: number) => string;
  // Stats Tab
  statsTitle: string;
  statsEyebrow: string;
  privateLbl: string;
  onTimeSub: string;
  streakLine: (days: number) => string;
  firstCallLine: (pct: number) => string;
  consistencyIndexLine: (pts: number) => string;
  prayerStrengthTitle: string;
  anchorLabel: (prayer: string, pct: number) => string;
  reclaimed: string;
  reclaimedSub: string;
  jamaahLbl: string;
  jamaahSub: string;
  calmKhushuLbl: string;
  calmKhushuSub: string;
  lightscapeTitle: string;
  tapDayHint: string;
  dayInspectText: (day: number, lit: number, jam: number, rest: number) => string;
  sampleModeLbl: string;
  freshModeLbl: string;
  sampleBanner: string;
  startPrivate: string;
  sectionShieldCare: string;
  sectionPrayerSetup: string;
  sectionAppDemo: string;
  privacyVault: string;
  exportData: string;
  resetData: string;
  resetConfirm: string;
  // You Tab
  youEyebrow: string;
  youProfileName: string;
  youLang: string;
  youScoring: string;
  youScoringBrother: string;
  youScoringSister: string;
  youScoringSkip: string;
  fridayPreviewTitle: string;
  fridayPreviewSub: string;
  calcMethodTitle: string;
  youRest: string;
  youRestSub: string;
  youBlocked: string;
  syncGpsBtn: string;
  gpsSub: string;
  inviteTitle: string;
  inviteSub: string;
  inviteBtn: string;
  // Takeover & Snooze
  takeoverLocked: string;
  takeoverTimeFor: string;
  takeoverCopy: (trap: string, mins: number) => string;
  takeoverDur: string;
  holdSnooze: string;
  keepHolding: (rem: string) => string;
  breathPause: string;
  breathPromptOne: string;
  breathPromptTwo: string;
  breathPromptThree: string;
  holdFullToast: string;
  feedLockedToast: string;
  backLabel: string;
  homeLabel: string;
  neverMind: string;
  snoozeSheetEyebrow: string;
  snoozeSheetTitle: string;
  snoozeSheetSub: string;
  snoozeReasons: { id: string; label: string; sub: string }[];
  nextVerse: string;
  // Khushu & Qibla
  khushuTag: string;
  lockedInSub: string;
  timerTab: string;
  qiblaTab: string;
  dunyaPause: string;
  alignedLbl: string;
  turnRight: (deg: number) => string;
  turnLeft: (deg: number) => string;
  sensorActive: string;
  calibrateDemo: string;
  leaveWarningTitle: string;
  leaveWarningBody: string;
  fastForwardDemo: string;
  simulateLeaveBtn: string;
  ivePrayedCheckIn: string;
  simulateNoSensor: string;
  details: string;
  cardinalN: string;
  cardinalS: string;
  cardinalE: string;
  cardinalW: string;
  // Checkin
  checkInTag: string;
  didYouPray: (name: string) => string;
  privateReflectionSub: string;
  notYetSnooze: string;
  formatLabel: string;
  soloLabel: string;
  soloSub: string;
  jamaahLabel: string;
  jamaahBoostSub: string;
  placeLabel: string;
  homePlace: string;
  masjidPlace: string;
  sisterHomeSub: string;
  quietSpaceSub: string;
  brotherMasjidSub: string;
  houseOfAllahSub: string;
  timingLine: (tier: string) => string;
  multJamaahLine: string;
  multSoloLine: string;
  nightGuardLine: string;
  focusTotalLine: string;
  logPrayer: string;
  lanternLit: string;
  checkinUpdated: string;
  jumuahName: string;
  viewStatsBtn: string;
  backToNowBtn: string;
  privateNote: string;
  // Mosques Sheet
  mosqueSheetTitle: string;
  osmLive: string;
  cachedPreview: string;
  unavailableSource: string;
  within500: string;
  within1000: string;
  findingMosques: string;
  noMosquesFallback: string;
  openMapsSearch: string;
  goBtn: string;
  // Landing Pillars
  landingPillar1Title: string;
  landingPillar1Body: string;
  landingPillar2Title: string;
  landingPillar2Body: string;
  landingPillar3Title: string;
  landingPillar3Body: string;
  // Toasts & Studio
  homeNav: string;
  igDemoBtn: string;
  onboardingBtn: string;
  restOnToast: string;
  keepOneAppToast: string;
  gpsSyncedToast: string;
  gpsDeniedToast: string;
  gpsUnavailableToast: string;
  snoozedToast: (reason: string) => string;
  inviteCopiedToast: string;
}

export const DICTIONARY: Record<Locale, Dictionary> = {
  en: {
    navNow: "Now",
    navStats: "Stats",
    navYou: "You",
    tagline: "Stop the scroll. Make the prayer.",
    subcopy:
      "A calm distraction-breaker built around the 5 daily prayers. Strictly private between you and Allah — zero leaderboards, zero noise.",
    launchApp: "Launch Live Web App",
    tryDemo: "Try IG Interruption Demo",
    apkBadge: "Android APK (Phase 2)",
    antiRiyaaPill: "Anti-Riyaa · Private Only",
    buildathonPill: "Ramadan Global Buildathon 2026",
    sunnahEyebrow: "Grounded in Sunnah · Zero Guilt",
    sunnahHeading: "Private Consistency Guide",
    sunnahCards: [
      {
        cite: "Sahih al-Bukhari 527",
        title: "First Call (+30)",
        body: "Praying right when the window opens beats delaying.",
      },
      {
        cite: "Sahih al-Bukhari 645",
        title: "Jama'ah (×2.7)",
        body: "Reflects the 27-degree virtue of praying in congregation.",
      },
      {
        cite: "Muslim 666 · Abi Dawud 567",
        title: "Place Nuance (+15)",
        body: "Masjid top bonus for Brothers; Home full bonus for Sisters.",
      },
      {
        cite: "Sahih Muslim 656",
        title: "Night Guard (+10)",
        body: "Extra consistency boost for Fajr and Isha in congregation.",
      },
    ],
    footerNote: "Built for Ramadan Global Buildathon 2026 (Productivity Track).",
    inviteCopied: "Invite link copied!",
    sunArcLabel: "Sun Arc",
    onbStartBtn: "Start Private Setup",
    onbStep2Eyebrow: "Step 2 of 3 · Setup",
    onbStep2Title: "Tailored with care.",
    onbLocationLbl: "Location",
    onbDefaultCity: "Default · Tap You → GPS to sync",
    onbSetupLbl: "Scoring & Friday Jumu'ah Mode",
    onbBrother: "Brother",
    onbBrotherSub: "Masjid +15 scoring; Friday presence for everyone",
    onbSister: "Sister",
    onbSisterSub: "Home +15 bonus (Abi Dawud 567) + Rest Mode",
    onbSkip: "Prefer not to say",
    onbSkipSub: "Balanced neutral scoring",
    onbTrapLbl: "#1 Scroll Trap",
    onbNextGoal: "Next · Daily Goal",
    onbStep3Eyebrow: "Step 3 of 3 · Intention",
    onbStep3Title: "One private goal.",
    onbStep3Sub: "Only the 5 obligatory prayers on time. Zero clutter.",
    onbGoals: [
      { id: "5/5 On Time", sub: "Catch every obligatory prayer inside its window" },
      { id: "3+ First Call", sub: "Pray within 15 minutes of Adhan (Bukhari 527)" },
      { id: "1+ Jama'ah Daily", sub: "Build a daily congregational anchor (×2.7 focus)" },
    ],
    onbGoNow: "Go to Now Dashboard",
    streak: (d) => `${d}d streak`,
    restProtectedTitle: "Your streak is protected.",
    restProtectedBody:
      "Prayer blockers are paused with zero penalty. Here is a gentle remembrance for this window:",
    restResume: "Resume",
    loggedBadge: "Logged ✓",
    nextLabel: "Next",
    windowEndsIn: (m) => `Next prayer in ${m}m`,
    sunriseIn: (m) => `Shuruq in ${m}m`,
    prayedToday: (n) => `${n}/5 prayed today`,
    calculationAuthority: (authority, city) => `${authority} · ${city}`,
    timingTier: (tier) => tier,
    distanceToMakkah: (km) => `${km} km to Makkah`,
    prayed: "Prayed",
    restDhikr: "Glory and praise be to Allah; glory be to Allah the Almighty.",
    lockIn: "Enter Prayer",
    retest: "Update Check-In",
    demoTitle: (trap) => `Simulate ${trap} Interruption`,
    demoSub: "See the full-screen scroll-breaker in action",
    demoCta: "Try Demo →",
    nearbyListHint: "list",
    walkMin: (m) => `${m} min walk`,
    statsTitle: "Your Sanctuary",
    statsEyebrow: "Private Muhasabah",
    privateLbl: "Private",
    onTimeSub: "ON TIME",
    streakLine: (d) => `${d}-day on-time streak`,
    firstCallLine: (pct) => `${pct}% in Jama'ah`,
    consistencyIndexLine: (pts) => `Private Muhasabah Index: ${pts}`,
    prayerStrengthTitle: "Prayer Strength (This Month)",
    anchorLabel: (p, pct) => `Anchor: ${p} ${pct}%`,
    reclaimed: "Reclaimed",
    reclaimedSub: "Saved from scrolling",
    jamaahLbl: "Jama'ah",
    jamaahSub: "Prayers in congregation",
    calmKhushuLbl: "Calm Khushu",
    calmKhushuSub: "Unrushed on-time sessions",
    lightscapeTitle: "30-Day Sanctuary Lightscape",
    tapDayHint: "Tap any day below to inspect its 5 prayers.",
    dayInspectText: (d, lit, jam, rest) =>
      rest > 0
        ? `Day ${d}: ${lit}/5 logged (${rest} Rest Mode protected).`
        : `Day ${d}: ${lit}/5 prayers logged (${jam} in Jama'ah).`,
    sampleModeLbl: "Sample Preview",
    freshModeLbl: "Fresh Start (0)",
    sampleBanner: "Sample data shown on this device.",
    startPrivate: "Start with private log",
    sectionShieldCare: "Shield & Care",
    sectionPrayerSetup: "Prayer Setup",
    sectionAppDemo: "App & Demo",
    privacyVault: "On-device privacy vault",
    exportData: "Export JSON",
    resetData: "Reset local data",
    resetConfirm: "Delete all prayer history and preferences saved on this device? This cannot be undone.",
    youEyebrow: "Preferences & Care",
    youProfileName: "Preferences",
    youLang: "Language",
    youScoring: "Profile Scoring Mode",
    youScoringBrother:
      "Masjid earns +15 top bonus (Sahih Muslim 666) & Fridays activate Jumu'ah mode.",
    youScoringSister:
      "Home earns +15 top bonus (Sunan Abi Dawud 567); Masjid earns +10. Rest Mode supported.",
    youScoringSkip: "Balanced +12 place scoring for both Home and Masjid.",
    fridayPreviewTitle: "Friday (Jumu'ah) Preview",
    fridayPreviewSub: "Preview Friday presence any day of the week",
    calcMethodTitle: "Prayer Calculation Method",
    youRest: "Rest / Excused Mode",
    youRestSub: "Pauses prayer prompts & protects your streak.",
    youBlocked: "Apps Blocked at Adhan",
    syncGpsBtn: "Use GPS",
    gpsSub: "Aladhan + OpenStreetMap sync",
    inviteTitle: "Invite a friend to Waqt",
    inviteSub:
      "Share the tool (Sadaqah Jariyah). Your prayer logs stay 100% private.",
    inviteBtn: "Invite",
    takeoverLocked: "Adhan Active · Locked",
    takeoverTimeFor: "It is time for",
    takeoverCopy: (trap, m) =>
      `Close ${trap}. Your feed will still be here in ${m} mins.`,
    takeoverDur: "How long do you need?",
    holdSnooze: "Hold 5s to Snooze (5 min)",
    keepHolding: (rem) => `Keep holding (${rem}s)...`,
    breathPause: "Breath of Pause",
    breathPromptOne: "Inhale",
    breathPromptTwo: "Hold gently",
    breathPromptThree: "Return with intention",
    holdFullToast: "Hold full 5s to snooze",
    feedLockedToast: "Feed locked. Decide first.",
    backLabel: "← Back",
    homeLabel: "○ Home",
    neverMind: "Never mind — Enter Prayer",
    snoozeSheetEyebrow: "Honest Check-In",
    snoozeSheetTitle: "Why snooze 5 min?",
    snoozeSheetSub: "Zero guilt — just keeps your timing tier honest.",
    snoozeReasons: [
      { id: "Driving", label: "Driving / Commuting", sub: "Pulling over safely first" },
      { id: "In a meeting", label: "In a meeting / Class", sub: "Stepping out in 5 minutes" },
      { id: "Still scrolling", label: "Still scrolling (honest)", sub: "I'll lock in after 5 minutes" },
    ],
    nextVerse: "Next ↻",
    khushuTag: "Khushu Mode",
    lockedInSub: "Locked In",
    timerTab: "Timer",
    qiblaTab: "Qibla",
    dunyaPause: "Dunya on pause",
    alignedLbl: "ALIGNED",
    turnRight: (deg) => `RIGHT ${deg}°`,
    turnLeft: (deg) => `LEFT ${deg}°`,
    sensorActive: "Sensor Active",
    calibrateDemo: "Rotate (Demo / Calibrate)",
    leaveWarningTitle: "Stay locked in.",
    leaveWarningBody:
      "Leaving Khushu Mode early dims your focus for this prayer window.",
    fastForwardDemo: "Fast-Forward Timer (Demo) →",
    simulateLeaveBtn: "Simulate Leaving App",
    ivePrayedCheckIn: "I've Prayed · Check In",
    simulateNoSensor: "Simulate (No Sensor)",
    details: "Details",
    cardinalN: "N",
    cardinalS: "S",
    cardinalE: "E",
    cardinalW: "W",
    checkInTag: "2-Tap Log",
    didYouPray: (name) => `Did you pray ${name}?`,
    privateReflectionSub: "Private reflection — only for your own growth.",
    notYetSnooze: "Not yet · Snooze +5m",
    formatLabel: "1. Format (Sahih al-Bukhari 645)",
    soloLabel: "Solo",
    soloSub: "Prayed individually",
    jamaahLabel: "Jama'ah",
    jamaahBoostSub: "27 degrees focus boost",
    placeLabel: "2. Place",
    homePlace: "Home",
    masjidPlace: "Masjid",
    sisterHomeSub: "Sunnah priority (Abi Dawud 567)",
    quietSpaceSub: "Quiet space",
    brotherMasjidSub: "Top rank (Muslim 666)",
    houseOfAllahSub: "House of Allah",
    timingLine: (tier) => `Timing (${tier})`,
    multJamaahLine: "Jama'ah Multiplier",
    multSoloLine: "Solo (Standard)",
    nightGuardLine: "Night Guard Bonus (Fajr/Isha Jama'ah)",
    focusTotalLine: "Private Muhasabah Score",
    logPrayer: "Log Prayer",
    lanternLit: "Lantern lit.",
    checkinUpdated: "Check-in updated",
    jumuahName: "Jumu'ah",
    viewStatsBtn: "View Your Sanctuary",
    backToNowBtn: "Back to Now",
    privateNote:
      "Only Allah weighs true reward and sincerity. This record stays strictly private on your device.",
    mosqueSheetTitle: "Nearby mosques",
    osmLive: "OpenStreetMap Live",
    cachedPreview: "Local Cached Preview",
    unavailableSource: "OpenStreetMap Unavailable",
    within500: "Within 500m",
    within1000: "Within 1 km",
    findingMosques: "Finding mosques nearby...",
    noMosquesFallback:
      "Could not load local OpenStreetMap results right now. Search directly in Maps:",
    openMapsSearch: "Search Mosques in Google Maps",
    goBtn: "Go",
    landingPillar1Title: "Break the Scroll",
    landingPillar1Body:
      "When the Adhan window opens, Waqt interrupts doomscrolling with a calm full-screen decision and a 5-second hold-to-snooze friction.",
    landingPillar2Title: "Protected Ikhlas",
    landingPillar2Body:
      "Secular apps turn habits into public clout. Waqt removes squads and score-sharing so worship stays private between you and Allah.",
    landingPillar3Title: "Built with Islamic Nuance",
    landingPillar3Body:
      "Brother & Sister Sunnah scoring, Rest/Excused Mode, Friday Jumu'ah focus, 500m mosques, Qibla compass, and 4 languages with Arabic RTL.",
    homeNav: "Home",
    igDemoBtn: "IG Demo",
    onboardingBtn: "Onboarding",
    restOnToast: "Rest Mode is on — prompts paused",
    keepOneAppToast: "Keep at least 1 app blocked",
    gpsSyncedToast: "Synced prayer times & mosques to GPS",
    gpsDeniedToast: "Location denied — using saved city",
    gpsUnavailableToast: "GPS unavailable — keeping saved city",
    snoozedToast: (reason) => `Snoozed (${reason}) · 5 min`,
    inviteCopiedToast: "Waqt invite link copied (0 personal stats shared)",
  },
  id: {
    navNow: "Sekarang",
    navStats: "Statistik",
    navYou: "Profil",
    tagline: "Hentikan scroll. Tegakkan shalat.",
    subcopy:
      "Pemutus distraksi yang tenang untuk menjaga 5 waktu shalat. Sepenuhnya privat antara dirimu dan Allah — tanpa papan peringkat.",
    launchApp: "Buka Aplikasi Web",
    tryDemo: "Coba Simulasi Interupsi IG",
    apkBadge: "APK Android (Tahap 2)",
    antiRiyaaPill: "Anti-Riya · Privat",
    buildathonPill: "Ramadan Global Buildathon 2026",
    sunnahEyebrow: "Berlandaskan Sunnah · Tanpa Rasa Bersalah",
    sunnahHeading: "Panduan Konsistensi Pribadi",
    sunnahCards: [
      {
        cite: "Sahih al-Bukhari 527",
        title: "Awal Waktu (+30)",
        body: "Shalat segera saat adzan masuk jauh lebih utama daripada menunda.",
      },
      {
        cite: "Sahih al-Bukhari 645",
        title: "Berjamaah (×2.7)",
        body: "Mencerminkan keutamaan 27 derajat shalat berjamaah.",
      },
      {
        cite: "Muslim 666 · Abi Dawud 567",
        title: "Nuansa Tempat (+15)",
        body: "Masjid/Musholla utama bagi Ikhwan; Rumah bernilai penuh bagi Akhwat.",
      },
      {
        cite: "Sahih Muslim 656",
        title: "Penjaga Malam (+10)",
        body: "Tambahan konsistensi untuk Subuh dan Isya berjamaah.",
      },
    ],
    footerNote: "Dibangun untuk Ramadan Global Buildathon 2026 (Kategori Produktivitas).",
    inviteCopied: "Tautan undangan disalin!",
    sunArcLabel: "Lintasan Matahari",
    onbStartBtn: "Mulai Pengaturan Privat",
    onbStep2Eyebrow: "Langkah 2 dari 3 · Pengaturan",
    onbStep2Title: "Disesuaikan dengan bijak.",
    onbLocationLbl: "Lokasi",
    onbDefaultCity: "Bawaan · Ketuk Profil → GPS untuk sinkronisasi",
    onbSetupLbl: "Mode Hitungan & Shalat Jumat",
    onbBrother: "Ikhwan",
    onbBrotherSub: "Bonus Masjid +15; Jumat hadir untuk semua",
    onbSister: "Akhwat",
    onbSisterSub: "Bonus Rumah +15 (Abi Dawud 567) + Mode Udzur",
    onbSkip: "Pilih tidak menyebutkan",
    onbSkipSub: "Perhitungan netral seimbang",
    onbTrapLbl: "Aplikasi Distraksi Utama",
    onbNextGoal: "Lanjut · Niat Harian",
    onbStep3Eyebrow: "Langkah 3 dari 3 · Niat",
    onbStep3Title: "Satu niat pribadi.",
    onbStep3Sub: "Hanya menjaga shalat 5 waktu tepat waktu. Tanpa distraksi.",
    onbGoals: [
      { id: "5/5 Tepat Waktu", sub: "Menjaga seluruh shalat wajib di dalam waktunya" },
      { id: "3+ Awal Waktu", sub: "Shalat dalam 15 menit setelah adzan (Bukhari 527)" },
      { id: "1+ Berjamaah Harian", sub: "Membangun jangkar berjamaah setiap hari (×2.7)" },
    ],
    onbGoNow: "Masuk ke Beranda",
    streak: (d) => `Istiqamah ${d}h`,
    restProtectedTitle: "Streak-mu tetap terjaga.",
    restProtectedBody:
      "Pengingat shalat dijeda tanpa penalti. Berikut dzikir ringan untuk waktu ini:",
    restResume: "Lanjutkan",
    loggedBadge: "Tercatat ✓",
    nextLabel: "Berikutnya",
    windowEndsIn: (m) => `Waktu berikutnya dalam ${m}m`,
    sunriseIn: (m) => `Syuruq dalam ${m}m`,
    prayedToday: (n) => `${n}/5 shalat hari ini`,
    calculationAuthority: (authority, city) => `${authority} · ${city}`,
    timingTier: (tier) => ({ "First Call": "Awal Waktu", "On Time": "Tepat Waktu", "Last Stretch": "Menjelang Akhir", "Qada / Late": "Qada / Terlambat" }[tier] ?? tier),
    distanceToMakkah: (km) => `${km} km ke Makkah`,
    prayed: "Sudah shalat",
    restDhikr: "Mahasuci Allah dan segala puji bagi-Nya; Mahasuci Allah Yang Mahaagung.",
    lockIn: "Masuk Waktu Shalat",
    retest: "Perbarui Catatan",
    demoTitle: (trap) => `Simulasi Interupsi ${trap}`,
    demoSub: "Lihat layar pemutus scroll bekerja langsung",
    demoCta: "Coba Demo →",
    nearbyListHint: "daftar",
    walkMin: (m) => `${m} mnt jalan kaki`,
    statsTitle: "Ruang Tenangmu",
    statsEyebrow: "Muhasabah Pribadi",
    privateLbl: "Privat",
    onTimeSub: "TEPAT WAKTU",
    streakLine: (d) => `${d} hari istiqamah tepat waktu`,
    firstCallLine: (pct) => `${pct}% berjamaah`,
    consistencyIndexLine: (pts) => `Indeks Muhasabah Pribadi: ${pts}`,
    prayerStrengthTitle: "Kekuatan Shalat (Bulan Ini)",
    anchorLabel: (p, pct) => `Terkuat: ${p} ${pct}%`,
    reclaimed: "Waktu Pulih",
    reclaimedSub: "Terselamatkan dari scroll",
    jamaahLbl: "Berjamaah",
    jamaahSub: "Shalat berjamaah",
    calmKhushuLbl: "Khusyuk Tenang",
    calmKhushuSub: "Sesi shalat tepat waktu",
    lightscapeTitle: "Peta Cahaya 30 Hari",
    tapDayHint: "Ketuk hari di bawah untuk melihat 5 shalatnya.",
    dayInspectText: (d, lit, jam, rest) =>
      rest > 0
        ? `Hari ke-${d}: ${lit}/5 tercatat (${rest} dilindungi Mode Udzur).`
        : `Hari ke-${d}: ${lit}/5 shalat tercatat (${jam} berjamaah).`,
    sampleModeLbl: "Contoh Demo",
    freshModeLbl: "Mulai Baru (0)",
    sampleBanner: "Contoh data ditampilkan di perangkat ini.",
    startPrivate: "Mulai catatan pribadi",
    sectionShieldCare: "Perlindungan & Perawatan",
    sectionPrayerSetup: "Pengaturan Shalat",
    sectionAppDemo: "Aplikasi & Demo",
    privacyVault: "Brankas privasi di perangkat",
    exportData: "Ekspor JSON",
    resetData: "Hapus data lokal",
    resetConfirm: "Hapus semua riwayat shalat dan preferensi yang tersimpan di perangkat ini? Tindakan ini tidak dapat dibatalkan.",
    youEyebrow: "Preferensi & Ibadah",
    youProfileName: "Preferensi",
    youLang: "Bahasa",
    youScoring: "Mode Perhitungan Pribadi",
    youScoringBrother:
      "Masjid/Musholla +15 (Muslim 666) & hari Jumat mengaktifkan mode Jumat.",
    youScoringSister:
      "Rumah bernilai penuh +15 (Abi Dawud 567); Masjid +10. Mode Udzur aktif.",
    youScoringSkip: "Hitungan seimbang +12 untuk Rumah maupun Masjid.",
    fridayPreviewTitle: "Pratinjau Hari Jumat",
    fridayPreviewSub: "Pratinjau Jumat kapan saja, untuk semua",
    calcMethodTitle: "Metode Hisab Waktu Shalat",
    youRest: "Mode Istirahat / Udzur",
    youRestSub: "Jeda pengingat shalat & jaga streak tetap aman.",
    youBlocked: "Aplikasi Diblokir Saat Adzan",
    syncGpsBtn: "Pakai GPS",
    gpsSub: "Sinkronisasi Aladhan + OpenStreetMap",
    inviteTitle: "Ajak teman pakai Waqt",
    inviteSub:
      "Bagikan aplikasinya (Jariyah). Catatan shalatmu tetap 100% rahasia.",
    inviteBtn: "Bagikan",
    takeoverLocked: "Adzan Masuk · Terkunci",
    takeoverTimeFor: "Telah masuk waktu",
    takeoverCopy: (trap, m) =>
      `Tutup ${trap} sebentar. Feed-mu tetap ada ${m} menit lagi.`,
    takeoverDur: "Butuh waktu berapa lama?",
    holdSnooze: "Tahan 5 dtk untuk Tunda (5 mnt)",
    keepHolding: (rem) => `Terus tahan (${rem} dtk)...`,
    breathPause: "Jeda Napas",
    breathPromptOne: "Tarik napas",
    breathPromptTwo: "Tahan perlahan",
    breathPromptThree: "Kembali dengan niat",
    holdFullToast: "Tahan penuh 5 detik untuk menunda",
    feedLockedToast: "Feed terkunci. Putuskan dulu.",
    backLabel: "← Kembali",
    homeLabel: "○ Beranda",
    neverMind: "Tidak jadi — Mulai shalat",
    snoozeSheetEyebrow: "Refleksi Jujur",
    snoozeSheetTitle: "Kenapa tunda 5 menit?",
    snoozeSheetSub: "Tanpa rasa bersalah — menjaga catatan waktumu tetap jujur.",
    snoozeReasons: [
      { id: "Driving", label: "Sedang berkendara", sub: "Menepi dulu dengan aman" },
      { id: "In a meeting", label: "Sedang rapat / kelas", sub: "Akan keluar 5 menit lagi" },
      { id: "Still scrolling", label: "Masih scroll (jujur)", sub: "Saya akan shalat setelah 5 menit" },
    ],
    nextVerse: "Berikutnya ↻",
    khushuTag: "Mode Khusyuk",
    lockedInSub: "Fokus Shalat",
    timerTab: "Timer",
    qiblaTab: "Kiblat",
    dunyaPause: "Jeda sejenak dari dunia",
    alignedLbl: "TEPAT KIBLAT",
    turnRight: (deg) => `KANAN ${deg}°`,
    turnLeft: (deg) => `KIRI ${deg}°`,
    sensorActive: "Sensor Aktif",
    calibrateDemo: "Putar (Demo / Kalibrasi)",
    leaveWarningTitle: "Tetap fokus.",
    leaveWarningBody:
      "Meninggalkan Mode Khusyuk terlalu cepat mengurangi fokus waktumu.",
    fastForwardDemo: "Percepat Timer (Demo) →",
    simulateLeaveBtn: "Simulasi Keluar Aplikasi",
    ivePrayedCheckIn: "Sudah Shalat · Catat",
    simulateNoSensor: "Simulasi (Tanpa Sensor)",
    details: "Rincian",
    cardinalN: "U",
    cardinalS: "S",
    cardinalE: "T",
    cardinalW: "B",
    checkInTag: "Catat 2 Ketuk",
    didYouPray: (name) => `Sudah shalat ${name}?`,
    privateReflectionSub: "Catatan pribadi — hanya untuk muhasabah dirimu.",
    notYetSnooze: "Belum · Tunda +5 mnt",
    formatLabel: "1. Cara Shalat (Sahih al-Bukhari 645)",
    soloLabel: "Sendiri",
    soloSub: "Shalat munfarid",
    jamaahLabel: "Berjamaah",
    jamaahBoostSub: "Keutamaan 27 derajat",
    placeLabel: "2. Tempat",
    homePlace: "Rumah",
    masjidPlace: "Masjid / Musholla",
    sisterHomeSub: "Prioritas Sunnah (Abi Dawud 567)",
    quietSpaceSub: "Tempat tenang",
    brotherMasjidSub: "Utama (Muslim 666)",
    houseOfAllahSub: "Rumah Allah",
    timingLine: (tier) => `Waktu (${tier})`,
    multJamaahLine: "Pengali Berjamaah",
    multSoloLine: "Sendiri (Standar)",
    nightGuardLine: "Bonus Subuh/Isya Berjamaah",
    focusTotalLine: "Skor Muhasabah Pribadi",
    logPrayer: "Catat Shalat",
    lanternLit: "Lentera menyala.",
    checkinUpdated: "Catatan diperbarui",
    jumuahName: "Jumat",
    viewStatsBtn: "Lihat Ruang Tenangmu",
    backToNowBtn: "Kembali ke Sekarang",
    privateNote:
      "Hanya Allah yang menilai pahala dan keikhlasan. Catatan ini tersimpan privat di perangkatmu.",
    mosqueSheetTitle: "Masjid & Musholla terdekat",
    osmLive: "OpenStreetMap Langsung",
    cachedPreview: "Pratinjau Lokal Jakarta",
    unavailableSource: "OpenStreetMap Tidak Tersedia",
    within500: "Radius 500m",
    within1000: "Radius 1 km",
    findingMosques: "Mencari masjid & musholla terdekat...",
    noMosquesFallback:
      "Hasil OpenStreetMap lokal belum tersedia saat ini. Cari langsung di Maps:",
    openMapsSearch: "Cari Masjid di Google Maps",
    goBtn: "Rute",
    landingPillar1Title: "Putus Rantai Scroll",
    landingPillar1Body:
      "Saat adzan masuk, Waqt menghentikan doomscrolling dengan layar penuh yang tenang dan tombol tahan 5 detik untuk menunda.",
    landingPillar2Title: "Menjaga Keikhlasan",
    landingPillar2Body:
      "Tanpa pamer skor atau leaderboard. Ibadah adalah urusan pribadi antara dirimu dan Allah.",
    landingPillar3Title: "Fikih & Konteks Nyata",
    landingPillar3Body:
      "Nuansa hitungan Ikhwan & Akhwat, Mode Udzur, mode Jumat otomatis, masjid/musholla 500m, kompas kiblat, dan 4 bahasa termasuk Arab RTL.",
    homeNav: "Beranda",
    igDemoBtn: "Demo IG",
    onboardingBtn: "Pengaturan Awal",
    restOnToast: "Mode Udzur aktif — pengingat dijeda",
    keepOneAppToast: "Sisakan minimal 1 aplikasi diblokir",
    gpsSyncedToast: "Waktu shalat & masjid disinkronkan ke GPS",
    gpsDeniedToast: "Izin lokasi ditolak — memakai kota tersimpan",
    gpsUnavailableToast: "GPS tidak tersedia — memakai kota tersimpan",
    snoozedToast: (reason) => `Ditunda (${reason}) · 5 mnt`,
    inviteCopiedToast: "Tautan Waqt disalin (0 data pribadi dibagikan)",
  },
  ms: {
    navNow: "Sekarang",
    navStats: "Statistik",
    navYou: "Profil",
    tagline: "Hentikan tatalan. Dirikan solat.",
    subcopy:
      "Pemutus gangguan yang tenang untuk menjaga 5 waktu solat. Sepenuhnya peribadi antara anda dan Allah — tiada papan pendahulu.",
    launchApp: "Buka Aplikasi Web",
    tryDemo: "Cuba Simulasi Gangguan IG",
    apkBadge: "APK Android (Fasa 2)",
    antiRiyaaPill: "Anti-Riya · Peribadi",
    buildathonPill: "Ramadan Global Buildathon 2026",
    sunnahEyebrow: "Berpandukan Sunnah · Tanpa Rasa Bersalah",
    sunnahHeading: "Panduan Konsistensi Peribadi",
    sunnahCards: [
      {
        cite: "Sahih al-Bukhari 527",
        title: "Awal Waktu (+30)",
        body: "Mendirikan solat sebaik masuk waktu lebih utama daripada melengahkannya.",
      },
      {
        cite: "Sahih al-Bukhari 645",
        title: "Berjemaah (×2.7)",
        body: "Mencerminkan kelebihan 27 darjat solat secara berjemaah.",
      },
      {
        cite: "Muslim 666 · Abi Dawud 567",
        title: "Nuansa Tempat (+15)",
        body: "Masjid/Surau utama untuk Muslimin; Rumah penuh untuk Muslimat.",
      },
      {
        cite: "Sahih Muslim 656",
        title: "Penjaga Malam (+10)",
        body: "Tambahan konsistensi untuk solat Subuh dan Isyak berjemaah.",
      },
    ],
    footerNote: "Dibina untuk Ramadan Global Buildathon 2026 (Trek Produktiviti).",
    inviteCopied: "Pautan jemputan disalin!",
    sunArcLabel: "Laluan Matahari",
    onbStartBtn: "Mulakan Tetapan Peribadi",
    onbStep2Eyebrow: "Langkah 2 daripada 3 · Tetapan",
    onbStep2Title: "Disesuaikan dengan teliti.",
    onbLocationLbl: "Lokasi",
    onbDefaultCity: "Asal · Tekan Profil → GPS untuk penyegerakan",
    onbSetupLbl: "Mod Kiraan & Solat Jumaat",
    onbBrother: "Muslimin",
    onbBrotherSub: "Bonus Masjid +15; Jumaat untuk semua",
    onbSister: "Muslimat",
    onbSisterSub: "Bonus Rumah +15 (Abi Dawud 567) + Mod Uzur",
    onbSkip: "Tidak dinyatakan",
    onbSkipSub: "Kiraan seimbang dan neutral",
    onbTrapLbl: "Aplikasi Gangguan Utama",
    onbNextGoal: "Seterusnya · Matlamat",
    onbStep3Eyebrow: "Langkah 3 daripada 3 · Niat",
    onbStep3Title: "Satu matlamat peribadi.",
    onbStep3Sub: "Hanya menjaga 5 solat fardu pada waktunya. Tanpa gangguan.",
    onbGoals: [
      { id: "5/5 Tepat Waktu", sub: "Menjaga semua solat wajib dalam waktunya" },
      { id: "3+ Awal Waktu", sub: "Solat dalam 15 minit selepas azan (Bukhari 527)" },
      { id: "1+ Berjemaah Harian", sub: "Membina rutin berjemaah setiap hari (×2.7)" },
    ],
    onbGoNow: "Pergi ke Halaman Utama",
    streak: (d) => `Istiqamah ${d}h`,
    restProtectedTitle: "Streak anda dilindungi.",
    restProtectedBody:
      "Sekatan solat dihentikan seketika tanpa penalti. Zikir ringkas untuk waktu ini:",
    restResume: "Sambung",
    loggedBadge: "Direkod ✓",
    nextLabel: "Seterusnya",
    windowEndsIn: (m) => `Waktu seterusnya dalam ${m}m`,
    sunriseIn: (m) => `Syuruk dalam ${m}m`,
    prayedToday: (n) => `${n}/5 solat hari ini`,
    calculationAuthority: (authority, city) => `${authority} · ${city}`,
    timingTier: (tier) => ({ "First Call": "Awal Waktu", "On Time": "Dalam Waktu", "Last Stretch": "Hujung Waktu", "Qada / Late": "Qada / Lewat" }[tier] ?? tier),
    distanceToMakkah: (km) => `${km} km ke Makkah`,
    prayed: "Telah solat",
    restDhikr: "Maha Suci Allah dan segala puji bagi-Nya; Maha Suci Allah Yang Maha Agung.",
    lockIn: "Mulakan Solat",
    retest: "Kemas Kini Rekod",
    demoTitle: (trap) => `Simulasi Gangguan ${trap}`,
    demoSub: "Lihat skrin pemutus tatalan beraksi",
    demoCta: "Cuba Demo →",
    nearbyListHint: "senarai",
    walkMin: (m) => `${m} min berjalan`,
    statsTitle: "Ruang Tenangmu",
    statsEyebrow: "Muhasabah Peribadi",
    privateLbl: "Peribadi",
    onTimeSub: "AWAL WAKTU",
    streakLine: (d) => `${d} hari istiqamah awal waktu`,
    firstCallLine: (pct) => `${pct}% berjemaah`,
    consistencyIndexLine: (pts) => `Indeks Muhasabah Peribadi: ${pts}`,
    prayerStrengthTitle: "Kekuatan Solat (Bulan Ini)",
    anchorLabel: (p, pct) => `Terkuat: ${p} ${pct}%`,
    reclaimed: "Masa Jimat",
    reclaimedSub: "Diselamatkan daripada tatalan",
    jamaahLbl: "Berjemaah",
    jamaahSub: "Solat secara berjemaah",
    calmKhushuLbl: "Khusyuk Tenang",
    calmKhushuSub: "Sesi solat tepat waktu",
    lightscapeTitle: "Lentera 30 Hari",
    tapDayHint: "Tekan mana-mana hari di bawah untuk melihat 5 solatnya.",
    dayInspectText: (d, lit, jam, rest) =>
      rest > 0
        ? `Hari ke-${d}: ${lit}/5 direkod (${rest} dilindungi Mod Uzur).`
        : `Hari ke-${d}: ${lit}/5 solat direkod (${jam} berjemaah).`,
    sampleModeLbl: "Contoh Demo",
    freshModeLbl: "Mula Baharu (0)",
    sampleBanner: "Data contoh dipaparkan pada peranti ini.",
    startPrivate: "Mulakan catatan peribadi",
    sectionShieldCare: "Perlindungan & Penjagaan",
    sectionPrayerSetup: "Persediaan Solat",
    sectionAppDemo: "Aplikasi & Demo",
    privacyVault: "Peti privasi pada peranti",
    exportData: "Eksport JSON",
    resetData: "Tetapkan semula data",
    resetConfirm: "Padam semua sejarah solat dan tetapan yang disimpan pada peranti ini? Tindakan ini tidak boleh dibatalkan.",
    youEyebrow: "Tetapan & Penjagaan",
    youProfileName: "Keutamaan",
    youLang: "Bahasa",
    youScoring: "Mod Kiraan Peribadi",
    youScoringBrother:
      "Masjid/Surau +15 (Muslim 666) & hari Jumaat aktifkan mod Jumaat.",
    youScoringSister:
      "Rumah bonus penuh +15 (Abi Dawud 567); Masjid +10. Mod Uzur sedia.",
    youScoringSkip: "Kiraan seimbang +12 untuk Rumah dan Masjid.",
    fridayPreviewTitle: "Pratonton Hari Jumaat",
    fridayPreviewSub: "Pratonton Jumaat pada bila-bila masa untuk semua",
    calcMethodTitle: "Kaedah Kiraan Waktu Solat",
    youRest: "Mod Rehat / Uzur",
    youRestSub: "Henti seketika peringatan & lindungi streak.",
    youBlocked: "Aplikasi Disekat Semasa Azan",
    syncGpsBtn: "Guna GPS",
    gpsSub: "Penyegerakan Aladhan + OpenStreetMap",
    inviteTitle: "Ajak rakan guna Waqt",
    inviteSub:
      "Kongsi aplikasi ini sahaja. Rekod solat anda kekal 100% rahsia.",
    inviteBtn: "Kongsi",
    takeoverLocked: "Azan Masuk · Dikunci",
    takeoverTimeFor: "Telah masuk waktu",
    takeoverCopy: (trap, m) =>
      `Rehat seketika daripada ${trap}. Solat hanya ${m} minit.`,
    takeoverDur: "Berapa lama anda perlukan?",
    holdSnooze: "Tahan 5 saat untuk Tangguh (5 min)",
    keepHolding: (rem) => `Terus tahan (${rem}s)...`,
    breathPause: "Jeda Nafas",
    breathPromptOne: "Tarik nafas",
    breathPromptTwo: "Tahan perlahan",
    breathPromptThree: "Kembali dengan niat",
    holdFullToast: "Tahan penuh 5 saat untuk menangguh",
    feedLockedToast: "Skrin dikunci. Buat keputusan dahulu.",
    backLabel: "← Kembali",
    homeLabel: "○ Utama",
    neverMind: "Batalkan — Mulakan solat",
    snoozeSheetEyebrow: "Semakan Jujur",
    snoozeSheetTitle: "Mengapa tangguh 5 minit?",
    snoozeSheetSub: "Tiada rasa bersalah — sekadar mengekalkan kejujuran rekod.",
    snoozeReasons: [
      { id: "Driving", label: "Sedang memandu", sub: "Berhenti dengan selamat dahulu" },
      { id: "In a meeting", label: "Dalam mesyuarat / kelas", sub: "Keluar dalam 5 minit lagi" },
      { id: "Still scrolling", label: "Masih menatal (jujur)", sub: "Saya akan solat selepas 5 minit" },
    ],
    nextVerse: "Seterusnya ↻",
    khushuTag: "Mod Khusyuk",
    lockedInSub: "Fokus Solat",
    timerTab: "Pemasa",
    qiblaTab: "Kiblat",
    dunyaPause: "Dunia direhatkan seketika",
    alignedLbl: "TEPAT KIBLAT",
    turnRight: (deg) => `KANAN ${deg}°`,
    turnLeft: (deg) => `KIRI ${deg}°`,
    sensorActive: "Sensor Aktif",
    calibrateDemo: "Putar (Demo / Kalibrasi)",
    leaveWarningTitle: "Kekal fokus.",
    leaveWarningBody:
      "Keluar daripada Mod Khusyuk lebih awal mengurangkan fokus waktu ini.",
    fastForwardDemo: "Pecut Pemasa (Demo) →",
    simulateLeaveBtn: "Simulasi Keluar Aplikasi",
    ivePrayedCheckIn: "Sudah Solat · Catat",
    simulateNoSensor: "Simulasi (Tanpa Sensor)",
    details: "Butiran",
    cardinalN: "U",
    cardinalS: "S",
    cardinalE: "T",
    cardinalW: "B",
    checkInTag: "Rekod 2 Tekan",
    didYouPray: (name) => `Sudah solat ${name}?`,
    privateReflectionSub: "Refleksi peribadi — hanya untuk muhasabah diri.",
    notYetSnooze: "Belum · Tangguh +5m",
    formatLabel: "1. Cara Solat (Sahih al-Bukhari 645)",
    soloLabel: "Sendirian",
    soloSub: "Solat bersendirian",
    jamaahLabel: "Berjemaah",
    jamaahBoostSub: "Kelebihan 27 darjat",
    placeLabel: "2. Tempat",
    homePlace: "Rumah",
    masjidPlace: "Masjid / Surau",
    sisterHomeSub: "Keutamaan Sunnah (Abi Dawud 567)",
    quietSpaceSub: "Ruang tenang",
    brotherMasjidSub: "Utama (Muslim 666)",
    houseOfAllahSub: "Rumah Allah",
    timingLine: (tier) => `Waktu (${tier})`,
    multJamaahLine: "Gandaan Jemaah",
    multSoloLine: "Sendirian (Biasa)",
    nightGuardLine: "Bonus Subuh/Isyak Berjemaah",
    focusTotalLine: "Skor Muhasabah Peribadi",
    logPrayer: "Rekod Solat",
    lanternLit: "Lentera menyala.",
    checkinUpdated: "Catatan dikemas kini",
    jumuahName: "Jumaat",
    viewStatsBtn: "Lihat Ruang Tenangmu",
    backToNowBtn: "Kembali ke Sekarang",
    privateNote:
      "Hanya Allah yang menilai keikhlasan dan ganjaran. Rekod ini kekal peribadi pada peranti anda.",
    mosqueSheetTitle: "Masjid & Surau berdekatan",
    osmLive: "OpenStreetMap Langsung",
    cachedPreview: "Pratonton Tempatan Jakarta",
    unavailableSource: "OpenStreetMap Tidak Tersedia",
    within500: "Dalam 500m",
    within1000: "Dalam 1 km",
    findingMosques: "Mencari masjid & surau berdekatan...",
    noMosquesFallback:
      "Tiada data OpenStreetMap tempatan buat masa ini. Cari terus di Peta:",
    openMapsSearch: "Cari Masjid di Google Maps",
    goBtn: "Pergi",
    landingPillar1Title: "Hentikan Tatalan",
    landingPillar1Body:
      "Apabila waktu solat tiba, Waqt menghentikan tatalan dengan skrin tenang dan geseran tekan 5 saat untuk tangguh.",
    landingPillar2Title: "Lindungi Keikhlasan",
    landingPillar2Body:
      "Tiada kongsi skor atau perbandingan sosial. Ibadah kekal rahsia antara anda dan Allah.",
    landingPillar3Title: "Reka Bentuk Mesra Sunnah",
    landingPillar3Body:
      "Kiraan Muslimin & Muslimat, Mod Uzur, mod Jumaat automatik, masjid/surau 500m, kompas kiblat, dan 4 bahasa.",
    homeNav: "Utama",
    igDemoBtn: "Demo IG",
    onboardingBtn: "Tetapan Awal",
    restOnToast: "Mod Uzur aktif — peringatan dijeda",
    keepOneAppToast: "Kekalkan sekurang-kurangnya 1 aplikasi disekat",
    gpsSyncedToast: "Waktu solat & masjid disegerakkan ke GPS",
    gpsDeniedToast: "Lokasi dinafikan — guna bandar tersimpan",
    gpsUnavailableToast: "GPS tiada — guna bandar tersimpan",
    snoozedToast: (reason) => `Ditangguh (${reason}) · 5 min`,
    inviteCopiedToast: "Pautan Waqt disalin (0 statistik dikongsi)",
  },
  ar: {
    navNow: "الآن",
    navStats: "الإحصاء",
    navYou: "حسابي",
    tagline: "أوقف التصفح. أقم الصلاة.",
    subcopy:
      "تطبيق هادئ يقطع التشتت عند دخول وقت الصلاة. خصوصية تامة بينك وبين الله — بلا مفاخرة ولا قوائم متصدرين.",
    launchApp: "افتح تطبيق الويب",
    tryDemo: "جرّب محاكاة التذكير",
    apkBadge: "تطبيق أندرويد (المرحلة ٢)",
    antiRiyaaPill: "بلا رياء · خصوصية تامة",
    buildathonPill: "هاكاثون رمضان العالمي ٢٠٢٦",
    sunnahEyebrow: "مبني على السنة · بلا لوم",
    sunnahHeading: "مؤشر المحاسبة الخاص",
    sunnahCards: [
      {
        cite: "صحيح البخاري ٥٢٧",
        title: "أول الوقت (+٣٠)",
        body: "الصلاة عند دخول وقتها أحب الأعمال من تأخيرها.",
      },
      {
        cite: "صحيح البخاري ٦٤٥",
        title: "صلاة الجماعة (×٢.٧)",
        body: "تقديراً لفضل صلاة الجماعة بسبع وعشرين درجة.",
      },
      {
        cite: "مسلم ٦٦٦ · أبو داود ٥٦٧",
        title: "مراعاة المكان (+١٥)",
        body: "المسجد للرجال والبيت للنساء بنقاط كاملة منصفة.",
      },
      {
        cite: "صحيح مسلم ٦٥٦",
        title: "حراسة الليل (+١٠)",
        body: "تشجيع إضافي لصلاة الفجر والعشاء في جماعة.",
      },
    ],
    footerNote: "صُمم لمسابقة هاكاثون رمضان ٢٠٢٦ (مسار الإنتاجية).",
    inviteCopied: "تم نسخ رابط الدعوة!",
    sunArcLabel: "مسار الشمس",
    onbStartBtn: "ابدأ الإعداد الخاص",
    onbStep2Eyebrow: "الخطوة ٢ من ٣ · الإعداد",
    onbStep2Title: "مُصمّم بعناية.",
    onbLocationLbl: "الموقع",
    onbDefaultCity: "افتراضي · حدّث الموقع من حسابي",
    onbSetupLbl: "نمط الاحتساب وصلاة الجمعة",
    onbBrother: "أخ",
    onbBrotherSub: "أفضلية المسجد +١٥ وحضور الجمعة للجميع",
    onbSister: "أخت",
    onbSisterSub: "أفضلية البيت +١٥ (أبو داود ٥٦٧) + وضع العذر",
    onbSkip: "تفضيل عدم التحديد",
    onbSkipSub: "احتساب متوازن للجميع",
    onbTrapLbl: "التطبيق الأكثر تشتيتاً",
    onbNextGoal: "التالي · الهدف اليومي",
    onbStep3Eyebrow: "الخطوة ٣ من ٣ · النية",
    onbStep3Title: "هدف خاص واحد.",
    onbStep3Sub: "التركيز على الصلوات الخمس في وقتها فقط.",
    onbGoals: [
      { id: "٥/٥ في وقتها", sub: "أداء الصلوات الخمس داخل وقتها" },
      { id: "٣+ أول الوقت", sub: "الصلاة خلال ١٥ دقيقة من الأذان" },
      { id: "١+ جماعة يومية", sub: "المحافظة على جماعة يومية على الأقل" },
    ],
    onbGoNow: "الانتقال إلى الرئيسية",
    streak: (d) => `${d} يوم التزام`,
    restProtectedTitle: "سلسلتك محفوظة.",
    restProtectedBody:
      "تم إيقاف تنبيهات الحجب مؤقتاً دون أي نقصان. إليك ذكراً لطيفاً لهذا الوقت:",
    restResume: "استئناف",
    loggedBadge: "تم التسجيل ✓",
    nextLabel: "التالي",
    windowEndsIn: (m) => `الصلاة التالية بعد ${m} د`,
    sunriseIn: (m) => `الشروق بعد ${m} د`,
    prayedToday: (n) => `${n}/5 صلوات اليوم`,
    calculationAuthority: (authority, city) => `${authority} · ${city}`,
    timingTier: (tier) => ({ "First Call": "أول الوقت", "On Time": "في الوقت", "Last Stretch": "آخر الوقت", "Qada / Late": "قضاء / متأخر" }[tier] ?? tier),
    distanceToMakkah: (km) => `${km} كم إلى مكة`,
    prayed: "تمت الصلاة",
    restDhikr: "سبحان الله وبحمده، سبحان الله العظيم.",
    lockIn: "ابدأ الصلاة",
    retest: "تحديث السجل",
    demoTitle: (trap) => `تجربة إيقاف ${trap}`,
    demoSub: "شاهد شاشة التذكير أثناء التصفح",
    demoCta: "جرّب الآن ←",
    nearbyListHint: "القائمة",
    walkMin: (m) => `${m} د مشياً`,
    statsTitle: "محرابك الخاص",
    statsEyebrow: "محاسبة شخصية",
    privateLbl: "خاص بك",
    onTimeSub: "في وقتها",
    streakLine: (d) => `${d} يوم مواظبة في الوقت`,
    firstCallLine: (pct) => `${pct}% في الجماعة`,
    consistencyIndexLine: (pts) => `مؤشر المحاسبة الخاص: ${pts}`,
    prayerStrengthTitle: "انتظام الصلوات (هذا الشهر)",
    anchorLabel: (p, pct) => `الأقوى: ${p} ${pct}%`,
    reclaimed: "وقت مستعاد",
    reclaimedSub: "محفوظ من التصفح",
    jamaahLbl: "الجماعة",
    jamaahSub: "صلوات في جماعة",
    calmKhushuLbl: "خشوع هادئ",
    calmKhushuSub: "صلوات مطمئنة في وقتها",
    lightscapeTitle: "سجل ٣٠ يوماً",
    tapDayHint: "اضغط على أي يوم لمعاينة صلواته الخمس.",
    dayInspectText: (d, lit, jam, rest) =>
      rest > 0
        ? `اليوم ${d}: ${lit}/5 مسجّلة (${rest} محفوظة بوضع العذر).`
        : `اليوم ${d}: ${lit}/5 صلوات مسجّلة (${jam} في جماعة).`,
    sampleModeLbl: "بيانات تجريبية",
    freshModeLbl: "ابدأ من الصفر",
    sampleBanner: "تظهر بيانات تجريبية على هذا الجهاز.",
    startPrivate: "ابدأ سجلاً خاصاً",
    sectionShieldCare: "الحماية والعناية",
    sectionPrayerSetup: "إعداد الصلاة",
    sectionAppDemo: "التطبيق والتجربة",
    privacyVault: "خزنة الخصوصية على الجهاز",
    exportData: "تصدير JSON",
    resetData: "إعادة ضبط البيانات",
    resetConfirm: "حذف كل سجل الصلوات والتفضيلات المحفوظة على هذا الجهاز؟ لا يمكن التراجع عن ذلك.",
    youEyebrow: "الإعدادات والعناية",
    youProfileName: "التفضيلات",
    youLang: "اللغة",
    youScoring: "نمط الاحتساب الشخصي",
    youScoringBrother: "المسجد +١٥ (مسلم ٦٦٦) وتفعيل وضع الجمعة.",
    youScoringSister: "البيت +١٥ (أبو داود ٥٦٧) والمسجد +١٠ مع وضع العذر.",
    youScoringSkip: "احتساب متوازن +١٢ للبيت والمسجد.",
    fridayPreviewTitle: "معاينة يوم الجمعة",
    fridayPreviewSub: "معاينة حضور الجمعة في أي يوم وللجميع",
    calcMethodTitle: "طريقة حساب المواقيت",
    youRest: "وضع الراحة / العذر",
    youRestSub: "إيقاف التنبيهات مؤقتاً مع حفظ السلسلة.",
    youBlocked: "التطبيقات المحجوبة عند الأذان",
    syncGpsBtn: "تحديث الموقع",
    gpsSub: "مزامنة المواقيت وأقرب المساجد",
    inviteTitle: "ادعُ صديقاً إلى وقت",
    inviteSub: "شارك التطبيق فقط صدقةً جارية. سجلات صلاتك سرّية تماماً.",
    inviteBtn: "مشاركة",
    takeoverLocked: "دخل الوقت · مقفل",
    takeoverTimeFor: "حان الآن وقت صلاة",
    takeoverCopy: (trap, m) =>
      `أغلق ${trap} الآن. لن يفوتك شيء خلال ${m} دقيقة.`,
    takeoverDur: "كم دقيقة تحتاج للصلاة؟",
    holdSnooze: "اضغط ٥ ثوانٍ للتأجيل (٥ د)",
    keepHolding: (rem) => `استمر بالضغط (${rem} ث)...`,
    breathPause: "استراحة تنفّس",
    breathPromptOne: "شهيق",
    breathPromptTwo: "تمهّل",
    breathPromptThree: "عُد بنيّة",
    holdFullToast: "استمر بالضغط ٥ ثوانٍ كاملة للتأجيل",
    feedLockedToast: "التصفح مقفل. اتخذ قرارك أولاً.",
    backLabel: "رجوع →",
    homeLabel: "○ الرئيسية",
    neverMind: "تراجع — ابدأ الصلاة",
    snoozeSheetEyebrow: "مصارحة هادئة",
    snoozeSheetTitle: "سبب التأجيل ٥ دقائق؟",
    snoozeSheetSub: "بلا لوم — لتبقى متابعتك صادقة.",
    snoozeReasons: [
      { id: "Driving", label: "في الطريق / القيادة", sub: "سأتوقف بأمان أولاً" },
      { id: "In a meeting", label: "في اجتماع / محاضرة", sub: "سأخرج خلال ٥ دقائق" },
      { id: "Still scrolling", label: "ما زلت أتصفح (بصدق)", sub: "سأبدأ الصلاة بعد ٥ دقائق" },
    ],
    nextVerse: "التالي ↻",
    khushuTag: "وضع الخشوع",
    lockedInSub: "في وقت الصلاة",
    timerTab: "المؤقت",
    qiblaTab: "القبلة",
    dunyaPause: "الدنيا في استراحة",
    alignedLbl: "متجه للقبلة",
    turnRight: (deg) => `يمين ${deg}°`,
    turnLeft: (deg) => `يسار ${deg}°`,
    sensorActive: "البوصلة نشطة",
    calibrateDemo: "تدوير (تجربة / معايرة)",
    leaveWarningTitle: "حافظ على خشوعك.",
    leaveWarningBody: "مغادرة وضع الخشوع مبكراً تقلل تركيزك لهذه الصلاة.",
    fastForwardDemo: "تقديم المؤقت (تجربة) ←",
    simulateLeaveBtn: "تجربة مغادرة التطبيق",
    ivePrayedCheckIn: "صليت · تسجيل",
    simulateNoSensor: "محاكاة (دون مستشعر)",
    details: "التفاصيل",
    cardinalN: "ش",
    cardinalS: "ج",
    cardinalE: "ق",
    cardinalW: "غ",
    checkInTag: "تسجيل سريع",
    didYouPray: (name) => `هل صليت ${name}؟`,
    privateReflectionSub: "متابعة خاصة بك وحدك.",
    notYetSnooze: "ليس بعد · تأجيل ٥ د",
    formatLabel: "١. الصفة (صحيح البخاري ٦٤٥)",
    soloLabel: "منفرداً",
    soloSub: "صلاة الفرد",
    jamaahLabel: "في جماعة",
    jamaahBoostSub: "فضل ٢٧ درجة",
    placeLabel: "٢. المكان",
    homePlace: "البيت",
    masjidPlace: "المسجد",
    sisterHomeSub: "الأفضلية في السنة (أبو داود ٥٦٧)",
    quietSpaceSub: "مكان هادئ",
    brotherMasjidSub: "أعظم فضلاً (مسلم ٦٦٦)",
    houseOfAllahSub: "بيت الله",
    timingLine: (tier) => `الوقت (${tier})`,
    multJamaahLine: "مضاعف الجماعة",
    multSoloLine: "منفرداً",
    nightGuardLine: "إضافي الفجر والعشاء جماعة",
    focusTotalLine: "مؤشر المحاسبة الخاص",
    logPrayer: "تسجيل الصلاة",
    lanternLit: "أُضيء سراجك.",
    checkinUpdated: "تم تحديث التسجيل",
    jumuahName: "الجمعة",
    viewStatsBtn: "عرض محرابك",
    backToNowBtn: "العودة إلى الآن",
    privateNote:
      "الله وحده يعلم الإخلاص ويزن الأجر. هذا السجل يبقى محفوظاً بخصوصية تامة على جهازك.",
    mosqueSheetTitle: "أقرب المساجد إليك",
    osmLive: "بيانات الخريطة الحية",
    cachedPreview: "معاينة محلية",
    unavailableSource: "تعذر الاتصال بالخريطة",
    within500: "ضمن ٥٠٠ م",
    within1000: "ضمن ١ كم",
    findingMosques: "جارٍ البحث عن المساجد القريبة...",
    noMosquesFallback: "تعذر جلب المساجد القريبة الآن. ابحث مباشرة في الخرائط:",
    openMapsSearch: "البحث عن المساجد في الخرائط",
    goBtn: "الاتجاه",
    landingPillar1Title: "كسر حلقة التصفح",
    landingPillar1Body:
      "عند دخول الوقت، يقطع وقت التصفح بشاشة كاملة هادئة مع زر ضغط مطوّل لخمس ثوانٍ قبل التأجيل.",
    landingPillar2Title: "حماية الإخلاص",
    landingPillar2Body:
      "لا مشاركة للأرقام ولا منافسة على الطاعات. عبادتك تبقى سراً بينك وبين الله.",
    landingPillar3Title: "تفاصيل تراعي الفقه",
    landingPillar3Body:
      "احتساب يراعي الرجال والنساء، وضع العذر، وضع الجمعة، مساجد ٥٠٠م، بوصلة القبلة، و٤ لغات.",
    homeNav: "الرئيسية",
    igDemoBtn: "تجربة IG",
    onboardingBtn: "الإعداد",
    restOnToast: "وضع العذر مفعل — التنبيهات متوقفة",
    keepOneAppToast: "أبقِ تطبيقاً واحداً محجوباً على الأقل",
    gpsSyncedToast: "تمت مزامنة المواقيت والمساجد مع موقعك",
    gpsDeniedToast: "تم رفض الموقع — استخدام المدينة المحفوظة",
    gpsUnavailableToast: "تعذر تحديد الموقع",
    snoozedToast: (reason) => `تم التأجيل (${reason}) · ٥ د`,
    inviteCopiedToast: "تم نسخ رابط التطبيق (بلا مشاركة أي بيانات)",
  },
};
