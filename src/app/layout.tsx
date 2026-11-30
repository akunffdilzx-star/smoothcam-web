import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import {
  Instrument_Serif,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
  Space_Grotesk,
} from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-display-fallback",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-body-fallback",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-serif-editorial",
  subsets: ["latin"],
  weight: ["400"],
  style: ["italic"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SMOOTHCAM v5.0 — Liquid Glass Camera for Android",
  description:
    "Aplikasi kamera Android SmoothCam v5.0 (Liquid Glass). Desain editorial kontras tinggi dengan stabilisasi Horizon Lock 360°, mode sinematik real-time, dan kontrol Pro penuh.",
  keywords: [
    "SmoothCam",
    "SmoothCam v5.0",
    "Liquid Glass",
    "Kamera Android",
    "Horizon Lock 360",
    "Cinematic Camera Android",
  ],
  openGraph: {
    title: "SMOOTHCAM v5.0 — Liquid Glass",
    description:
      "Kamera Android dengan antarmuka kaca cair halus, perekaman super stabil, bokeh sinematik real-time, dan kontrol manual lengkap.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f2" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0d" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${spaceGrotesk.variable} ${plusJakarta.variable} ${instrumentSerif.variable} ${jetbrainsMono.variable} scroll-smooth`}
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" />
        <link
          rel="stylesheet"
          href="https://api.fontshare.com/v2/css?f[]=clash-display@600,700&f[]=satoshi@300,400,500,700&display=swap"
        />
      </head>
      <body className="min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)] antialiased transition-colors duration-300 selection:bg-[var(--fg)] selection:text-[var(--bg)]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
