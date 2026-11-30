/**
 * ============================================================================
 * KONFIGURASI RILIS, LINK DOWNLOAD, & KOMUNITAS SMOOTHCAM v5.0 (LIQUID GLASS)
 * ============================================================================
 * Ubah file ini saja saat aplikasi sudah resmi dirilis atau ketika link APK /
 * Telegram berubah. Tidak perlu mengedit file komponen lainnya.
 */

/**
 * Link download utama file APK SmoothCam v5.0.
 * Saat ini menggunakan dummy link untuk uji coba.
 *
 * Cara mengganti saat rilis nanti:
 * 1. Ganti nilai `DOWNLOAD_URL` di bawah ini dengan link langsung file APK Anda,
 *    contohnya:
 *    - GitHub Releases: "https://github.com/slayedkaito/smoothcam-web/releases/download/v5.0/SmoothCam-v5.0.apk"
 *    - Google Drive / Mirror: "https://drive.google.com/uc?export=download&id=..."
 *    - File lokal di folder `public/`: "/downloads/SmoothCam-v5.0.apk"
 * 2. Simpan file ini, lalu commit & push ke GitHub (Vercel akan otomatis
 *    rebuild & deploy dalam ~1 menit).
 */
export const DOWNLOAD_URL =
  "https://github.com/slayedkaito/smoothcam-web/releases/download/v5.0-demo/SmoothCam-v5.0-dummy.apk";

/**
 * Link Komunitas & Channel Update Telegram Resmi SmoothCam.
 */
export const TELEGRAM_GROUP_URL = "https://t.me/smoothcam1";
export const TELEGRAM_CHANNEL_URL = "https://t.me/smoothcam";

/**
 * Tanggal dan jam rilis resmi (menggunakan zona waktu WIB / UTC+7 / Asia/Jakarta).
 * Format ISO-8601 wajib menyertakan "+07:00" agar akurat di seluruh dunia.
 * Target: 7 Desember 2026 pukul 09:00 WIB.
 */
export const RELEASE_TIMESTAMP = "2026-12-07T09:00:00+07:00";

/**
 * Label teks tanggal rilis per bahasa.
 */
export const RELEASE_DISPLAY_DATE = {
  id: "7 Desember 2026 • 09:00 WIB",
  en: "Dec 7, 2026 • 09:00 WIB (UTC+7)",
} as const;

/**
 * Parameter URL untuk mode uji coba (preview state "Sudah Dirilis!" sebelum
 * tanggal rilis tiba). Akses website dengan `?unlock=1` di akhir URL.
 */
export const UNLOCK_QUERY_PARAM = "unlock";

/**
 * Ringkasan informasi aplikasi SmoothCam v5.0.
 */
export const APP_INFO = {
  name: "SmoothCam v5.0",
  edition: "Liquid Glass",
  fullName: "SmoothCam v5.0 (Liquid Glass)",
  version: "5.0",
  platform: {
    id: "Android 8.0 (Oreo) – Android 16 terbaru",
    en: "Android 8.0 (Oreo) – Latest Android 16",
  },
  apkSize: "±68 MB",
} as const;
