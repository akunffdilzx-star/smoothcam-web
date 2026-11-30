"use client";

import { useState } from "react";
import {
  Activity,
  ArrowRight,
  Compass,
  Cpu,
  Gauge,
  Layers,
  Lock,
  ScanSearch,
  Video,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";

type HorizonMode = "off" | "45" | "360";

export default function SmartFeaturesSection() {
  const { locale, t } = useLanguage();
  const [phoneTilt, setPhoneTilt] = useState(28);
  const [horizonMode, setHorizonMode] = useState<HorizonMode>("360");

  const lockedCorrection =
    horizonMode === "off"
      ? 0
      : horizonMode === "45"
        ? Math.max(-45, Math.min(45, phoneTilt))
        : phoneTilt;

  const serviceCards = [
    {
      icon: ScanSearch,
      eyebrow: "01 / AUDIT",
      title: t.features.auditBadge,
      desc: t.features.auditDesc,
      cta: locale === "id" ? "Mode Lite & AI Penuh" : "Lite & Full AI Modes",
      href: "#audit-detail",
    },
    {
      icon: Layers,
      eyebrow: "02 / EXPERIENCE",
      title: t.features.uxBadge,
      desc: t.features.uxDesc,
      cta: locale === "id" ? "Carousel & Roda Zoom" : "Carousel & Zoom Wheel",
      href: "#ux-diagnostik",
    },
    {
      icon: Gauge,
      eyebrow: "03 / DIAGNOSTICS",
      title: t.features.diagBadge,
      desc: t.features.diagDesc,
      cta: locale === "id" ? "Grid, Leveler & Histogram" : "Grid, Leveler & Histogram",
      href: "#ux-diagnostik",
    },
  ];

  const stabIcons = [Video, Activity, Lock];

  return (
    <section
      id="keunggulan"
      className="cv-auto mx-auto w-full max-w-7xl space-y-20 px-4 py-12 sm:space-y-28 sm:px-8 sm:py-20"
    >
      {/* Superdesign Bespoke Service Cards (3-col, #1e1e1e/10 borders, white hover, 12deg icon rotation) */}
      <div>
        <Reveal className="mb-10 border-t border-[var(--border-hairline)] pt-12">
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            {locale === "id" ? "Arsitektur Pintar" : "Core Engineering"}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[var(--fg)] sm:text-5xl">
            {locale === "id"
              ? "Dirancang untuk Kecepatan & Presisi"
              : "Built for Speed & Precision"}
          </h2>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-3">
          {serviceCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <Reveal key={card.eyebrow} delayMs={i * 75}>
                <div className="group flex h-full flex-col justify-between border border-[var(--border-hairline)] bg-transparent p-7 transition-colors duration-300 hover:bg-[var(--bg-elevated)] sm:p-8">
                  <div>
                    <div className="mb-7 flex items-center justify-between">
                      {/* 64x64px geometric icon container rotating 12deg on hover */}
                      <div className="editorial-icon-box flex h-16 w-16 items-center justify-center border border-[var(--border-hairline)] text-[var(--fg)] group-hover:border-[var(--border-strong)]">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[var(--fg-muted)]">
                        {card.eyebrow}
                      </span>
                    </div>

                    <h3 className="font-display text-xl font-bold tracking-tight text-[var(--fg)]">
                      {card.title}
                    </h3>
                    <p className="mt-3 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
                      {card.desc}
                    </p>
                  </div>

                  <a
                    href={card.href}
                    className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--fg)]"
                  >
                    <span>{card.cta}</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </a>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Hardware Audit Detail Block */}
      <Reveal className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-10">
        <div
          id="audit-detail"
          className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] lg:items-center"
        >
          <div className="space-y-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              {t.features.auditBadge}
            </span>
            <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
              {t.features.auditTitle}
            </h2>
            <p className="text-sm font-light leading-relaxed text-[var(--fg-secondary)] sm:text-base">
              {t.features.auditDesc}
            </p>

            <div className="grid gap-4 pt-2 sm:grid-cols-2">
              <div className="border border-[var(--border-hairline)] bg-[var(--bg)] p-4">
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[var(--fg)]">
                  {t.features.lightDeviceTitle}
                </div>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[var(--fg-secondary)]">
                  {t.features.lightDeviceDescPrefix}{" "}
                  <strong className="font-semibold text-[var(--fg)]">
                    {t.features.lightDeviceStrong}
                  </strong>{" "}
                  {t.features.lightDeviceDescSuffix}
                </p>
              </div>
              <div className="border border-[var(--border-strong)] bg-[var(--fg)] p-4 text-[var(--bg)]">
                <div className="text-xs font-bold uppercase tracking-[0.12em]">
                  {t.features.flagshipTitle}
                </div>
                <p className="mt-1.5 text-xs font-light leading-relaxed opacity-85">
                  {t.features.flagshipDescPrefix}{" "}
                  <strong className="font-semibold">
                    {t.features.flagshipStrong}
                  </strong>{" "}
                  {t.features.flagshipDescSuffix}
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {t.features.auditItems.map((item) => (
              <div
                key={item.title}
                className="group border border-[var(--border-hairline)] bg-[var(--bg)] p-5 transition-colors duration-200 hover:bg-[var(--bg-elevated)]"
              >
                <div className="editorial-icon-box mb-3 flex h-10 w-10 items-center justify-center border border-[var(--border-hairline)] text-[var(--fg)]">
                  <Cpu className="h-4 w-4" />
                </div>
                <h3 className="font-display text-sm font-bold text-[var(--fg)]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs font-light leading-relaxed text-[var(--fg-secondary)]">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      {/* Stabilization & Interactive Horizon Lock 360° */}
      <Reveal>
        <div
          id="stabilisasi"
          className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-10"
        >
          <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
            <div className="space-y-5">
              <span className="inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
                <Compass className="h-3.5 w-3.5" />
                {t.features.stabBadge}
              </span>
              <h2 className="font-display text-2xl font-bold tracking-[-0.03em] text-[var(--fg)] sm:text-4xl">
                {t.features.stabTitle}
              </h2>
              <p className="text-sm font-light leading-relaxed text-[var(--fg-secondary)] sm:text-base">
                {t.features.stabDesc}
              </p>

              <div className="space-y-3 pt-1">
                {t.features.stabItems.map((st, idx) => {
                  const Icon = stabIcons[idx] ?? Video;
                  return (
                    <div
                      key={st.title}
                      className="flex items-start gap-4 border border-[var(--border-hairline)] bg-[var(--bg)] p-4"
                    >
                      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-[var(--border-hairline)] text-[var(--fg)]">
                        <Icon className="h-4 w-4" />
                      </span>
                      <div>
                        <h3 className="font-display text-sm font-bold text-[var(--fg)]">
                          {st.title}
                        </h3>
                        <p className="mt-1 text-xs font-light leading-relaxed text-[var(--fg-secondary)]">
                          {st.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive Horizon Lock 360° Demo */}
            <div className="border border-[var(--border-hairline)] bg-[#111111] p-5 text-white sm:p-6">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs uppercase tracking-[0.12em] text-white/85">
                  {t.features.horizonDemoTitle}
                </span>
                <span className="rounded-full border border-white/25 px-2.5 py-0.5 font-mono text-[11px] text-white">
                  {t.features.tiltLabel}{" "}
                  {phoneTilt > 0 ? `+${phoneTilt}°` : `${phoneTilt}°`}
                </span>
              </div>

              <div className="relative flex h-56 items-center justify-center overflow-hidden border border-white/15 bg-[#08080a]">
                <div
                  className="relative flex h-36 w-56 items-center justify-center overflow-hidden border border-white/60 bg-black transition-transform duration-150"
                  style={{ transform: `rotate(${phoneTilt}deg)` }}
                >
                  <div
                    className="relative flex h-[240px] w-[280px] shrink-0 items-center justify-center transition-transform duration-150"
                    style={{ transform: `rotate(${-lockedCorrection}deg)` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-white/5 to-black" />
                    <div className="absolute inset-x-0 top-1/2 h-px bg-white" />
                    <span className="relative -top-5 border border-white/40 bg-black/85 px-2.5 py-0.5 font-mono text-[10px] text-white">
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
                      className={`rounded-full border py-1.5 font-mono text-xs font-medium transition-colors ${
                        horizonMode === opt.id
                          ? "border-white bg-white text-black"
                          : "border-white/25 text-white/80 hover:border-white"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div>
                  <div className="mb-1 flex justify-between font-mono text-[11px] text-white/75">
                    <span>{t.features.rotatePhoneLabel}</span>
                    <button
                      type="button"
                      onClick={() => setPhoneTilt(0)}
                      className="text-white underline"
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
                    className="h-1.5 w-full cursor-pointer appearance-none bg-white/25 accent-white"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      {/* Liquid Glass UX & Diagnostics Grid */}
      <div id="ux-diagnostik" className="grid gap-6 lg:grid-cols-2">
        <Reveal>
          <div className="h-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              {t.features.uxBadge}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
              {t.features.uxTitle}
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
              {t.features.uxDesc}
            </p>
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {t.features.uxPoints.map((pt) => (
                <div
                  key={pt.title}
                  className="border border-[var(--border-hairline)] bg-[var(--bg)] p-4"
                >
                  <h4 className="font-display text-sm font-bold text-[var(--fg)]">
                    {pt.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[var(--fg-secondary)]">
                    {pt.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <Reveal delayMs={90}>
          <div className="h-full border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 sm:p-8">
            <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
              {t.features.diagBadge}
            </span>
            <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[var(--fg)]">
              {t.features.diagTitle}
            </h3>
            <p className="mt-2 text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
              {t.features.diagDesc}
            </p>
            <div className="mt-6 grid gap-3.5 sm:grid-cols-2">
              {t.features.diagTools.map((tool) => (
                <div
                  key={tool.title}
                  className="border border-[var(--border-hairline)] bg-[var(--bg)] p-4"
                >
                  <h4 className="font-display text-sm font-bold text-[var(--fg)]">
                    {tool.title}
                  </h4>
                  <p className="mt-1.5 text-xs font-light leading-relaxed text-[var(--fg-secondary)]">
                    {tool.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
