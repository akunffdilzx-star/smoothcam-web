"use client";

import { useState } from "react";
import {
  Activity,
  BarChart3,
  Compass,
  Cpu,
  Gauge,
  Grid3X3,
  Layers,
  Lock,
  ScanSearch,
  Sparkles,
  Video,
  Zap,
} from "lucide-react";
import { SpikyStar, ThornAccent } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";

type HorizonMode = "off" | "45" | "360";

export default function SmartFeaturesSection() {
  const { t } = useLanguage();
  const [phoneTilt, setPhoneTilt] = useState(28);
  const [horizonMode, setHorizonMode] = useState<HorizonMode>("360");

  const lockedCorrection =
    horizonMode === "off"
      ? 0
      : horizonMode === "45"
        ? Math.max(-45, Math.min(45, phoneTilt))
        : phoneTilt;

  const stabIcons = [Video, Activity, Lock];
  const toolIcons = [Grid3X3, Compass, BarChart3, ScanSearch];

  return (
    <section
      id="keunggulan"
      className="cv-auto relative mx-auto w-full max-w-7xl space-y-14 overflow-hidden px-4 py-10 sm:space-y-20 sm:px-6 sm:py-14"
    >
      {/* 1. First-Launch Hardware Audit */}
      <div className="acid-panel amoeba-card p-6 sm:p-9">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center">
          <div className="min-w-0 space-y-5">
            <span className="inline-flex items-center gap-2 border-2 border-[#00F0FF] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#00F0FF] shadow-[4px_4px_0_#CCFF00]">
              <ScanSearch className="h-3.5 w-3.5" />
              {t.features.auditBadge}
            </span>
            <h2 className="font-display text-xl font-black uppercase italic tracking-[-0.04em] text-white chromatic-text sm:text-3xl lg:text-4xl">
              {t.features.auditTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.features.auditDesc}
            </p>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="border-2 border-[#00F0FF] bg-black/85 p-4 shadow-[4px_4px_0_#00F0FF]">
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#00F0FF]">
                  <Zap className="h-4 w-4" />
                  {t.features.lightDeviceTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {t.features.lightDeviceDescPrefix}{" "}
                  <strong className="text-white">
                    {t.features.lightDeviceStrong}
                  </strong>{" "}
                  {t.features.lightDeviceDescSuffix}
                </p>
              </div>
              <div className="border-2 border-[#CCFF00] bg-black/85 p-4 shadow-[4px_4px_0_#FF00FF]">
                <div className="flex items-center gap-2 font-mono text-xs font-extrabold uppercase text-[#CCFF00]">
                  <Sparkles className="h-4 w-4" />
                  {t.features.flagshipTitle}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                  {t.features.flagshipDescPrefix}{" "}
                  <strong className="text-white">
                    {t.features.flagshipStrong}
                  </strong>{" "}
                  {t.features.flagshipDescSuffix}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-3.5 sm:grid-cols-2">
            {t.features.auditItems.map((item, idx) => (
              <div
                key={item.title}
                className={`border-2 bg-[#050505] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5 ${
                  idx % 2 === 0
                    ? "border-white/30 hover:border-[#CCFF00]"
                    : "border-white/30 hover:border-[#FF00FF]"
                }`}
              >
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="glitch-hover flex h-9 w-9 items-center justify-center border border-[#CCFF00] bg-black text-[#CCFF00]">
                    <Cpu className="h-4 w-4" />
                  </span>
                  <SpikyStar className="h-3.5 w-3.5 text-[#FF00FF]" />
                </div>
                <h3 className="font-display text-sm font-extrabold uppercase text-white">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Video Stabilization & Horizon Lock 360° */}
      <div
        id="stabilisasi"
        className="acid-panel relative rounded-[1rem_2.5rem_1rem_2.5rem] p-6 sm:p-9"
      >
        <div
          aria-hidden="true"
          className="vertical-label pointer-events-none absolute -right-1 top-8 hidden font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-[#CCFF00] xl:block"
        >
          GYRO_LOCK // 360_DEG
        </div>

        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="min-w-0 space-y-5">
            <span className="inline-flex items-center gap-2 border-2 border-[#FF00FF] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#FF00FF] shadow-[4px_4px_0_#CCFF00]">
              <Compass className="h-3.5 w-3.5" />
              {t.features.stabBadge}
            </span>
            <h2 className="font-display text-xl font-black uppercase italic tracking-[-0.04em] text-white chromatic-text sm:text-3xl lg:text-4xl">
              {t.features.stabTitle}
            </h2>
            <p className="text-sm leading-relaxed text-slate-300 sm:text-base">
              {t.features.stabDesc}
            </p>

            <div className="space-y-3">
              {t.features.stabItems.map((st, idx) => {
                const Icon = stabIcons[idx] ?? Video;
                return (
                  <div
                    key={st.title}
                    className="flex items-start gap-3.5 border border-white/25 bg-[#060606] p-3.5 transition-colors hover:border-[#CCFF00]"
                  >
                    <span className="glitch-hover mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[#00F0FF] bg-black text-[#00F0FF]">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="font-display text-sm font-extrabold uppercase text-white">
                        {st.title}
                      </h3>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-400">
                        {st.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-2 border-[#CCFF00] bg-[#040404] p-5 shadow-[6px_6px_0_#FF00FF] sm:p-6">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-extrabold uppercase text-white">
                {t.features.horizonDemoTitle}
              </span>
              <span className="bg-[#CCFF00] px-2.5 py-0.5 font-mono text-[11px] font-black text-black">
                {t.features.tiltLabel}{" "}
                {phoneTilt > 0 ? `+${phoneTilt}°` : `${phoneTilt}°`}
              </span>
            </div>

            <div className="relative flex h-56 items-center justify-center overflow-hidden border border-white/20 bg-black">
              <div
                className="relative flex h-36 w-56 items-center justify-center overflow-hidden border-2 border-[#00F0FF] bg-black shadow-[0_0_24px_rgba(0,240,255,0.35)] transition-transform duration-150"
                style={{ transform: `rotate(${phoneTilt}deg)` }}
              >
                <div
                  className="relative flex h-[240px] w-[280px] shrink-0 items-center justify-center transition-transform duration-150"
                  style={{ transform: `rotate(${-lockedCorrection}deg)` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-b from-[#00F0FF]/25 via-[#FF00FF]/20 to-black" />
                  <div className="absolute inset-x-0 top-1/2 h-0.5 bg-[#CCFF00] shadow-[0_0_12px_#CCFF00]" />
                  <span className="relative -top-5 border border-[#CCFF00] bg-black px-2.5 py-0.5 font-mono text-[10px] font-black text-[#CCFF00]">
                    {t.features.horizonLine}
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 space-y-3">
              <div className="grid grid-cols-3 gap-2">
                {t.features.horizonModes.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setHorizonMode(opt.id)}
                    className={`border py-2 font-mono text-xs font-extrabold uppercase transition-all ${
                      horizonMode === opt.id
                        ? "border-[#CCFF00] bg-[#CCFF00] text-black"
                        : "border-white/25 bg-black text-white hover:border-[#FF00FF]"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div>
                <div className="mb-1 flex justify-between font-mono text-[11px] text-slate-300">
                  <span>{t.features.rotatePhoneLabel}</span>
                  <button
                    type="button"
                    onClick={() => setPhoneTilt(0)}
                    className="font-bold text-[#CCFF00] underline hover:text-white"
                  >
                    {t.features.resetTilt}
                  </button>
                </div>
                <input
                  type="range"
                  min={-180}
                  max={180}
                  step={1}
                  value={phoneTilt}
                  onChange={(e) => setPhoneTilt(Number(e.target.value))}
                  aria-label={t.features.rotatePhoneLabel}
                  className="h-2 w-full cursor-pointer appearance-none bg-white/20 accent-[#CCFF00]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 3 & 4. Liquid Glass UX + Diagnostics */}
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="acid-panel amoeba-card p-6 sm:p-8">
          <span className="inline-flex items-center gap-2 border border-[#CCFF00] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#CCFF00]">
            <Layers className="h-3.5 w-3.5" />
            {t.features.uxBadge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-black uppercase italic text-white chromatic-text">
            {t.features.uxTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {t.features.uxDesc}
          </p>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {t.features.uxPoints.map((pt) => (
              <div
                key={pt.title}
                className="border border-white/25 bg-[#060606] p-4 transition-colors hover:border-[#CCFF00]"
              >
                <div className="mb-1.5 flex items-center gap-1.5">
                  <ThornAccent className="h-3.5 w-3.5 shrink-0 text-[#CCFF00]" />
                  <h3 className="font-display text-sm font-extrabold uppercase text-white">
                    {pt.title}
                  </h3>
                </div>
                <p className="text-xs leading-relaxed text-slate-400">
                  {pt.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="acid-panel rounded-[0.75rem_2.25rem_0.75rem_2.25rem] p-6 sm:p-8 lg:translate-y-4">
          <span className="inline-flex items-center gap-2 border border-[#FF00FF] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#FF00FF]">
            <Gauge className="h-3.5 w-3.5" />
            {t.features.diagBadge}
          </span>
          <h2 className="mt-3 font-display text-2xl font-black uppercase italic text-white chromatic-text">
            {t.features.diagTitle}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-300">
            {t.features.diagDesc}
          </p>

          <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
            {t.features.diagTools.map((tool, index) => {
              const Icon = toolIcons[index] ?? Grid3X3;
              return (
                <div
                  key={tool.title}
                  className="border border-white/25 bg-[#060606] p-4 transition-colors hover:border-[#00F0FF]"
                >
                  <div className="mb-2 flex h-8 w-8 items-center justify-center border border-[#00F0FF] bg-black text-[#00F0FF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <h3 className="font-display text-sm font-extrabold uppercase text-white">
                    {tool.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-400">
                    {tool.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
