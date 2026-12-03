import type { CameraModeId } from "@/data/smoothcam";

export type Locale = "id" | "en";

export interface LocalizedModeCopy {
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  badge: string;
  telemetry: { label: string; value: string }[];
  simLabel: string;
  simSub: string;
}

export interface TranslationDictionary {
  marquee: string[];
  nav: {
    summary: string;
    modes: string;
    auditUx: string;
    horizon: string;
    credits: string;
    releaseStatus: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    verticalTag: string;
    tagline: string;
    syncing: string;
    countdownTitle: string;
    releasedBadge: string;
    previewBadge: string;
    resetPreview: string;
    releasedHeadline: string;
    releasedDesc: string;
    downloadCta: string;
    trustLine: string;
    placeholderHintPrefix: string;
    placeholderHintMiddle: string;
    placeholderHintIn: string;
    placeholderHintSuffix: string;
    countdownUnits: {
      days: string;
      hours: string;
      minutes: string;
      seconds: string;
    };
    countdownFoot: string;
    peekModes: string;
    featurePills: string[];
    telegramGroupCta: string;
    telegramChannelCta: string;
    zoomHints: string[];
    shutterAria: string;
    lensTitlePrefix: string;
  };
  summary: {
    badge: string;
    title: string;
    subtitle: string;
    cards: { label: string; value: string; sub: string }[];
  };
  modes: {
    badge: string;
    titleLead: string;
    titleAccent: string;
    subtitle: string;
    tabListAria: string;
    simPrefix: string;
    ratioPrefix: string;
    chooseTimelapse: string;
    apertureLabel: string;
    apertureMin: string;
    apertureMax: string;
    testRatio: string;
    testFilter: string;
    autoAuditNotePrefix: string;
    autoAuditNoteSuffix: string;
    filterNames: string[];
    items: Record<CameraModeId, LocalizedModeCopy>;
  };
  features: {
    auditBadge: string;
    auditTitle: string;
    auditDesc: string;
    lightDeviceTitle: string;
    lightDeviceDescPrefix: string;
    lightDeviceStrong: string;
    lightDeviceDescSuffix: string;
    flagshipTitle: string;
    flagshipDescPrefix: string;
    flagshipStrong: string;
    flagshipDescSuffix: string;
    auditItems: { title: string; desc: string }[];
    stabBadge: string;
    stabTitle: string;
    stabDesc: string;
    stabItems: { title: string; desc: string }[];
    horizonDemoTitle: string;
    tiltLabel: string;
    horizonLine: string;
    horizonModes: { id: "off" | "45" | "360"; label: string }[];
    rotatePhoneLabel: string;
    resetTilt: string;
    uxBadge: string;
    uxTitle: string;
    uxDesc: string;
    uxPoints: { title: string; desc: string }[];
    diagBadge: string;
    diagTitle: string;
    diagDesc: string;
    diagTools: { title: string; desc: string }[];
  };
  footer: {
    badge: string;
    title: string;
    subtitle: string;
    communityLabel: string;
    joinGroup: string;
    joinChannel: string;
    creditRoles: string[];
    backToTop: string;
    releaseWord: string;
    estWord: string;
  };
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  id: {
    marquee: [
      "SMOOTHCAM v5.0 // LIQUID GLASS",
      "RILIS 04 DESEMBER 2026 • 15:00 WIB",
      "HORIZON LOCK 360°",
      "CINEMATIC BOKEH f/1.4–f/16",
      "ANDROID 8.0 – 17 • ±68 MB",
      "8 MODE KAMERA PRO",
      "FIRST-LAUNCH HARDWARE AUDIT",
    ],
    nav: {
      summary: "RINGKASAN",
      modes: "8 MODE",
      auditUx: "AUDIT & UX",
      horizon: "HORIZON 360°",
      credits: "KREDIT",
      releaseStatus: "STATUS RILIS",
      openMenu: "Buka menu",
      closeMenu: "Tutup menu",
    },
    hero: {
      verticalTag: "ACID // CHROME EDITION",
      tagline:
        "Sentuhan kaca cair yang halus, stabilisasi video super tenang, blur sinematik real-time, dan kontrol manual ala kamera profesional.",
      syncing: "MENYINKRONKAN WAKTU WIB...",
      countdownTitle: "Hitung Mundur Rilis Resmi",
      releasedBadge: "Sudah Dirilis!",
      previewBadge: "Mode Uji Coba (?unlock=1)",
      resetPreview: "Reset",
      releasedHeadline: "SmoothCam v5.0 siap diunduh sekarang",
      releasedDesc:
        "Pasang langsung di HP Android Anda (Android 8.0 Oreo hingga Android 17 terbaru • Ukuran ±68 MB).",
      downloadCta: "Download SmoothCam v5.0 (APK)",
      trustLine: "Gratis • Bebas Iklan • ±68 MB",
      placeholderHintPrefix: "Link saat ini masih menggunakan placeholder",
      placeholderHintMiddle: "Nanti cukup ganti konstanta",
      placeholderHintIn: "di",
      placeholderHintSuffix: "dengan link APK resmi Anda.",
      countdownUnits: {
        days: "Hari",
        hours: "Jam",
        minutes: "Menit",
        seconds: "Detik",
      },
      countdownFoot: "Tombol download APK terbuka otomatis saat rilis tiba.",
      peekModes: "Intip 8 Mode",
      featurePills: [
        "Antarmuka Liquid Glass",
        "Cinematic Bokeh Real-Time",
        "Horizon Lock 360°",
      ],
      telegramGroupCta: "Gabung Grup Telegram",
      telegramChannelCta: "Channel Update",
      zoomHints: ["Ultrawide", "Utama", "Tele Halus"],
      shutterAria: "Simulasi tombol rana",
      lensTitlePrefix: "Lensa aktif:",
    },
    summary: {
      badge: "Ringkasan Aplikasi",
      title: "Kamera Lengkap dalam Balutan Kaca Cair",
      subtitle:
        "Dirancang agar nyaman dipakai siapa saja—dari pengguna harian yang ingin foto & video langsung estetik hingga kreator yang butuh kendali manual penuh.",
      cards: [
        {
          label: "Nama Aplikasi",
          value: "SmoothCam v5.0",
          sub: "Edisi Liquid Glass",
        },
        {
          label: "Dukungan Sistem",
          value: "Android 8.0 – 17",
          sub: "Oreo hingga versi terbaru",
        },
        {
          label: "Estimasi Ukuran",
          value: "±68 MB",
          sub: "Ringan & siap dipasang",
        },
        {
          label: "Fokus Utama",
          value: "Stabil & Sinematik",
          sub: "8 Mode + Kontrol Manual",
        },
      ],
    },
    modes: {
      badge: "8 Mode Kamera Lengkap",
      titleLead: "Satu Aplikasi untuk",
      titleAccent: "Semua Gaya Momen",
      subtitle:
        "Klik setiap mode di bawah untuk melihat detail fitur dan simulasi pengaturannya di antarmuka SmoothCam v5.0.",
      tabListAria: "Pilihan Mode Kamera SmoothCam",
      simPrefix: "Simulasi",
      ratioPrefix: "RASIO",
      chooseTimelapse: "Pilih kecepatan Time-Lapse:",
      apertureLabel: "Bukaan Lensa (Kekuatan Bokeh):",
      apertureMin: "f/1.4 (Blur Maksimal)",
      apertureMax: "f/16.0 (Fokus Luas)",
      testRatio: "Uji pilihan rasio foto:",
      testFilter: "Coba nuansa filter warna:",
      autoAuditNotePrefix: "Semua pengaturan pada mode",
      autoAuditNoteSuffix:
        "otomatis menyesuaikan kemampuan kamera HP Anda berkat pemeriksaan perangkat saat pertama kali dibuka.",
      filterNames: ["Autentik", "Hangat Senja", "Kaca Dingin", "Klasik Film"],
      items: {
        timelapse: {
          name: "Time-Lapse",
          shortLabel: "Time-Lapse",
          tagline: "Padatkan perjalanan waktu jadi video mulus",
          description:
            "Rekam pergerakan awan, senja, hingga keramaian kota dengan pilihan kecepatan lengkap dari 2x, 5x, 10x, 15x, 30x, sampai 60x tanpa patah-patah.",
          highlights: [
            "6 pilihan kecepatan: 2x, 5x, 10x, 15x, 30x, dan 60x",
            "Transisi cahaya otomatis agar eksposur tetap halus",
            "Dukungan tripod & stabilisasi ringan saat dipegang tangan",
          ],
          badge: "2x – 60x Speed",
          telemetry: [
            { label: "Kecepatan", value: "2x – 60x" },
            { label: "Output", value: "Hingga 4K" },
            { label: "Interval", value: "Adaptif" },
          ],
          simLabel: "Interval Aktif",
          simSub: "Pratinjau efek antarmuka Liquid Glass",
        },
        slomo: {
          name: "Slo-Mo (Gerak Lambat)",
          shortLabel: "Slo-Mo",
          tagline: "Tangkap detik cepat dalam gerakan super lembut",
          description:
            "Abadikan cipratan air, aksi olahraga, atau momen ekspresif dengan frame rate tinggi 120 fps hingga 240 fps pada perangkat yang mendukung.",
          highlights: [
            "Perekaman kecepatan tinggi 120 fps & 240 fps",
            "Pemutaran gerak lambat yang tetap jernih & halus",
            "Otomatis menyesuaikan kemampuan sensor perangkat",
          ],
          badge: "120 / 240 FPS",
          telemetry: [
            { label: "Frame Rate", value: "120 / 240 fps" },
            { label: "Gerakan", value: "4x – 8x Lambat" },
            { label: "Fokus", value: "Kontinu" },
          ],
          simLabel: "240 FPS • Gerak Lambat",
          simSub: "Pratinjau efek antarmuka Liquid Glass",
        },
        cinematic: {
          name: "Cinematic",
          shortLabel: "Cinematic",
          tagline: "Video bergaya film dengan bokeh real-time",
          description:
            "Hadirkan efek latar belakang blur (bokeh) langsung saat merekam, atur bukaan lensa dari f/1.4 hingga f/16.0, pindahkan fokus cukup dengan tap layar (rack focus), dan aktifkan pelacakan wajah otomatis.",
          highlights: [
            "Bukaan lensa virtual fleksibel: f/1.4 sampai f/16.0",
            "Rack focus instan cukup dengan mengetuk subjek di layar",
            "Pelacakan wajah otomatis + pilihan mesin AI atau mode Lite",
          ],
          badge: "f/1.4 – f/16.0 Bokeh",
          telemetry: [
            { label: "Bukaan", value: "f/1.4 – f/16" },
            { label: "Fokus", value: "Rack & Face Track" },
            { label: "Mesin", value: "AI / Lite" },
          ],
          simLabel: "Rack Focus",
          simSub: "Tap layar untuk pindah fokus secara mulus",
        },
        video: {
          name: "Video",
          shortLabel: "Video",
          tagline: "Rekam tajam 720p hingga 4K dengan zoom mulus",
          description:
            "Rekam video harian hingga produksi konten di resolusi 720p sampai 4K (24 / 25 / 30 / 60 fps sesuai kemampuan HP), lengkap dengan stabilisasi penuh dan perpindahan lensa ultrawide 0.6x yang mulus saat merekam.",
          highlights: [
            "Resolusi 720p, 1080p, hingga 4K (24/25/30/60 fps)",
            "Dukungan lensa ultrawide 0.6x dan zoom halus saat merekam",
            "Pilihan stabilisasi lengkap: Hardware EIS/OIS, Soft EIS, & Horizon Lock",
          ],
          badge: "4K • 60 FPS • 0.6x",
          telemetry: [
            { label: "Resolusi", value: "720p – 4K" },
            { label: "Lensa", value: "0.6x Ultrawide+" },
            { label: "Stabilisasi", value: "OIS / Soft EIS" },
          ],
          simLabel: "4K 60fps • 0.6x – Zoom Halus",
          simSub: "Pratinjau efek antarmuka Liquid Glass",
        },
        photo: {
          name: "Photo",
          shortLabel: "Photo",
          tagline: "Foto harian jernih dengan HDR 3-shot & Live Motion",
          description:
            "Mode foto utama dengan pilihan rasio 4:3, 16:9, 1:1, dan Full. Dilengkapi Live Motion Photo (foto bergerak singkat), HDR 3-shot otomatis untuk cahaya kontras, kontrol flash, serta Liquid Glass Watermark.",
          highlights: [
            "Pilihan rasio lengkap: 4:3, 16:9, 1:1, dan Full Screen",
            "Live Motion Photo + HDR 3-shot otomatis di kondisi kontras",
            "Bingkai watermark efek kaca cair (Liquid Glass Watermark)",
          ],
          badge: "HDR 3-Shot & Motion",
          telemetry: [
            { label: "Rasio", value: "4:3 • 16:9 • 1:1 • Full" },
            { label: "HDR", value: "3-Shot Auto" },
            { label: "Ekstra", value: "Live Motion" },
          ],
          simLabel: "HDR 3-SHOT",
          simSub: "Liquid Glass Watermark",
        },
        portrait: {
          name: "Portrait",
          shortLabel: "Portrait",
          tagline: "Potret subjek menonjol dengan blur lembut bertingkat",
          description:
            "Ciptakan foto potret berdimensi dengan pemisahan latar belakang yang rapi dan gradasi blur alami. Mendukung pemrosesan kedalaman AI penuh maupun mode ringan untuk perangkat hemat daya.",
          highlights: [
            "Efek latar belakang blur bertingkat yang terlihat natural",
            "Pemisahan tepi subjek (rambut & bahu) yang halus",
            "Tersedia pilihan pemrosesan AI penuh atau mode ringan",
          ],
          badge: "AI Depth / Lite",
          telemetry: [
            { label: "Blur", value: "Bertingkat" },
            { label: "Pemrosesan", value: "AI / Ringan" },
            { label: "Deteksi", value: "Subjek & Wajah" },
          ],
          simLabel: "Subjek Tajam • Bokeh Lembut",
          simSub: "Pratinjau efek antarmuka Liquid Glass",
        },
        pro: {
          name: "Pro",
          shortLabel: "Pro",
          tagline: "Kendali penuh layaknya kamera profesional",
          description:
            "Atur langsung ISO, Kecepatan Rana (Shutter Speed), Exposure (EV), White Balance (WB), dan Fokus Manual (MF) secara presisi. Bisa digunakan langsung untuk Foto maupun Video.",
          highlights: [
            "Kontrol manual ISO, Shutter Speed, EV, White Balance, & MF",
            "Tersedia untuk pengambilan Foto sekaligus perekaman Video",
            "Dilengkapi panduan histogram cahaya langsung & focus peaking",
          ],
          badge: "Foto & Video Manual",
          telemetry: [
            { label: "ISO & Rana", value: "Manual Penuh" },
            { label: "Fokus", value: "MF Presisi" },
            { label: "Dukungan", value: "Foto & Video" },
          ],
          simLabel: "ISO 400 • 1/250s • EV +0.3",
          simSub: "Manual Foto & Video siap pakai",
        },
        filter: {
          name: "Filter",
          shortLabel: "Filter",
          tagline: "Warna autentik tanpa terlihat berlebihan",
          description:
            "Pilih beragam preset filter terkurasi langsung di jendela bidik untuk menghasilkan nuansa foto yang estetik, hangat, sinematik, hingga klasik secara instan.",
          highlights: [
            "Pratinjau filter warna langsung sebelum menekan tombol jepret",
            "Karakter warna natural yang menjaga detail kulit & langit",
            "Cocok untuk foto harian maupun nuansa film klasik",
          ],
          badge: "Autentik & Instan",
          telemetry: [
            { label: "Pratinjau", value: "Real-Time" },
            { label: "Karakter", value: "Natural Film" },
            { label: "Intensitas", value: "Seimbang" },
          ],
          simLabel: "Preset",
          simSub: "Pratinjau efek antarmuka Liquid Glass",
        },
      },
    },
    features: {
      auditBadge: "Pemeriksaan Spesifikasi Otomatis",
      auditTitle: "Menyesuaikan Kemampuan HP Sejak Pertama Dibuka",
      auditDesc:
        "Saat pertama kali dibuka setelah di-install, SmoothCam v5.0 memeriksa kekuatan prosesor, grafis, RAM, sensor gerak, kemampuan perekam video, serta daftar lensa secara menyeluruh sebelum masuk ke kamera.",
      lightDeviceTitle: "Perangkat Ringan",
      lightDeviceDescPrefix: "Otomatis memakai",
      lightDeviceStrong: "Mode Lite",
      lightDeviceDescSuffix:
        "dan efek kaca hemat daya agar kamera tetap gesit tanpa patah-patah.",
      flagshipTitle: "Perangkat Kelas Atas",
      flagshipDescPrefix: "Otomatis mengaktifkan",
      flagshipStrong: "fitur AI penuh",
      flagshipDescSuffix:
        "bokeh real-time presisi tinggi, dan kualitas visual maksimal.",
      auditItems: [
        {
          title: "Prosesor & Grafis",
          desc: "Mengukur tenaga chip HP untuk menentukan kualitas efek kaca cair dan render real-time.",
        },
        {
          title: "Kapasitas RAM & Memori",
          desc: "Menyesuaikan pemakaian memori agar aplikasi tetap gesit tanpa lag saat berpindah mode.",
        },
        {
          title: "Sensor Gerak & Giroskop",
          desc: "Memeriksa akurasi sensor gerak untuk mendukung Soft EIS dan Horizon Lock 360°.",
        },
        {
          title: "Encoder Video & Daftar Lensa",
          desc: "Mendeteksi lensa ultrawide 0.6x, tele, serta batas resolusi 4K/60fps & slo-mo perangkat.",
        },
      ],
      stabBadge: "Stabilisasi Video & Horizon Lock 360°",
      stabTitle: "Video Tetap Lurus Rata Meski HP Diputar",
      stabDesc:
        "Pilih tingkat stabilisasi sesuai kebutuhan rekaman Anda—mulai dari stabilisasi bawaan kamera, stabilisasi giroskop real-time, hingga penguncian garis horizon penuh 360°.",
      stabItems: [
        {
          title: "Hardware EIS / OIS",
          desc: "Mengoptimalkan sistem stabilisasi optik & elektronik bawaan kamera HP Anda.",
        },
        {
          title: "Soft EIS Berbasis Giroskop Real-Time",
          desc: "Peredam guncangan perangkat lunak yang membaca sensor gerak secara langsung saat merekam.",
        },
        {
          title: "Horizon Lock (±45° & 360° Penuh)",
          desc: "Mengunci garis cakrawala tetap lurus dan seimbang bahkan saat ponsel dimiringkan atau diputar penuh.",
        },
      ],
      horizonDemoTitle: "Demo Interaktif Horizon Lock",
      tiltLabel: "Kemiringan:",
      horizonLine: "GARIS HORIZON",
      horizonModes: [
        { id: "off", label: "Off" },
        { id: "45", label: "Lock ±45°" },
        { id: "360", label: "Lock 360°" },
      ],
      rotatePhoneLabel: "Putar HP (-180° s/d +180°)",
      resetTilt: "Luruskan (0°)",
      uxBadge: "Antarmuka Liquid Glass",
      uxTitle: "Pengalaman Sentuh yang Mulus & Personal",
      uxDesc:
        "Setiap tombol, penggeser, hingga animasi perpindahan dibuat terasa mengalir layaknya kaca cair.",
      uxPoints: [
        {
          title: "Carousel Mode Pembiasan Kaca",
          desc: "Geser dan tarik pilihan mode kamera dengan efek pembiasan kaca cair yang responsif di ujung jari.",
        },
        {
          title: "Transisi Blur Halus",
          desc: "Perpindahan antar mode maupun pergantian kamera depan/belakang terasa mulus dengan efek blur lembut.",
        },
        {
          title: "Aksen & Kejernihan Kustom",
          desc: "Sesuaikan warna aksen dan tingkat kejernihan lapisan kaca sesuai selera dan kenyamanan mata.",
        },
        {
          title: "Roda Zoom Melingkar Presisi",
          desc: "Kontrol zoom melingkar yang presisi lengkap dengan pengaturan kurva animasi zoom yang halus.",
        },
      ],
      diagBadge: "Alat Bantu & Diagnostik",
      diagTitle: "Panduan Presisi & Laporan Sensor Lengkap",
      diagDesc:
        "Pastikan setiap frame simetris, pencahayaan seimbang, dan ketahui kemampuan penuh lensa ponsel Anda.",
      diagTools: [
        {
          title: "Grid Panduan Komposisi",
          desc: "Bantu jaga komposisi foto & video tetap simetris di setiap sudut.",
        },
        {
          title: "Waterpass Kemiringan (Leveler)",
          desc: "Penunjuk garis lurus real-time agar hasil jepretan tidak miring.",
        },
        {
          title: "Histogram Cahaya Langsung",
          desc: "Pantau keseimbangan terang dan gelap secara langsung sebelum merekam.",
        },
        {
          title: "Laporan Kemampuan Kamera",
          desc: "Lihat dan simpan laporan detail kemampuan lensa serta sensor HP Anda.",
        },
      ],
    },
    footer: {
      badge: "Tentang & Kredit Resmi",
      title: "Di Balik Layar SmoothCam v5.0",
      subtitle:
        "Terima kasih kepada tim pengembang, penguji perangkat, dan seluruh pendukung yang mewujudkan rilis SmoothCam v5.0 (Liquid Glass).",
      communityLabel: "Komunitas & Update Resmi Telegram",
      joinGroup: "Gabung Grup Telegram (t.me/smoothcam1)",
      joinChannel: "Channel Update (t.me/smoothcam)",
      creditRoles: ["Created by", "Special Thanks", "Our Supporters"],
      backToTop: "Kembali ke Atas",
      releaseWord: "Rilis",
      estWord: "Estimasi",
    },
  },
  en: {
    marquee: [
      "SMOOTHCAM v5.0 // LIQUID GLASS",
      "RELEASING DEC 04, 2026 • 15:00 WIB (UTC+7)",
      "360° HORIZON LOCK",
      "REAL-TIME CINEMATIC BOKEH f/1.4–f/16",
      "ANDROID 8.0 – 17 • ~68 MB",
      "8 PRO CAMERA MODES",
      "FIRST-LAUNCH HARDWARE AUDIT",
    ],
    nav: {
      summary: "OVERVIEW",
      modes: "8 MODES",
      auditUx: "AUDIT & UX",
      horizon: "HORIZON 360°",
      credits: "CREDITS",
      releaseStatus: "RELEASE",
      openMenu: "Open menu",
      closeMenu: "Close menu",
    },
    hero: {
      verticalTag: "ACID // CHROME EDITION",
      tagline:
        "Silky Liquid Glass UI, ultra-steady video recording, real-time cinematic blur, and full manual controls built for everyday creators and pros.",
      syncing: "SYNCING WIB RELEASE CLOCK...",
      countdownTitle: "Official Launch Countdown",
      releasedBadge: "Released Now!",
      previewBadge: "Preview Mode (?unlock=1)",
      resetPreview: "Reset",
      releasedHeadline: "SmoothCam v5.0 is ready to download",
      releasedDesc:
        "Install directly on your Android device (Android 8.0 Oreo through latest Android 17 • ~68 MB).",
      downloadCta: "Download SmoothCam v5.0 (APK)",
      trustLine: "Free • No Ads • ~68 MB",
      placeholderHintPrefix: "Download link currently uses placeholder",
      placeholderHintMiddle: "Replace the",
      placeholderHintIn: "constant in",
      placeholderHintSuffix: "with your official APK link before launch.",
      countdownUnits: {
        days: "Days",
        hours: "Hours",
        minutes: "Mins",
        seconds: "Secs",
      },
      countdownFoot: "APK download button unlocks automatically at release time.",
      peekModes: "Explore 8 Modes",
      featurePills: [
        "Liquid Glass Interface",
        "Real-Time Cinematic Bokeh",
        "360° Horizon Lock",
      ],
      telegramGroupCta: "Join Telegram Group",
      telegramChannelCta: "Update Channel",
      zoomHints: ["Ultrawide", "Main", "Smooth Tele"],
      shutterAria: "Simulate shutter button",
      lensTitlePrefix: "Active lens:",
    },
    summary: {
      badge: "App Overview",
      title: "Pro-Grade Camera Wrapped in Liquid Glass",
      subtitle:
        "Crafted for effortless everyday shots and serious creators alike—combining fluid glass aesthetics with deep hardware tuning.",
      cards: [
        {
          label: "App Name",
          value: "SmoothCam v5.0",
          sub: "Liquid Glass Edition",
        },
        {
          label: "OS Support",
          value: "Android 8.0 – 17",
          sub: "Oreo to latest Android",
        },
        {
          label: "Est. APK Size",
          value: "~68 MB",
          sub: "Lightweight & fast install",
        },
        {
          label: "Core Focus",
          value: "Steady & Cinematic",
          sub: "8 Modes + Full Manual",
        },
      ],
    },
    modes: {
      badge: "8 Complete Camera Modes",
      titleLead: "One Camera App for",
      titleAccent: "Every Visual Story",
      subtitle:
        "Click any mode below to inspect its capabilities and try the live SmoothCam v5.0 interface simulation.",
      tabListAria: "SmoothCam Camera Mode Tabs",
      simPrefix: "Simulation",
      ratioPrefix: "RATIO",
      chooseTimelapse: "Choose Time-Lapse speed:",
      apertureLabel: "Virtual Aperture (Bokeh Strength):",
      apertureMin: "f/1.4 (Max Blur)",
      apertureMax: "f/16.0 (Deep Focus)",
      testRatio: "Test photo aspect ratios:",
      testFilter: "Preview color filters:",
      autoAuditNotePrefix: "Every setting in",
      autoAuditNoteSuffix:
        "automatically adapts to your phone's exact capabilities via the first-launch hardware audit.",
      filterNames: ["Authentic", "Warm Sunset", "Cool Glass", "Classic Film"],
      items: {
        timelapse: {
          name: "Time-Lapse",
          shortLabel: "Time-Lapse",
          tagline: "Compress hours of motion into silky clips",
          description:
            "Capture drifting clouds, sunsets, and city traffic smoothly with selectable speeds from 2x, 5x, 10x, 15x, 30x, all the way up to 60x.",
          highlights: [
            "6 speed presets: 2x, 5x, 10x, 15x, 30x, and 60x",
            "Smooth auto-exposure transitions as lighting shifts",
            "Works great on tripods or handheld with light stabilization",
          ],
          badge: "2x – 60x Speed",
          telemetry: [
            { label: "Speed", value: "2x – 60x" },
            { label: "Output", value: "Up to 4K" },
            { label: "Interval", value: "Adaptive" },
          ],
          simLabel: "Interval Active",
          simSub: "Liquid Glass live interface preview",
        },
        slomo: {
          name: "Slo-Mo (Slow Motion)",
          shortLabel: "Slo-Mo",
          tagline: "Freeze fast action in buttery-smooth motion",
          description:
            "Record splashes, sports, and expressive moments at high frame rates of 120 fps to 240 fps on supported Android devices.",
          highlights: [
            "High-frame-rate capture at 120 fps & 240 fps",
            "Crisp, fluid slow-motion playback",
            "Automatically matches your sensor's high-speed capabilities",
          ],
          badge: "120 / 240 FPS",
          telemetry: [
            { label: "Frame Rate", value: "120 / 240 fps" },
            { label: "Slowdown", value: "4x – 8x Slower" },
            { label: "Focus", value: "Continuous" },
          ],
          simLabel: "240 FPS • Slow Motion",
          simSub: "Liquid Glass live interface preview",
        },
        cinematic: {
          name: "Cinematic",
          shortLabel: "Cinematic",
          tagline: "Film-look video with real-time bokeh",
          description:
            "Shoot cinema-style footage with real-time background blur, adjustable aperture from f/1.4 to f/16.0, tap-to-shift rack focus, auto face tracking, and selectable AI or Lite engine.",
          highlights: [
            "Adjustable virtual aperture from f/1.4 to f/16.0",
            "Instant tap-to-focus rack transitions on screen",
            "Automatic face tracking + AI or Lite processing engine",
          ],
          badge: "f/1.4 – f/16.0 Bokeh",
          telemetry: [
            { label: "Aperture", value: "f/1.4 – f/16" },
            { label: "Focus", value: "Rack & Face Track" },
            { label: "Engine", value: "AI / Lite" },
          ],
          simLabel: "Rack Focus",
          simSub: "Tap screen to shift focus smoothly",
        },
        video: {
          name: "Video",
          shortLabel: "Video",
          tagline: "Sharp 720p to 4K capture with seamless zoom",
          description:
            "Record everything from casual clips to 4K productions (24 / 25 / 30 / 60 fps depending on hardware), complete with full stabilization, 0.6x ultrawide switching, and smooth live zoom.",
          highlights: [
            "720p, 1080p, up to 4K resolution (24/25/30/60 fps)",
            "Ultrawide 0.6x lens support & smooth in-recording zoom",
            "Full stabilization suite: Hardware EIS/OIS, Soft EIS & Horizon Lock",
          ],
          badge: "4K • 60 FPS • 0.6x",
          telemetry: [
            { label: "Resolution", value: "720p – 4K" },
            { label: "Lenses", value: "0.6x Ultrawide+" },
            { label: "Stabilizer", value: "OIS / Soft EIS" },
          ],
          simLabel: "4K 60fps • 0.6x – Smooth Zoom",
          simSub: "Liquid Glass live interface preview",
        },
        photo: {
          name: "Photo",
          shortLabel: "Photo",
          tagline: "Crisp daily shots with 3-shot HDR & Live Motion",
          description:
            "Everyday photography with 4:3, 16:9, 1:1, and Full aspect ratios, Live Motion Photo, automatic 3-shot HDR for tricky lighting, flash control, and Liquid Glass Watermark.",
          highlights: [
            "Aspect ratios: 4:3, 16:9, 1:1, and Full Screen",
            "Live Motion Photo + automatic 3-shot HDR in high contrast",
            "Signature translucent Liquid Glass Watermark frame",
          ],
          badge: "3-Shot HDR & Motion",
          telemetry: [
            { label: "Ratios", value: "4:3 • 16:9 • 1:1 • Full" },
            { label: "HDR", value: "3-Shot Auto" },
            { label: "Extra", value: "Live Motion" },
          ],
          simLabel: "3-SHOT HDR",
          simSub: "Liquid Glass Watermark",
        },
        portrait: {
          name: "Portrait",
          shortLabel: "Portrait",
          tagline: "Standout subjects with layered soft blur",
          description:
            "Create dimensional portraits with natural graduated background blur using either full AI depth processing or a lightweight mode tailored to your phone.",
          highlights: [
            "Natural multi-layered background depth blur",
            "Clean subject edge separation around hair & shoulders",
            "Supports full AI depth processing or lightweight mode",
          ],
          badge: "AI Depth / Lite",
          telemetry: [
            { label: "Blur", value: "Multi-Layer" },
            { label: "Engine", value: "AI / Lite" },
            { label: "Detection", value: "Subject & Face" },
          ],
          simLabel: "Sharp Subject • Soft Bokeh",
          simSub: "Liquid Glass live interface preview",
        },
        pro: {
          name: "Pro",
          shortLabel: "Pro",
          tagline: "Full manual control like a dedicated camera",
          description:
            "Dial in ISO, Shutter Speed, Exposure (EV), White Balance (WB), and Manual Focus (MF) with precision—available for both Photo and Video.",
          highlights: [
            "Full manual ISO, Shutter Speed, EV, White Balance & MF",
            "Works seamlessly in both Photo and Video capture",
            "Includes live luminance histogram & focus guidance",
          ],
          badge: "Photo & Video Manual",
          telemetry: [
            { label: "ISO & Shutter", value: "Full Manual" },
            { label: "Focus", value: "Precision MF" },
            { label: "Works For", value: "Photo & Video" },
          ],
          simLabel: "ISO 400 • 1/250s • EV +0.3",
          simSub: "Manual Photo & Video ready",
        },
        filter: {
          name: "Filter",
          shortLabel: "Filter",
          tagline: "Authentic tones that never look over-processed",
          description:
            "Browse curated color presets live inside the viewfinder to give your shots warm, moody, cinematic, or classic film character on the spot.",
          highlights: [
            "Real-time filter preview before pressing the shutter",
            "Natural color grading that preserves skin tones & skies",
            "Ideal for daily photography and film-inspired looks",
          ],
          badge: "Authentic & Instant",
          telemetry: [
            { label: "Preview", value: "Real-Time" },
            { label: "Tone", value: "Natural Film" },
            { label: "Balance", value: "Curated" },
          ],
          simLabel: "Preset",
          simSub: "Liquid Glass live interface preview",
        },
      },
    },
    features: {
      auditBadge: "First-Launch Hardware Audit",
      auditTitle: "Adapts Automatically to Your Phone's Power",
      auditDesc:
        "On your very first launch after installation, SmoothCam v5.0 runs a complete check of your processor, GPU, RAM, motion sensors, video encoders, and camera lenses before opening the viewfinder.",
      lightDeviceTitle: "Entry & Mid-Range Phones",
      lightDeviceDescPrefix: "Automatically enables",
      lightDeviceStrong: "Lite Mode",
      lightDeviceDescSuffix:
        "and battery-friendly glass effects so the camera stays snappy without stutter.",
      flagshipTitle: "Flagship Devices",
      flagshipDescPrefix: "Automatically unlocks",
      flagshipStrong: "Full AI Features",
      flagshipDescSuffix:
        "high-precision real-time bokeh, and maximum visual fidelity.",
      auditItems: [
        {
          title: "Processor & Graphics",
          desc: "Benchmarks chip performance to tune glass shaders and real-time preview smoothness.",
        },
        {
          title: "RAM & Memory Budget",
          desc: "Balances memory usage so switching modes stays instant and lag-free.",
        },
        {
          title: "Motion & Gyro Sensors",
          desc: "Verifies gyroscope responsiveness for Soft EIS and 360° Horizon Lock.",
        },
        {
          title: "Video Encoders & Lenses",
          desc: "Maps 0.6x ultrawide, tele lenses, and supported 4K/60fps & slo-mo limits.",
        },
      ],
      stabBadge: "Video Stabilization & 360° Horizon Lock",
      stabTitle: "Keep the Horizon Dead-Level Even If You Spin",
      stabDesc:
        "Pick the exact stabilization level you need—from built-in lens stabilization and real-time gyro Soft EIS to responsive 360° Horizon Lock.",
      stabItems: [
        {
          title: "Hardware EIS / OIS",
          desc: "Leverages your device's built-in optical and electronic camera stabilization.",
        },
        {
          title: "Real-Time Gyro Soft EIS",
          desc: "Software shake reduction driven directly by live gyroscope motion telemetry.",
        },
        {
          title: "Horizon Lock (±45° & Full 360°)",
          desc: "Keeps your horizon perfectly flat and level even when tilting or rotating your phone 360°.",
        },
      ],
      horizonDemoTitle: "Interactive Horizon Lock Demo",
      tiltLabel: "Phone Tilt:",
      horizonLine: "HORIZON LINE",
      horizonModes: [
        { id: "off", label: "Off" },
        { id: "45", label: "Lock ±45°" },
        { id: "360", label: "Lock 360°" },
      ],
      rotatePhoneLabel: "Rotate Phone (-180° to +180°)",
      resetTilt: "Level (0°)",
      uxBadge: "Liquid Glass Experience",
      uxTitle: "Fluid Touch Controls & Custom Glass Feel",
      uxDesc:
        "Every dial, slider, and camera switch flows smoothly with tactile refractive glass polish.",
      uxPoints: [
        {
          title: "Refractive Mode Carousel",
          desc: "Swipe and pull across camera modes with a responsive liquid-glass refraction bar.",
        },
        {
          title: "Smooth Blur Transitions",
          desc: "Switching modes or flipping front/back cameras glides behind a soft optical blur.",
        },
        {
          title: "Custom Accents & Clarity",
          desc: "Personalize glass accent colors and translucency levels to match your style.",
        },
        {
          title: "Precision Circular Zoom Wheel",
          desc: "Dial zoom smoothly using a circular wheel with customizable zoom animation curves.",
        },
      ],
      diagBadge: "Assistive Tools & Diagnostics",
      diagTitle: "Precision Framing & Full Sensor Reports",
      diagDesc:
        "Keep every shot balanced, check exposure in real time, and export detailed camera hardware diagnostics.",
      diagTools: [
        {
          title: "Composition Grid Guides",
          desc: "Keep photos and videos aligned cleanly across every frame.",
        },
        {
          title: "Tilt Leveler (Waterpass)",
          desc: "Live horizon indicator so handheld shots never end up crooked.",
        },
        {
          title: "Live Luminance Histogram",
          desc: "Monitor highlights and shadows in real time before pressing record.",
        },
        {
          title: "Camera Capability Report",
          desc: "View and save a complete diagnostic report of your camera sensors and lenses.",
        },
      ],
    },
    footer: {
      badge: "About & Official Credits",
      title: "Behind SmoothCam v5.0",
      subtitle:
        "Huge thanks to the creators, device testers, and community supporters who made SmoothCam v5.0 (Liquid Glass) possible.",
      communityLabel: "Official Telegram Community & Updates",
      joinGroup: "Join Telegram Group (t.me/smoothcam1)",
      joinChannel: "Update Channel (t.me/smoothcam)",
      creditRoles: ["Created by", "Special Thanks", "Our Supporters"],
      backToTop: "Back to Top",
      releaseWord: "Release",
      estWord: "Est.",
    },
  },
};
