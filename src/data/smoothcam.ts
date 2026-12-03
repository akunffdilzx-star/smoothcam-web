export type CameraModeId =
  | "timelapse"
  | "slomo"
  | "cinematic"
  | "video"
  | "photo"
  | "portrait"
  | "pro"
  | "filter";

export interface CameraModeItem {
  id: CameraModeId;
  name: string;
  shortLabel: string;
  tagline: string;
  description: string;
  highlights: string[];
  badge: string;
  telemetry: {
    label: string;
    value: string;
  }[];
  accentGradient: string;
}

export const CAMERA_MODES: CameraModeItem[] = [
  {
    id: "timelapse",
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
    accentGradient: "from-amber-400/25 via-orange-500/10 to-transparent",
  },
  {
    id: "slomo",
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
    accentGradient: "from-sky-400/25 via-indigo-500/10 to-transparent",
  },
  {
    id: "cinematic",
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
    accentGradient: "from-[#FFD60A]/25 via-amber-500/10 to-transparent",
  },
  {
    id: "video",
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
    accentGradient: "from-emerald-400/20 via-teal-500/10 to-transparent",
  },
  {
    id: "photo",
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
    accentGradient: "from-yellow-300/20 via-amber-400/10 to-transparent",
  },
  {
    id: "portrait",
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
    accentGradient: "from-rose-400/20 via-pink-500/10 to-transparent",
  },
  {
    id: "pro",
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
    accentGradient: "from-violet-400/20 via-purple-500/10 to-transparent",
  },
  {
    id: "filter",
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
    accentGradient: "from-amber-300/25 via-rose-400/10 to-transparent",
  },
];

export const SUMMARY_CARDS = [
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
];

export const HARDWARE_AUDIT_ITEMS = [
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
];

export const LIQUID_GLASS_UX_POINTS = [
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
];

export const DIAGNOSTIC_TOOLS = [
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
];

export const OFFICIAL_CREDITS = [
  {
    role: "Created by",
    names: ["EllioWz", "AmiaXf"],
    highlight: true,
  },
  {
    role: "Special Thanks",
    names: ["fatzz_ellxiaomi", "dyraa76_"],
    highlight: false,
  },
  {
    role: "Our Supporters",
    names: ["tinzmifans", "raaphhg99u"],
    highlight: false,
  },
];
