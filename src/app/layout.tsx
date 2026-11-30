import type { Metadata, Viewport } from "next";
import { JetBrains_Mono, Plus_Jakarta_Sans, Syne } from "next/font/google";
import "./globals.css";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
  weight: ["700", "800"],
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "SMOOTHCAM v5.0 // LIQUID CHROME & ACID EDITION",
  description:
    "Aplikasi kamera Android SmoothCam v5.0 (Liquid Glass) dalam balutan desain Acid Graphic & Liquid Chrome. Stabilisasi Horizon Lock 360°, mode sinematik real-time, dan kontrol Pro penuh.",
  keywords: [
    "SmoothCam",
    "SmoothCam v5.0",
    "Liquid Glass",
    "Acid Graphic",
    "Kamera Android",
    "Horizon Lock",
  ],
  openGraph: {
    title: "SMOOTHCAM v5.0 // LIQUID GLASS & ACID EDITION",
    description:
      "Kamera Android dengan efek kaca cair halus, perekaman video super stabil, blur sinematik real-time, dan kontrol Pro lengkap.",
    type: "website",
    locale: "id_ID",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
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
      className={`${syne.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
    >
      <body className="min-h-screen bg-[#000000] font-sans text-white antialiased selection:bg-[#CCFF00] selection:text-black">
        {children}
      </body>
    </html>
  );
}
