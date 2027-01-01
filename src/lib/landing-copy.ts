import type { Locale } from "@/lib/i18n";

export type ShowcaseScreenKey =
  | "now"
  | "takeover"
  | "focus-khushu"
  | "stats"
  | "qibla"
  | "you";

export interface ShowcaseItem {
  key: ShowcaseScreenKey;
  label: string;
  title: string;
  description: string;
  highlight: string;
}

export interface FlowStep {
  num: string;
  tag: string;
  title: string;
  body: string;
}

export interface TrustRow {
  criterion: string;
  typical: string;
  waqt: string;
}

export interface OemTip {
  id: string;
  brand: string;
  steps: string[];
}

export interface LandingCopy {
  nav: {
    howItWorks: string;
    insideApp: string;
    trust: string;
    install: string;
    faq: string;
  };
  hero: {
    pill: string;
    primaryCtaPlay: string;
    primaryCtaApk: string;
    secondaryWebCta: string;
    releaseInline: string;
    interactiveHint: string;
    holdPrompt: string;
    holdProgress: string;
    releasedEarly: string;
    snoozedTitle: string;
    snoozedSub: string;
    resetDemo: string;
    khushuTitle: string;
    khushuSub: string;
    ivePrayed: string;
    prayedToast: string;
    endsIn: string;
  };
  flow: {
    eyebrow: string;
    heading: string;
    sub: string;
    steps: FlowStep[];
  };
  showcase: {
    eyebrow: string;
    heading: string;
    sub: string;
    liveLocaleNote: string;
    items: ShowcaseItem[];
  };
  trust: {
    eyebrow: string;
    heading: string;
    sub: string;
    colCriterion: string;
    colTypical: string;
    colWaqt: string;
    rows: TrustRow[];
    bankingLabel: string;
    bankingApps: string[];
    sourceNote: string;
    auditCta: string;
  };
  install: {
    eyebrow: string;
    heading: string;
    sub: string;
    releaseLabel: string;
    playStatus: string;
    copySha: string;
    copiedSha: string;
    oemTitle: string;
    oemSub: string;
    oems: OemTip[];
  };
  faq: {
    eyebrow: string;
    heading: string;
    sub: string;
    items: { q: string; a: string }[];
  };
  closing: {
    eyebrow: string;
    heading: string;
    sub: string;
  };
  footer: {
    termsLink: string;
    webPreviewLink: string;
    apkLink: string;
    contactLink: string;
  };
}

export const LANDING_COPY: Record<Locale, LandingCopy> = {
  en: {
    nav: {
      howItWorks: "How it works",
      insideApp: "Inside the app",
      trust: "Trust",
      install: "Install",
      faq: "FAQ",
    },
    hero: {
      pill: "Free · No Ads · Private Only · Anti-Riyaa",
      primaryCtaPlay: "Get it on Google Play",
      primaryCtaApk: "Download Android APK",
      secondaryWebCta: "Open Full Web Preview",
      releaseInline: "v1.5.0 · 56 MB · Android 8.0+ · Open Source",
      interactiveHint: "Interactive preview — try switching prayers or holding Snooze for 5s",
      holdPrompt: "Hold 5s to Snooze (5 min)",
      holdProgress: "Keep holding",
      releasedEarly: "Take a breath — prayer only takes 5 minutes.",
      snoozedTitle: "Snoozed for 5 minutes",
      snoozedSub: "waqt. will gently return once the snooze ends.",
      resetDemo: "Reset preview",
      khushuTitle: "Khushu active",
      khushuSub: "Chosen distracting apps stay quietly paused while you pray.",
      ivePrayed: "I've prayed",
      prayedToast: "Alhamdulillah — recorded privately on this device.",
      endsIn: "ends in",
    },
    flow: {
      eyebrow: "How the interruption works",
      heading: "A quiet boundary between your feed and your prayer.",
      sub: "No loud alarms, no public streaks, no guilt. Just a calm decision right when the Adhan window opens.",
      steps: [
        {
          num: "01",
          tag: "Mid-scroll",
          title: "Adhan opens while you're in a distracting app",
          body: "When the prayer window starts and you open Instagram, TikTok, YouTube, or X, waqt. notices the foreground package name locally.",
        },
        {
          num: "02",
          tag: "Calm Pause",
          title: "One serene decision — or 5 seconds of friction",
          body: "waqt. opens its own full-screen sanctuary with an authentic verse. Tap Enter Prayer for Khushu mode, or hold Snooze for 5 intentional seconds.",
        },
        {
          num: "03",
          tag: "Private Ikhlas",
          title: "Light your lamp, then return quietly",
          body: "Once you pray or the window ends, Prayer Guard stops itself automatically. Your record stays on your phone—zero leaderboards, zero cloud sync.",
        },
      ],
    },
    showcase: {
      eyebrow: "Inside waqt. v1.5.0",
      heading: "Built with Islamic nuance, shown in full.",
      sub: "Real Android screenshots—localized automatically as you switch between English, Indonesian, Malay, and Arabic.",
      liveLocaleNote: "Showing English Android UI",
      items: [
        {
          key: "now",
          label: "Now & Sun Arc",
          title: "See the current prayer window at a glance",
          description:
            "A serene solar arc shows how much time remains in the active prayer window, with one-tap access to nearby masjids, Qibla, and Khushu.",
          highlight: "KEMENAG, JAKIM, Umm al-Qura & MWL",
        },
        {
          key: "takeover",
          label: "Adhan Pause",
          title: "Calm full-screen pause with fresh scripture",
          description:
            "v1.5.0 rotates 15+ Quran verses (QuranEnc.com) and 25+ authentic hadiths (HadeethEnc.com) cached on-device with anti-repeat memory.",
          highlight: "5-second hold-to-snooze friction",
        },
        {
          key: "focus-khushu",
          label: "Khushu Timer",
          title: "Protect your 5–30 minutes of presence",
          description:
            "Enter a quiet, dimmed Khushu session with a breathing lantern countdown and instant switch to the Qibla compass without leaving sanctuary.",
          highlight: "Zero notifications · Quiet return",
        },
        {
          key: "stats",
          label: "Your Lamps",
          title: "Private consistency without social clout",
          description:
            "Every prayer lights a gentle lamp—brighter when prayed at the first call. Strictly private on your phone to protect ikhlas.",
          highlight: "Anti-Riyaa · Only you see this",
        },
        {
          key: "qibla",
          label: "Qibla & Masjids",
          title: "Honest compass & OpenStreetMap masjids",
          description:
            "Clear bearing and distance to Makkah with honest magnetometer drift guidance, paired with nearby masjid & musholla lookup.",
          highlight: "OpenStreetMap Overpass · No tracking",
        },
        {
          key: "you",
          label: "Apps & Rest Mode",
          title: "Brother & Sister nuance, plus Rest Mode",
          description:
            "Pick exactly which distracting apps pause during Adhan, and enable dignified Rest / Excused Mode for sisters without breaking any streak.",
          highlight: "Jumu'ah focus · Full Arabic RTL",
        },
      ],
    },
    trust: {
      eyebrow: "Built for Android Trust",
      heading: "Usage Access — never AccessibilityService.",
      sub: "Most app blockers request Accessibility permissions that can read your screen and trigger banking-app anti-fraud warnings. waqt. v1.5.0 takes a safer architectural path.",
      colCriterion: "Architecture",
      colTypical: "Typical App Blockers",
      colWaqt: "waqt. v1.5.0",
      rows: [
        {
          criterion: "Android Permission",
          typical: "AccessibilityService (can read screens & keystrokes)",
          waqt: "Usage Access (PACKAGE_USAGE_STATS — package name only)",
        },
        {
          criterion: "Interruption UI",
          typical: "Persistent floating overlays over other apps",
          waqt: "Own calm full-screen pause activity at Adhan only",
        },
        {
          criterion: "Background Lifecycle",
          typical: "Always-on background watcher draining battery",
          waqt: "Starts at Adhan, stops itself automatically afterward",
        },
        {
          criterion: "Data & Accounts",
          typical: "Cloud profiles, ads, behavioral analytics",
          waqt: "Zero accounts, zero ads, 100% on-device prayer log",
        },
      ],
      bankingLabel: "Designed to stay compatible with regional banking apps",
      bankingApps: ["Mandiri Livin'", "BCA Mobile", "BRImo", "Maybank MAE"],
      sourceNote:
        "Scripture cached on-device from QuranEnc.com & HadeethEnc.com. Coordinates sent only to Aladhan & OpenStreetMap Overpass.",
      auditCta: "Inspect source on GitHub",
    },
    install: {
      eyebrow: "Android Release v1.5.0",
      heading: "Transparent release. 2-minute setup.",
      sub: "Verify the exact APK checksum before installing, then grant Usage Access and unrestricted battery so prayer windows never miss a beat.",
      releaseLabel: "Direct APK · code 7",
      playStatus: "Google Play: Internal Testing",
      copySha: "Copy SHA-256",
      copiedSha: "SHA-256 copied",
      oemTitle: "Prevent Android battery-killers from delaying Adhan",
      oemSub: "Choose your phone brand for the exact battery setting path:",
      oems: [
        {
          id: "samsung",
          brand: "Samsung",
          steps: [
            "Open Settings → Apps → waqt. → Battery.",
            "Select Unrestricted (not Optimized).",
            "In Device Care → Battery → Background usage limits, ensure waqt. is not in Sleeping apps.",
          ],
        },
        {
          id: "xiaomi",
          brand: "Xiaomi / HyperOS",
          steps: [
            "Open Settings → Apps → Manage apps → waqt.",
            "Enable Autostart and set Battery saver to No restrictions.",
            "Open Other permissions → allow Display pop-up windows while running in the background.",
          ],
        },
        {
          id: "oppo",
          brand: "OPPO / Realme",
          steps: [
            "Open Settings → Apps → App management → waqt. → Battery usage.",
            "Enable Allow background activity and Allow auto-launch.",
            "Lock waqt. in Recents if your ColorOS version clears background alarms.",
          ],
        },
        {
          id: "vivo",
          brand: "Vivo / iQOO",
          steps: [
            "Open Settings → Apps → waqt. → Battery → Background power consumption.",
            "Select High background power consumption.",
            "Enable Autostart in iManager → App management → Autostart.",
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Questions",
      heading: "Clear answers before you install.",
      sub: "Honest technical and practical details about banking apps, privacy, battery, and scripture sources.",
      items: [
        {
          q: "Does waqt. work with Indonesian & Malaysian banking apps?",
          a: "Yes. In v1.5.0, waqt. completely removed AccessibilityService and persistent floating overlays, avoiding the anti-fraud triggers common in Mandiri Livin', BCA Mobile, BRImo, and Maybank MAE. Note: some banking apps still warn about sideloaded APKs—installing via Google Play once public gives the cleanest compatibility.",
        },
        {
          q: "Is my prayer history synced to any server?",
          a: "No. waqt. has no accounts, no ads, and no analytics. Your prayer lamps, rest days, and chosen apps stay strictly on your phone. Only coordinates are sent to Aladhan (prayer times) and OpenStreetMap Overpass (nearby masjids), plus cached verse/hadith fetches from QuranEnc.com and HadeethEnc.com.",
        },
        {
          q: "Why didn't the pause trigger on my Xiaomi, OPPO, or Samsung?",
          a: "Aggressive OEM battery savers can pause scheduled alarms. Set waqt. Battery to Unrestricted (and enable Autostart on Xiaomi/OPPO/Vivo) using the brand guide above so Prayer Guard wakes right on time at Adhan.",
        },
        {
          q: "How does waqt. calculate prayer times & select verses?",
          a: "Prayer times support regional authorities including KEMENAG (Indonesia), JAKIM (Malaysia), Umm al-Qura, and Muslim World League. Verses and authentic hadiths are fetched from QuranEnc.com and HadeethEnc.com, cached locally, and rotated with anti-repeat memory.",
        },
        {
          q: "Can I use it on iPhone or desktop?",
          a: "You can preview prayer times, Qibla, and Khushu focus in the web preview, or test the interactive 5-second pause right here. Automatic app-pause over Instagram/TikTok/YouTube requires Android.",
        },
        {
          q: "Is waqt. really free?",
          a: "Yes — prayer times, gentle reminders, Qibla, nearby masjids, Rest Mode, Your Lamps, and Prayer Guard are completely free with zero ads.",
        },
      ],
    },
    closing: {
      eyebrow: "Five quiet moments a day",
      heading: "Reclaim your focus for what matters most.",
      sub: "Install waqt. v1.5.0 on Android or share it privately with someone you care about.",
    },
    footer: {
      termsLink: "Terms",
      webPreviewLink: "Web Preview",
      apkLink: "Download APK",
      contactLink: "Contact",
    },
  },

  id: {
    nav: {
      howItWorks: "Cara kerja",
      insideApp: "Tampilan",
      trust: "Keamanan",
      install: "Pasang",
      faq: "FAQ",
    },
    hero: {
      pill: "Gratis · Tanpa Iklan · Privat · Anti-Riyaa",
      primaryCtaPlay: "Unduh di Google Play",
      primaryCtaApk: "Unduh APK Android",
      secondaryWebCta: "Buka Pratinjau Web",
      releaseInline: "v1.5.0 · 56 MB · Android 8.0+ · Open Source",
      interactiveHint: "Pratinjau interaktif — coba ganti waktu shalat atau tahan Tunda 5 detik",
      holdPrompt: "Tahan 5 detik untuk tunda (5 mnt)",
      holdProgress: "Terus tahan",
      releasedEarly: "Tarik napas sejenak — shalat hanya butuh 5 menit.",
      snoozedTitle: "Ditunda selama 5 menit",
      snoozedSub: "waqt. akan kembali dengan tenang setelah waktu tunda habis.",
      resetDemo: "Ulangi pratinjau",
      khushuTitle: "Mode Khusyuk aktif",
      khushuSub: "Aplikasi pengalih perhatian tetap terjeda tenang selama kamu shalat.",
      ivePrayed: "Saya sudah shalat",
      prayedToast: "Alhamdulillah — tercatat privat di perangkatmu.",
      endsIn: "berakhir dalam",
    },
    flow: {
      eyebrow: "Cara jeda bekerja",
      heading: "Batas tenang antara lini masa dan panggilan shalat.",
      sub: "Tanpa alarm bising, tanpa streak publik, tanpa rasa bersalah. Hanya keputusan tenang saat waktu adzan tiba.",
      steps: [
        {
          num: "01",
          tag: "Saat Scroll",
          title: "Adzan masuk saat kamu membuka aplikasi hiburan",
          body: "Ketika jendela shalat aktif dan kamu membuka Instagram, TikTok, YouTube, atau X, waqt. memeriksa nama paket di memori secara lokal.",
        },
        {
          num: "02",
          tag: "Jeda Tenang",
          title: "Satu pilihan jernih — atau jeda 5 detik yang sadar",
          body: "waqt. membuka layar penuh miliknya sendiri dengan ayat Al-Qur'an. Ketuk Mulai Shalat untuk mode Khusyuk, atau tahan 5 detik untuk menunda.",
        },
        {
          num: "03",
          tag: "Ikhlas Terjaga",
          title: "Nyalakan lampumu, lalu kembali dengan tenang",
          body: "Begitu selesai shalat atau jendela berakhir, Prayer Guard berhenti otomatis. Catatanmu tetap di ponsel—tanpa papan peringkat, tanpa sinkronisasi cloud.",
        },
      ],
    },
    showcase: {
      eyebrow: "Di dalam waqt. v1.5.0",
      heading: "Dibangun dengan nuansa Islami, tampil apa adanya.",
      sub: "Tangkapan layar Android asli—otomatis menyesuaikan bahasa saat kamu berpindah antara EN, ID, MS, dan AR.",
      liveLocaleNote: "Menampilkan UI Android Bahasa Indonesia",
      items: [
        {
          key: "now",
          label: "Sekarang & Busur Waktu",
          title: "Lihat sisa waktu shalat dalam sekali pandang",
          description:
            "Busur matahari yang tenang menunjukkan sisa jendela shalat aktif, lengkap dengan akses cepat ke masjid terdekat, kiblat, dan sesi Khusyuk.",
          highlight: "KEMENAG, JAKIM, Umm al-Qura & MWL",
        },
        {
          key: "takeover",
          label: "Jeda Adzan",
          title: "Layar jeda tenang dengan ayat yang selalu segar",
          description:
            "v1.5.0 memutar 15+ ayat Al-Qur'an (QuranEnc.com) dan 25+ hadis sahih (HadeethEnc.com) yang di-cache lokal dengan rotasi anti-ulang.",
          highlight: "Friksi tahan 5 detik untuk menunda",
        },
        {
          key: "focus-khushu",
          label: "Timer Khusyuk",
          title: "Jaga 5–30 menit kehadiranmu bersama Allah",
          description:
            "Masuk ke sesi Khusyuk redup yang menenangkan dengan timer lentera dan akses langsung ke kompas kiblat tanpa keluar layar.",
          highlight: "Tanpa gangguan · Kembali dengan tenang",
        },
        {
          key: "stats",
          label: "Lampu Shalatmu",
          title: "Istiqamah privat tanpa pamer skor",
          description:
            "Setiap shalat menyalakan lentera lembut—lebih terang saat awal waktu. Sepenuhnya privat di ponselmu untuk menjaga keikhlasan.",
          highlight: "Anti-Riyaa · Hanya kamu yang melihat",
        },
        {
          key: "qibla",
          label: "Kiblat & Masjid",
          title: "Kompas jujur & pencarian masjid OpenStreetMap",
          description:
            "Arah dan jarak ke Makkah disertai catatan jujur tentang kalibrasi kompas, berdampingan dengan pencarian masjid & musholla terdekat.",
          highlight: "OpenStreetMap Overpass · Tanpa pelacakan",
        },
        {
          key: "you",
          label: "Aplikasi & Mode Uzur",
          title: "Nuansa Ikhwan/Akhwat & Mode Uzur yang bermartabat",
          description:
            "Pilih persis aplikasi apa yang dijeda saat adzan, dan aktifkan Mode Uzur bagi akhwat tanpa merusak catatan konsistensi.",
          highlight: "Fokus Jumat · Dukungan penuh Arab RTL",
        },
      ],
    },
    trust: {
      eyebrow: "Aman untuk Android",
      heading: "Akses Penggunaan — bukan Layanan Aksesibilitas.",
      sub: "Banyak pemblokir aplikasi meminta izin Aksesibilitas yang bisa membaca layar dan memicu peringatan aplikasi perbankan. waqt. v1.5.0 memilih jalur yang lebih aman.",
      colCriterion: "Arsitektur",
      colTypical: "Pemblokir Aplikasi Umum",
      colWaqt: "waqt. v1.5.0",
      rows: [
        {
          criterion: "Izin Android",
          typical: "AccessibilityService (dapat membaca layar & ketikan)",
          waqt: "Akses Penggunaan (PACKAGE_USAGE_STATS — hanya nama paket)",
        },
        {
          criterion: "Tampilan Jeda",
          typical: "Overlay melayang permanen di atas aplikasi lain",
          waqt: "Layar jeda penuh milik sendiri khusus saat waktu shalat",
        },
        {
          criterion: "Siklus Latar Belakang",
          typical: "Berjalan terus-menerus menguras baterai",
          waqt: "Aktif saat adzan dan berhenti otomatis sesudahnya",
        },
        {
          criterion: "Data & Akun",
          typical: "Akun cloud, iklan, dan pelacakan analitik",
          waqt: "Tanpa akun, tanpa iklan, 100% tersimpan di ponsel",
        },
      ],
      bankingLabel: "Dirancang ramah terhadap aplikasi m-banking Indonesia & Malaysia",
      bankingApps: ["Mandiri Livin'", "BCA Mobile", "BRImo", "Maybank MAE"],
      sourceNote:
        "Ayat & hadis di-cache lokal dari QuranEnc.com & HadeethEnc.com. Koordinat hanya dikirim ke Aladhan & OpenStreetMap Overpass.",
      auditCta: "Periksa kode sumber di GitHub",
    },
    install: {
      eyebrow: "Rilis Android v1.5.0",
      heading: "Rilis transparan. Pemasangan 2 menit.",
      sub: "Verifikasi checksum SHA-256 APK sebelum memasang, lalu aktifkan Akses Penggunaan dan baterai Tanpa Batasan agar waktu shalat selalu tepat.",
      releaseLabel: "APK Langsung · code 7",
      playStatus: "Google Play: Pengujian Internal",
      copySha: "Salin SHA-256",
      copiedSha: "SHA-256 disalin",
      oemTitle: "Cegah penghemat baterai Android menunda adzan",
      oemSub: "Pilih merek ponselmu untuk jalur pengaturan baterai yang tepat:",
      oems: [
        {
          id: "samsung",
          brand: "Samsung",
          steps: [
            "Buka Pengaturan → Aplikasi → waqt. → Baterai.",
            "Pilih Tanpa batasan (Unrestricted).",
            "Di Perawatan Perangkat → Baterai → Batas penggunaan latar belakang, pastikan waqt. tidak masuk Aplikasi tidur.",
          ],
        },
        {
          id: "xiaomi",
          brand: "Xiaomi / HyperOS",
          steps: [
            "Buka Setelan → Aplikasi → Kelola aplikasi → waqt.",
            "Aktifkan Mulai otomatis (Autostart) dan ubah Penghemat baterai ke Tidak ada pembatasan.",
            "Buka Perizinan lainnya → izinkan Tampilkan jendela pop-up saat berjalan di latar belakang.",
          ],
        },
        {
          id: "oppo",
          brand: "OPPO / Realme",
          steps: [
            "Buka Pengaturan → Aplikasi → Manajemen aplikasi → waqt. → Penggunaan baterai.",
            "Aktifkan Izinkan aktivitas latar belakang dan Izinkan peluncuran otomatis.",
            "Kunci waqt. di Recent Apps bila versi ColorOS kamu membersihkan alarm latar belakang.",
          ],
        },
        {
          id: "vivo",
          brand: "Vivo / iQOO",
          steps: [
            "Buka Pengaturan → Aplikasi → waqt. → Baterai → Konsumsi daya latar belakang.",
            "Pilih Konsumsi daya latar belakang tinggi.",
            "Aktifkan Mulai otomatis di iManager → Manajemen aplikasi → Mulai otomatis.",
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Pertanyaan Umum",
      heading: "Jawaban jujur sebelum memasang.",
      sub: "Penjelasan teknis dan praktis tentang m-banking, privasi, baterai, serta sumber ayat dan hadis.",
      items: [
        {
          q: "Apakah waqt. aman untuk aplikasi m-banking?",
          a: "Ya. Di v1.5.0, waqt. sepenuhnya menghapus AccessibilityService dan overlay melayang permanen sehingga menghindari pemicu anti-fraud pada Mandiri Livin', BCA Mobile, BRImo, dan Maybank MAE. Catatan: sebagian aplikasi bank tetap memberi peringatan untuk APK sideload—versi Google Play saat rilis publik memberikan kompatibilitas paling bersih.",
        },
        {
          q: "Apakah catatan shalat saya dikirim ke server?",
          a: "Tidak. Tanpa akun, tanpa iklan, tanpa analitik. Lampu shalat, hari uzur, dan daftar aplikasimu tetap di ponsel. Hanya koordinat yang dikirim ke Aladhan (jadwal shalat) dan OpenStreetMap Overpass (masjid terdekat), serta cache ayat/hadis dari QuranEnc.com dan HadeethEnc.com.",
        },
        {
          q: "Kenapa jeda tidak muncul di Xiaomi, OPPO, atau Samsung saya?",
          a: "Penghemat baterai bawaan OEM sering mematikan alarm terjadwal. Atur Baterai waqt. ke Tanpa batasan (dan aktifkan Mulai otomatis di Xiaomi/OPPO/Vivo) mengikuti panduan merek di atas.",
        },
        {
          q: "Bagaimana waqt. menghitung jadwal shalat dan memilih ayat?",
          a: "Jadwal shalat mendukung otoritas resmi seperti KEMENAG (Indonesia), JAKIM (Malaysia), Umm al-Qura, dan MWL. Ayat dan hadis sahih diambil dari QuranEnc.com dan HadeethEnc.com, di-cache lokal, dan diputar tanpa pengulangan harian.",
        },
        {
          q: "Bisakah dipakai di iPhone atau browser?",
          a: "Kamu bisa mencoba jadwal shalat, kiblat, dan timer khusyuk di pratinjau web atau mencoba jeda 5 detik di halaman ini. Jeda otomatis atas Instagram/TikTok/YouTube memerlukan Android.",
        },
        {
          q: "Apakah waqt. benar-benar gratis?",
          a: "Ya — jadwal shalat, pengingat, kiblat, masjid & musholla terdekat, Mode Uzur, Lampu Shalat, dan Prayer Guard gratis sepenuhnya tanpa iklan.",
        },
      ],
    },
    closing: {
      eyebrow: "Lima waktu tenang setiap hari",
      heading: "Kembalikan fokusmu untuk yang paling utama.",
      sub: "Pasang waqt. v1.5.0 di Android atau bagikan secara pribadi ke orang terdekatmu.",
    },
    footer: {
      termsLink: "Ketentuan",
      webPreviewLink: "Pratinjau Web",
      apkLink: "Unduh APK",
      contactLink: "Kontak",
    },
  },

  ms: {
    nav: {
      howItWorks: "Cara kerja",
      insideApp: "Dalam aplikasi",
      trust: "Keselamatan",
      install: "Pasang",
      faq: "Soalan",
    },
    hero: {
      pill: "Percuma · Tiada Iklan · Privasi Utama · Anti-Riyaa",
      primaryCtaPlay: "Muat turun di Google Play",
      primaryCtaApk: "Muat turun APK Android",
      secondaryWebCta: "Buka Pratonton Web",
      releaseInline: "v1.5.0 · 56 MB · Android 8.0+ · Sumber Terbuka",
      interactiveHint: "Pratonton interaktif — cuba tukar waktu solat atau tahan Tunda 5 saat",
      holdPrompt: "Tahan 5 saat untuk tunda (5 min)",
      holdProgress: "Terus tahan",
      releasedEarly: "Tarik nafas sejenak — solat hanya mengambil masa 5 minit.",
      snoozedTitle: "Ditunda selama 5 minit",
      snoozedSub: "waqt. akan kembali dengan tenang selepas masa tunda tamat.",
      resetDemo: "Set semula pratonton",
      khushuTitle: "Mod Khusyuk aktif",
      khushuSub: "Aplikasi gangguan kekal dijeda dengan tenang semasa anda bersolat.",
      ivePrayed: "Saya sudah solat",
      prayedToast: "Alhamdulillah — direkod secara peribadi pada peranti ini.",
      endsIn: "tamat dalam",
    },
    flow: {
      eyebrow: "Cara jeda berfungsi",
      heading: "Sempadan tenang antara tatalan dan panggilan solat.",
      sub: "Tiada penggera bising, tiada papan markah awam, tiada rasa bersalah. Hanya keputusan tenang apabila waktu azan tiba.",
      steps: [
        {
          num: "01",
          tag: "Sedang Menatal",
          title: "Azan masuk ketika anda membuka aplikasi hiburan",
          body: "Apabila waktu solat bermula dan anda membuka Instagram, TikTok, YouTube atau X, waqt. menyemak nama pakej dalam memori secara setempat.",
        },
        {
          num: "02",
          tag: "Jeda Tenang",
          title: "Satu keputusan jelas — atau 5 saat jeda sedar",
          body: "waqt. membuka skrin penuh miliknya sendiri dengan ayat Al-Quran. Ketik Mula Solat untuk Khusyuk, atau tahan Tunda selama 5 saat.",
        },
        {
          num: "03",
          tag: "Ikhlas Terpelihara",
          title: "Nyalakan pelita anda, lalu kembali dengan tenang",
          body: "Sebaik selesai solat atau waktu tamat, Prayer Guard berhenti sendiri. Rekod kekal pada telefon anda—tiada papan markah, tiada awan.",
        },
      ],
    },
    showcase: {
      eyebrow: "Di dalam waqt. v1.5.0",
      heading: "Dibina dengan nuansa Islam, dipamer sepenuhnya.",
      sub: "Tangkapan skrin Android sebenar—bertukar bahasa secara automatik antara EN, ID, MS dan AR.",
      liveLocaleNote: "Memaparkan UI Android Bahasa Melayu",
      items: [
        {
          key: "now",
          label: "Kini & Lengkung Waktu",
          title: "Lihat baki waktu solat dalam sekali pandang",
          description:
            "Lengkung matahari yang tenang memaparkan baki waktu solat aktif bersama akses pantas ke masjid berhampiran, kiblat dan sesi Khusyuk.",
          highlight: "JAKIM, KEMENAG, Umm al-Qura & MWL",
        },
        {
          key: "takeover",
          label: "Jeda Azan",
          title: "Skrin jeda tenang dengan ayat segar setiap hari",
          description:
            "v1.5.0 memusingkan 15+ ayat Al-Quran (QuranEnc.com) dan 25+ hadis sahih (HadeethEnc.com) yang disimpan dalam cache peranti tanpa ulangan.",
          highlight: "Friksi tahan 5 saat untuk menunda",
        },
        {
          key: "focus-khushu",
          label: "Pemasa Khusyuk",
          title: "Lindungi 5–30 minit ketenangan ibadah anda",
          description:
            "Masuk ke sesi Khusyuk malap yang tenang dengan pemasa pelita dan suis terus ke kompas kiblat tanpa meninggalkan ruang solat.",
          highlight: "Tiada gangguan · Kembali dengan tenang",
        },
        {
          key: "stats",
          label: "Pelita Solat Anda",
          title: "Istiqamah peribadi tanpa menunjuk-nunjuk",
          description:
            "Setiap solat menyalakan pelita lembut—lebih terang apabila di awal waktu. Sepenuhnya peribadi pada telefon anda.",
          highlight: "Anti-Riyaa · Hanya anda yang melihat",
        },
        {
          key: "qibla",
          label: "Kiblat & Masjid",
          title: "Kompas jujur & pencarian surau OpenStreetMap",
          description:
            "Arah dan jarak ke Makkah bersama panduan jujur drift kompas, digandingkan dengan pencarian masjid & surau berhampiran.",
          highlight: "OpenStreetMap Overpass · Tiada penjejakan",
        },
        {
          key: "you",
          label: "Aplikasi & Mod Uzur",
          title: "Nuansa Muslimin/Muslimat & Mod Uzur",
          description:
            "Pilih tepat aplikasi mana yang dijeda ketika azan, serta aktifkan Mod Uzur yang terjaga maruahnya tanpa memutuskan rekod.",
          highlight: "Fokus Jumaat · Sokongan penuh Arab RTL",
        },
      ],
    },
    trust: {
      eyebrow: "Selamat untuk Android",
      heading: "Akses Penggunaan — bukan Perkhidmatan Kebolehcapaian.",
      sub: "Kebanyakan penyekat aplikasi meminta izin Kebolehcapaian yang boleh membaca skrin dan mencetuskan amaran aplikasi perbankan. waqt. v1.5.0 memilih laluan lebih selamat.",
      colCriterion: "Seni Bina",
      colTypical: "Penyekat Aplikasi Biasa",
      colWaqt: "waqt. v1.5.0",
      rows: [
        {
          criterion: "Izin Android",
          typical: "AccessibilityService (boleh membaca skrin & kekunci)",
          waqt: "Akses Penggunaan (PACKAGE_USAGE_STATS — nama pakej sahaja)",
        },
        {
          criterion: "Paparan Jeda",
          typical: "Tindanan terapung kekal di atas aplikasi lain",
          waqt: "Skrin jeda penuh sendiri khusus pada waktu solat",
        },
        {
          criterion: "Kitaran Latar Belakang",
          typical: "Sentiasa aktif menghabiskan bateri",
          waqt: "Bermula saat azan dan berhenti automatik selepas itu",
        },
        {
          criterion: "Data & Akaun",
          typical: "Profil awan, iklan dan analitik",
          waqt: "Tiada akaun, tiada iklan, 100% pada peranti",
        },
      ],
      bankingLabel: "Direka serasi dengan aplikasi perbankan serantau",
      bankingApps: ["Maybank MAE", "Mandiri Livin'", "BCA Mobile", "BRImo"],
      sourceNote:
        "Ayat & hadis disimpan dalam cache daripada QuranEnc.com & HadeethEnc.com. Koordinat hanya dihantar ke Aladhan & OpenStreetMap Overpass.",
      auditCta: "Semak kod sumber di GitHub",
    },
    install: {
      eyebrow: "Keluaran Android v1.5.0",
      heading: "Keluaran telus. Tetapan 2 minit.",
      sub: "Sahkan checksum SHA-256 APK sebelum memasang, kemudian benarkan Akses Penggunaan dan bateri Tanpa Sekatan supaya waktu solat sentiasa tepat.",
      releaseLabel: "APK Terus · code 7",
      playStatus: "Google Play: Ujian Dalaman",
      copySha: "Salin SHA-256",
      copiedSha: "SHA-256 disalin",
      oemTitle: "Elakkan penjimatan bateri Android melengahkan azan",
      oemSub: "Pilih jenama telefon anda untuk laluan tetapan bateri yang tepat:",
      oems: [
        {
          id: "samsung",
          brand: "Samsung",
          steps: [
            "Buka Tetapan → Aplikasi → waqt. → Bateri.",
            "Pilih Tanpa sekatan (Unrestricted).",
            "Dalam Penjagaan Peranti → Bateri → Had penggunaan latar belakang, pastikan waqt. tiada dalam Aplikasi tidur.",
          ],
        },
        {
          id: "xiaomi",
          brand: "Xiaomi / HyperOS",
          steps: [
            "Buka Tetapan → Aplikasi → Urus aplikasi → waqt.",
            "Aktifkan Mula automatik dan tetapkan Penjimat bateri kepada Tiada sekatan.",
            "Buka Kebenaran lain → benarkan Papar tetingkap timbul di latar belakang.",
          ],
        },
        {
          id: "oppo",
          brand: "OPPO / Realme",
          steps: [
            "Buka Tetapan → Aplikasi → Pengurusan aplikasi → waqt. → Penggunaan bateri.",
            "Aktifkan Benarkan aktiviti latar belakang dan Benarkan lancar automatik.",
            "Kunci waqt. pada Aplikasi Terkini jika ColorOS menamatkan penggera latar belakang.",
          ],
        },
        {
          id: "vivo",
          brand: "Vivo / iQOO",
          steps: [
            "Buka Tetapan → Aplikasi → waqt. → Bateri → Penggunaan kuasa latar belakang.",
            "Pilih Penggunaan kuasa latar belakang tinggi.",
            "Aktifkan Mula automatik dalam iManager → Pengurusan aplikasi → Mula automatik.",
          ],
        },
      ],
    },
    faq: {
      eyebrow: "Soalan Lazim",
      heading: "Jawapan jelas sebelum memasang.",
      sub: "Butiran jujur tentang aplikasi perbankan, privasi, bateri serta sumber ayat dan hadis.",
      items: [
        {
          q: "Adakah waqt. selamat untuk aplikasi perbankan?",
          a: "Ya. Dalam v1.5.0, waqt. membuang sepenuhnya AccessibilityService dan tindanan terapung kekal untuk mengelakkan amaran anti-penipuan pada Maybank MAE, Mandiri Livin', BCA Mobile dan BRImo.",
        },
        {
          q: "Adakah rekod solat saya disimpan di pelayan?",
          a: "Tidak. Tiada akaun, tiada iklan, tiada analitik. Semua rekod kekal pada telefon anda. Hanya koordinat dihantar ke Aladhan dan OpenStreetMap Overpass, serta cache ayat/hadis daripada QuranEnc.com dan HadeethEnc.com.",
        },
        {
          q: "Mengapa jeda tidak muncul pada Xiaomi, OPPO atau Samsung saya?",
          a: "Penjimat bateri OEM boleh menamatkan penggera berjadual. Tetapkan bateri waqt. kepada Tanpa sekatan dan aktifkan Mula automatik mengikut panduan jenama di atas.",
        },
        {
          q: "Bagaimana waqt. mengira waktu solat dan memilih ayat?",
          a: "Menyokong pihak berkuasa seperti JAKIM (Malaysia), KEMENAG (Indonesia), Umm al-Qura dan MWL. Ayat dan hadis sahih diambil daripada QuranEnc.com dan HadeethEnc.com dengan pusingan tanpa ulangan.",
        },
        {
          q: "Bolehkah digunakan pada iPhone atau pelayar web?",
          a: "Anda boleh mencuba waktu solat, kiblat dan pemasa khusyuk dalam pratonton web atau mencuba jeda 5 saat di sini. Jeda aplikasi automatik memerlukan Android.",
        },
        {
          q: "Adakah waqt. benar-benar percuma?",
          a: "Ya — waktu solat, peringatan, kiblat, masjid & surau berhampiran, Mod Uzur, Pelita Solat dan Prayer Guard percuma tanpa iklan.",
        },
      ],
    },
    closing: {
      eyebrow: "Lima detik tenang setiap hari",
      heading: "Kembalikan fokus anda untuk yang paling utama.",
      sub: "Pasang waqt. v1.5.0 pada Android atau kongsikan secara peribadi dengan insan tersayang.",
    },
    footer: {
      termsLink: "Terma",
      webPreviewLink: "Pratonton Web",
      apkLink: "Muat turun APK",
      contactLink: "Hubungi",
    },
  },

  ar: {
    nav: {
      howItWorks: "كيف يعمل",
      insideApp: "داخل التطبيق",
      trust: "الأمان",
      install: "التثبيت",
      faq: "الأسئلة",
    },
    hero: {
      pill: "مجاني · بلا إعلانات · خصوصية تامة · ضد الرياء",
      primaryCtaPlay: "حمّله من Google Play",
      primaryCtaApk: "نزّل تطبيق أندرويد (APK)",
      secondaryWebCta: "افتح معاينة الويب الكاملة",
      releaseInline: "v1.5.0 · 56 MB · Android 8.0+ · مفتوح المصدر",
      interactiveHint: "معاينة تفاعلية — جرّب تبديل الصلاة أو الضغط المطوّل للتأجيل 5 ثوانٍ",
      holdPrompt: "اضغط مطوّلاً 5 ثوانٍ للتأجيل (5 د)",
      holdProgress: "استمر بالضغط",
      releasedEarly: "خذ نفساً هادئاً — الصلاة لا تستغرق سوى 5 دقائق.",
      snoozedTitle: "تم التأجيل لمدة 5 دقائق",
      snoozedSub: "سيعود waqt. بهدوء فور انتهاء مدة التأجيل.",
      resetDemo: "إعادة المعاينة",
      khushuTitle: "جلسة الخشوع نشطة",
      khushuSub: "تبقى التطبيقات المشتتة متوقفة بهدوء أثناء صلاتك.",
      ivePrayed: "أدّيت الصلاة",
      prayedToast: "الحمد لله — سُجّلت بخصوصية تامة على جهازك.",
      endsIn: "تنتهي خلال",
    },
    flow: {
      eyebrow: "كيف تعمل الوقفة",
      heading: "حدٌّ هادئ بين التصفح والوقوف بين يدي الله.",
      sub: "بلا منبّهات مزعجة وبلا قوائم متصدرين وبلا تأنيب. مجرد قرار هادئ عند دخول وقت الأذان.",
      steps: [
        {
          num: "01",
          tag: "أثناء التصفح",
          title: "يدخل وقت الأذان وأنت داخل تطبيق مشتت",
          body: "عند فتح إنستغرام أو تيك توك أو يوتيوب أو إكس في وقت الصلاة، يتحقق waqt. محلياً من اسم حزمة التطبيق المفتوح فقط.",
        },
        {
          num: "02",
          tag: "وقفة هادئة",
          title: "قرار واضح — أو 5 ثوانٍ من التريث الواعي",
          body: "يفتح waqt. شاشته الهادئة بآية قرآنية كريمة. اضغط «ابدأ الصلاة» للخشوع، أو اضغط مطوّلاً 5 ثوانٍ للتأجيل.",
        },
        {
          num: "03",
          tag: "إخلاص محفوظ",
          title: "أضئ مصباحك ثم عد بهدوء",
          body: "فور انتهاء الصلاة أو النافذة يتوقف حارس الصلاة تلقائياً. سجلك يبقى على هاتفك وحده دون أي مزامنة سحابية.",
        },
      ],
    },
    showcase: {
      eyebrow: "داخل waqt. v1.5.0",
      heading: "مصمم بروح إسلامية متقنة، ومعروض بوضوح.",
      sub: "لقطات شاشة حقيقية من أندرويد — تتبدل لغتها تلقائياً عند اختيار العربية أو الإنجليزية أو الإندونيسية أو الملايوية.",
      liveLocaleNote: "عرض واجهة أندرويد بالعربية (RTL)",
      items: [
        {
          key: "now",
          label: "الآن وقوس الوقت",
          title: "اعرف الوقت المتبقي للصلاة بنظرة واحدة",
          description:
            "قوس شمسي هادئ يوضح الوقت المتبقي في نافذة الصلاة الحالية، مع وصول فوري للمساجد القريبة والقبلة وجلسة الخشوع.",
          highlight: "أم القرى، رابطة العالم الإسلامي، KEMENAG وJAKIM",
        },
        {
          key: "takeover",
          label: "وقفة الأذان",
          title: "شاشة وقفة هادئة بآيات متجددة يومياً",
          description:
            "الإصدار v1.5.0 يدوّر أكثر من 15 آية (QuranEnc.com) و25 حديثاً صحيحاً (HadeethEnc.com) مخزّنة محلياً دون تكرار يومي.",
          highlight: "تأجيل بالضغط المطوّل 5 ثوانٍ",
        },
        {
          key: "focus-khushu",
          label: "مؤقت الخشوع",
          title: "احفظ حضور قلبك لمدة 5 إلى 30 دقيقة",
          description:
            "جلسة خشوع خافتة وهادئة بمؤقت مصباح متنفّس مع إمكانية التحويل الفوري لبوصلة القبلة دون مغادرة الشاشة.",
          highlight: "بلا تشتيت · عودة هادئة",
        },
        {
          key: "stats",
          label: "مصابيحك",
          title: "مداومة خاصة دون رياء أو منافسة",
          description:
            "كل صلاة تضيء مصباحاً لطيفاً — يزداد إشراقاً عند أدائها في أول الوقت. محفوظة على جهازك وحدك.",
          highlight: "ضد الرياء · لا يراها غيرك",
        },
        {
          key: "qibla",
          label: "القبلة والمساجد",
          title: "بوصلة صادقة ومساجد قريبة عبر OpenStreetMap",
          description:
            "اتجاه القبلة والمسافة إلى مكة مع تنبيه شفاف حول دقة بوصلة الهاتف، إلى جانب البحث عن المساجد القريبة.",
          highlight: "OpenStreetMap Overpass · بلا تتبع",
        },
        {
          key: "you",
          label: "التطبيقات ووضع العذر",
          title: "مراعاة دقيقة للأخ والأخت مع وضع العذر",
          description:
            "اختر التطبيقات التي تتوقف وقت الأذان، وفعّل وضع العذر الشرعي للأخوات بهدوء وخصوصية دون كسر أي سلسلة.",
          highlight: "تركيز الجمعة · دعم عربي كامل RTL",
        },
      ],
    },
    trust: {
      eyebrow: "بنية آمنة على أندرويد",
      heading: "إذن الوصول للاستخدام — دون خدمة إمكانية الوصول.",
      sub: "معظم تطبيقات الحجب تطلب صلاحية إمكانية الوصول التي تقرأ الشاشة وتثير تحذيرات تطبيقات البنوك. يعتمد waqt. v1.5.0 مساراً أكثر أماناً.",
      colCriterion: "البنية التقنية",
      colTypical: "تطبيقات الحجب التقليدية",
      colWaqt: "waqt. v1.5.0",
      rows: [
        {
          criterion: "صلاحية أندرويد",
          typical: "AccessibilityService (تقرأ الشاشة وضغطات المفاتيح)",
          waqt: "إذن Usage Access (اسم حزمة التطبيق فقط في الذاكرة)",
        },
        {
          criterion: "واجهة الوقفة",
          typical: "نوافذ عائمة دائمة فوق التطبيقات الأخرى",
          waqt: "شاشة وقفة كاملة خاصة بالتطبيق وقت الأذان فقط",
        },
        {
          criterion: "العمل في الخلفية",
          typical: "مراقبة دائمة تستهلك البطارية طوال اليوم",
          waqt: "تبدأ عند الأذان وتتوقف تلقائياً فور الانتهاء",
        },
        {
          criterion: "البيانات والحسابات",
          typical: "حسابات سحابية وإعلانات وتحليلات سلوك",
          waqt: "بلا حسابات وبلا إعلانات — 100% على جهازك",
        },
      ],
      bankingLabel: "مصمم للتوافق مع تطبيقات البنوك دون تحذيرات",
      bankingApps: ["Mandiri Livin'", "BCA Mobile", "BRImo", "Maybank MAE"],
      sourceNote:
        "تُخزّن الآيات والأحاديث محلياً من QuranEnc.com وHadeethEnc.com. تُرسل الإحداثيات فقط إلى Aladhan وOpenStreetMap Overpass.",
      auditCta: "راجع الشيفرة المصدرية على GitHub",
    },
    install: {
      eyebrow: "إصدار أندرويد v1.5.0",
      heading: "إصدار شفاف. إعداد خلال دقيقتين.",
      sub: "تحقق من بصمة SHA-256 قبل التثبيت، ثم فعّل إذن الوصول للاستخدام والبطارية بلا قيود لتعمل نوافذ الصلاة في وقتها الدقيق.",
      releaseLabel: "ملف APK مباشر · code 7",
      playStatus: "Google Play: اختبار داخلي",
      copySha: "نسخ SHA-256",
      copiedSha: "تم نسخ SHA-256",
      oemTitle: "امنع موفّر البطارية من تأخير الأذان",
      oemSub: "اختر نوع هاتفك لمعرفة مسار إعداد البطارية الدقيق:",
      oems: [
        {
          id: "samsung",
          brand: "Samsung",
          steps: [
            "افتح الإعدادات ← التطبيقات ← waqt. ← البطارية.",
            "اختر «غير مقيد» (Unrestricted).",
            "تأكد من عدم وجود waqt. ضمن التطبيقات في وضع السكون.",
          ],
        },
        {
          id: "xiaomi",
          brand: "Xiaomi / HyperOS",
          steps: [
            "افتح الإعدادات ← التطبيقات ← إدارة التطبيقات ← waqt.",
            "فعّل التشغيل التلقائي (Autostart) واضبط موفر البطارية على «بلا قيود».",
            "اسمح بعرض النوافذ المنبثقة أثناء العمل في الخلفية من الأذونات الأخرى.",
          ],
        },
        {
          id: "oppo",
          brand: "OPPO / Realme",
          steps: [
            "افتح الإعدادات ← التطبيقات ← إدارة التطبيقات ← waqt. ← استخدام البطارية.",
            "فعّل «السماح بالنشاط في الخلفية» و«التشغيل التلقائي».",
            "قم بتثبيت waqt. في شاشة التطبيقات الأخيرة عند الحاجة.",
          ],
        },
        {
          id: "vivo",
          brand: "Vivo / iQOO",
          steps: [
            "افتح الإعدادات ← التطبيقات ← waqt. ← البطارية ← استهلاك الطاقة في الخلفية.",
            "اختر «استهلاك طاقة مرتفع في الخلفية».",
            "فعّل التشغيل التلقائي من iManager.",
          ],
        },
      ],
    },
    faq: {
      eyebrow: "الأسئلة الشائعة",
      heading: "إجابات واضحة قبل التثبيت.",
      sub: "تفاصيل تقنية وعملية حول تطبيقات البنوك والخصوصية والبطارية ومصادر النصوص الشرعية.",
      items: [
        {
          q: "هل يتعارض waqt. مع تطبيقات البنوك؟",
          a: "لا. في الإصدار v1.5.0 أُزيلت خدمة AccessibilityService والنوافذ العائمة الدائمة بالكامل، ما يتجنب تحذيرات الحماية في تطبيقات البنوك.",
        },
        {
          q: "هل تُرسل سجلات صلاتي إلى أي خادم؟",
          a: "لا. بلا حسابات وبلا إعلانات وبلا تتبع. تبقى بياناتك على هاتفك فقط، وتُرسل الإحداثيات إلى Aladhan وOpenStreetMap Overpass مع تخزين مؤقت للآيات والأحاديث من QuranEnc.com وHadeethEnc.com.",
        },
        {
          q: "لماذا لم تظهر الوقفة على هاتفي شاومي أو أوبو أو سامسونج؟",
          a: "أنظمة توفير البطارية القوية قد تؤخر التنبيهات المجدولة. اضبط بطارية waqt. على «غير مقيد» وفعّل التشغيل التلقائي وفق دليل نوع هاتفك أعلاه.",
        },
        {
          q: "كيف يحسب waqt. أوقات الصلاة ويختار الآيات؟",
          a: "يدعم جهات الحساب المعتمدة مثل أم القرى ورابطة العالم الإسلامي وKEMENAG وJAKIM، ويجلب الآيات والأحاديث الصحيحة من QuranEnc.com وHadeethEnc.com مع تدوير يمنع التكرار اليومي.",
        },
        {
          q: "هل يعمل على آيفون أو المتصفح؟",
          a: "يمكنك معاينة أوقات الصلاة والقبلة ومؤقت الخشوع على الويب وتجربة وقفة 5 ثوانٍ هنا، لكن الإيقاف التلقائي للتطبيقات يتطلب أندرويد.",
        },
        {
          q: "هل التطبيق مجاني بالكامل؟",
          a: "نعم — أوقات الصلاة، التذكير، القبلة، المساجد القريبة، وضع العذر، مصابيح الصلاة، وحارس الصلاة مجانية بالكامل وبلا إعلانات.",
        },
      ],
    },
    closing: {
      eyebrow: "خمس وقفات هادئة كل يوم",
      heading: "استعد تركيزك لما هو أهم.",
      sub: "ثبّت waqt. v1.5.0 على أندرويد أو شاركه بهدوء مع من تحب.",
    },
    footer: {
      termsLink: "الشروط",
      webPreviewLink: "معاينة الويب",
      apkLink: "تنزيل APK",
      contactLink: "تواصل",
    },
  },
};
