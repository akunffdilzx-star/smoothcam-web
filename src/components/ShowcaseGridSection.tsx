"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

const ZOOM_OPTIONS = [
  { label: "0.6x", scale: 0.86 },
  { label: "1x", scale: 1 },
  { label: "2x", scale: 1.22 },
];

export default function ShowcaseGridSection() {
  const { locale } = useLanguage();
  const [zoomIdx, setZoomIdx] = useState(1);

  return (
    <section className="cv-auto mx-auto w-full max-w-7xl px-4 py-12 sm:px-8 sm:py-20">
      <Reveal className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            {locale === "id" ? "Etalase Antarmuka" : "Visual Architecture"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[var(--fg)] sm:text-5xl">
            {locale === "id" ? "Liquid Glass Showcase" : "Liquid Glass Showcase"}
          </h2>
        </div>
        <p className="max-w-sm text-sm font-light text-[var(--fg-secondary)]">
          {locale === "id"
            ? "Sentuh atau arahkan kursor pada setiap bingkai untuk melihat detail efek kaca, bokeh sinematik, dan Horizon Lock."
            : "Hover or tap each editorial frame to explore optical glass fluidity, real-time bokeh, and Horizon Lock."}
        </p>
      </Reveal>

      {/* 12-Column Asymmetrical Showcase Grid per Superdesign Reference */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
        {/* 1. 8-column wide rectangle (rounded-sm) — Interactive Viewfinder */}
        <Reveal className="md:col-span-8">
          <div className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[#141416] p-6 text-white sm:h-[420px] sm:p-8">
            {/* Optical gradient artwork that shifts grayscale -> color & 1.05x on hover */}
            <div
              className="editorial-media pointer-events-none absolute inset-0"
              style={{ transform: `scale(${ZOOM_OPTIONS[zoomIdx].scale})` }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_74%_28%,rgba(255,214,10,0.34),transparent_42%),radial-gradient(circle_at_24%_70%,rgba(56,189,248,0.28),transparent_46%),linear-gradient(155deg,#1f2024_0%,#0c0c0e_100%)]" />
              <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 opacity-20">
                <div className="border-b border-r border-white/25" />
                <div className="border-b border-r border-white/25" />
                <div className="border-b border-white/25" />
                <div className="border-b border-r border-white/25" />
                <div className="border-b border-r border-white/25" />
                <div className="border-b border-white/25" />
                <div className="border-r border-white/25" />
                <div className="border-r border-white/25" />
                <div />
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-white/75">
                01 / LIQUID GLASS VIEWFINDER
              </span>
              <span className="rounded-full border border-white/25 px-3 py-1 font-mono text-[10px] text-white/85">
                4K • 60 FPS
              </span>
            </div>

            <div className="relative z-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  {locale === "id"
                    ? "Roda Zoom Presisi & Ultrawide 0.6x"
                    : "Precision Zoom & 0.6x Ultrawide"}
                </h3>
                <p className="mt-1 text-xs text-white/70 sm:text-sm">
                  {locale === "id"
                    ? "Perpindahan lensa mulus selama merekam dengan kurva zoom kustom."
                    : "Seamless lens switching during recording with custom zoom curves."}
                </p>
              </div>
              <div className="flex items-center gap-1.5 rounded-full border border-white/25 bg-black/50 p-1">
                {ZOOM_OPTIONS.map((z, idx) => (
                  <button
                    key={z.label}
                    type="button"
                    onClick={() => setZoomIdx(idx)}
                    className={`rounded-full px-3 py-1 font-mono text-xs font-medium transition-colors ${
                      zoomIdx === idx
                        ? "bg-white text-black"
                        : "text-white/75 hover:text-white"
                    }`}
                  >
                    {z.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* 2. 4-column vertical pill-shaped card (border-radius: 9999px) */}
        <Reveal delayMs={90} className="md:col-span-4">
          <div className="group relative flex h-[380px] flex-col items-center justify-center overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[#19191c] p-8 text-center text-white sm:h-[420px]">
            <div className="editorial-media pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,214,10,0.32),transparent_50%),radial-gradient(circle_at_50%_75%,rgba(255,255,255,0.14),transparent_55%),linear-gradient(180deg,#232327_0%,#0d0d0f_100%)]" />
            <div className="relative z-10 flex flex-col items-center">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                02 / CINEMATIC
              </span>
              <div className="mt-3 font-display text-4xl font-bold tracking-tight sm:text-5xl">
                f/1.4
              </div>
              <p className="mt-2 max-w-[200px] text-xs leading-relaxed text-white/75">
                {locale === "id"
                  ? "Bokeh real-time hingga f/16.0 dengan tap rack focus & face tracking."
                  : "Real-time bokeh up to f/16.0 with tap rack focus & face tracking."}
              </p>
              <a
                href="#mode-kamera"
                aria-label="Explore Cinematic mode"
                className="mt-5 flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white opacity-90 transition-all duration-300 group-hover:scale-110 group-hover:bg-white group-hover:text-black"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        {/* 3. 5-column circular aspect-square showcase */}
        <Reveal delayMs={120} className="md:col-span-5">
          <div className="group relative mx-auto flex aspect-square max-h-[380px] w-full max-w-[380px] flex-col items-center justify-center overflow-hidden rounded-full border border-[var(--border-hairline)] bg-[#151518] p-8 text-center text-white">
            <div className="editorial-media pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(56,189,248,0.28),transparent_60%),linear-gradient(145deg,#1d1e22_0%,#0a0a0c_100%)]" />
            {/* Horizon level ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-8 rounded-full border border-white/20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-10 top-1/2 h-px bg-white/35"
            />
            <div className="relative z-10">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
                03 / STABILIZATION
              </span>
              <div className="mt-2 font-display text-3xl font-bold tracking-tight sm:text-4xl">
                360° LOCK
              </div>
              <p className="mt-2 max-w-[210px] text-xs text-white/75">
                {locale === "id"
                  ? "Hardware OIS/EIS, Soft EIS giroskop, dan Horizon Lock penuh."
                  : "Hardware OIS/EIS, gyro Soft EIS & full Horizon Lock."}
              </p>
            </div>
          </div>
        </Reveal>

        {/* 4. 7-column wide rectangle */}
        <Reveal delayMs={160} className="md:col-span-7">
          <div className="group relative flex h-[340px] flex-col justify-between overflow-hidden rounded-sm border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:h-[380px] sm:p-8">
            <div className="editorial-media pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,rgba(120,120,130,0.16),transparent_50%)]" />
            <div className="relative z-10 flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[var(--fg-muted)]">
                04 / FIRST-LAUNCH HARDWARE AUDIT
              </span>
              <span className="font-mono text-xs text-[var(--fg-muted)]">
                AI / LITE
              </span>
            </div>
            <div className="relative z-10 max-w-lg">
              <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                {locale === "id"
                  ? "Otomatis Kenali Prosesor, RAM, Lensa & Sensor HP"
                  : "Automatic CPU, RAM, Lens & Sensor Diagnostics"}
              </h3>
              <p className="mt-2.5 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
                {locale === "id"
                  ? "Perangkat ringan otomatis berjalan mulus di Mode Lite hemat daya, sedangkan perangkat flagship membuka fitur AI penuh dan kualitas visual maksimal."
                  : "Lightweight phones smoothly run power-saving Lite Mode while flagship devices unlock full AI processing and maximum visual quality."}
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
