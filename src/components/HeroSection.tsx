"use client";

import { ArrowDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { APP_INFO } from "@/config/release";

const ECHO_OFFSETS = [
  { shift: "-0.16em", colorVar: "var(--echo-4)", delay: "180ms" },
  { shift: "-0.12em", colorVar: "var(--echo-3)", delay: "135ms" },
  { shift: "-0.08em", colorVar: "var(--echo-2)", delay: "90ms" },
  { shift: "-0.04em", colorVar: "var(--echo-1)", delay: "45ms" },
];

export default function HeroSection() {
  const { locale, t } = useLanguage();

  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-[calc(100svh-4rem)] w-full max-w-7xl flex-col items-center justify-between px-4 pb-10 pt-10 text-center sm:min-h-[calc(100svh-5rem)] sm:px-8 sm:pb-12 sm:pt-14"
    >
      {/* Top Editorial Micro-Metadata */}
      <div className="hero-echo-fg flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)] sm:text-xs">
        <span>{APP_INFO.edition} Edition</span>
        <span aria-hidden="true">•</span>
        <span>v{APP_INFO.version}</span>
        <span aria-hidden="true">•</span>
        <span>Android 8.0 – 17</span>
      </div>

      {/* Center: Pure Superdesign Typographic Echo Stack (No clutter on first viewport) */}
      <div className="my-auto flex w-full flex-col items-center py-8 sm:py-12">
        <div className="relative inline-block select-none">
          {ECHO_OFFSETS.map((layer) => (
            <span
              key={layer.shift}
              aria-hidden="true"
              style={{
                color: layer.colorVar,
                left: layer.shift,
                top: layer.shift,
                animationDelay: layer.delay,
              }}
              className="hero-echo-layer pointer-events-none absolute h-full w-full font-display text-[12.2vw] font-bold uppercase leading-[0.9] tracking-[-0.05em] sm:text-[10.8vw] lg:text-[9.2rem] xl:text-[10.5rem]"
            >
              SMOOTHCAM
            </span>
          ))}
          <h1 className="hero-echo-fg relative z-10 font-display text-[12.2vw] font-bold uppercase leading-[0.9] tracking-[-0.05em] text-[var(--fg)] sm:text-[10.8vw] lg:text-[9.2rem] xl:text-[10.5rem]">
            SMOOTHCAM
          </h1>
        </div>

        <p className="hero-echo-fg mt-6 max-w-xl text-sm font-normal leading-relaxed text-[var(--fg-secondary)] sm:mt-8 sm:text-base">
          {t.hero.tagline}
        </p>
      </div>

      {/* Bottom: Minimal Cinematic Scroll Prompt leading down to Countdown */}
      <a
        href="#rilis"
        className="hero-echo-fg group inline-flex flex-col items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)] transition-colors duration-200 hover:text-[var(--fg)]"
      >
        <span>
          {locale === "id"
            ? "Gulir untuk Jadwal Rilis & Countdown"
            : "Scroll for Release & Countdown"}
        </span>
        <span className="animate-scroll-cue flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-hairline)] transition-colors duration-200 group-hover:border-[var(--border-strong)] group-hover:bg-[var(--fg)] group-hover:text-[var(--bg)]">
          <ArrowDown className="h-4 w-4" />
        </span>
      </a>
    </section>
  );
}
