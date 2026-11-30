"use client";

import React from "react";
import { useLanguage } from "@/components/LanguageProvider";

export function WavySvgDefs() {
  return (
    <svg
      width="0"
      height="0"
      aria-hidden="true"
      className="pointer-events-none fixed h-0 w-0 opacity-0"
    >
      <defs>
        <filter id="wavy" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018 0.032"
            numOctaves="2"
            seed="7"
            result="noise"
          />
          <feDisplacementMap
            in="SourceGraphic"
            in2="noise"
            scale="14"
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}

export function SpikyStar({
  className = "h-5 w-5 text-[#CCFF00]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M32 0L36.5 23.5L56 8L40.5 27.5L64 32L40.5 36.5L56 56L36.5 40.5L32 64L27.5 40.5L8 56L23.5 36.5L0 32L23.5 27.5L8 8L27.5 23.5Z" />
    </svg>
  );
}

export function ThornAccent({
  className = "h-4 w-4 text-[#FF00FF]",
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 1L19.5 12.5L31 16L19.5 19.5L16 31L12.5 19.5L1 16L12.5 12.5Z" />
    </svg>
  );
}

export function AcidMarquee({
  reverse = false,
  variant = "volt",
}: {
  reverse?: boolean;
  variant?: "volt" | "pink";
}) {
  const { t } = useLanguage();
  const track = [...t.marquee, ...t.marquee];

  return (
    <div
      aria-hidden="true"
      className={`relative w-full overflow-hidden border-y-2 py-2 ${
        variant === "volt"
          ? "border-[#CCFF00] bg-[#CCFF00] text-black"
          : "border-[#FF00FF] bg-[#0A0A0A] text-[#FF00FF]"
      }`}
    >
      <div className={reverse ? "animate-marquee-reverse" : "animate-marquee"}>
        {track.map((text, idx) => (
          <div
            key={`${text}-${idx}`}
            className="flex shrink-0 items-center gap-4 px-4 font-display text-xs font-extrabold uppercase tracking-wider sm:text-sm"
          >
            <span>{text}</span>
            <SpikyStar
              className={`h-4 w-4 shrink-0 ${
                variant === "volt" ? "text-black" : "text-[#CCFF00]"
              }`}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
