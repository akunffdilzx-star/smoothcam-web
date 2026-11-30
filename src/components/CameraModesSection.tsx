"use client";

import { useState } from "react";
import {
  Aperture,
  Camera,
  Clock,
  Film,
  Gauge,
  Palette,
  Sliders,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import { SpikyStar, ThornAccent } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";
import type { CameraModeId } from "@/data/smoothcam";

const MODE_ORDER: CameraModeId[] = [
  "timelapse",
  "slomo",
  "cinematic",
  "video",
  "photo",
  "portrait",
  "pro",
  "filter",
];

const MODE_ICONS: Record<
  CameraModeId,
  React.ComponentType<{ className?: string }>
> = {
  timelapse: Clock,
  slomo: Gauge,
  cinematic: Film,
  video: Video,
  photo: Camera,
  portrait: User,
  pro: Sliders,
  filter: Palette,
};

const TIMELAPSE_SPEEDS = ["2x", "5x", "10x", "15x", "30x", "60x"];
const PHOTO_RATIOS = ["4:3", "16:9", "1:1", "Full"];
const FILTER_CSS = [
  "contrast(1.06) saturate(1.08)",
  "sepia(0.22) saturate(1.3) brightness(1.05)",
  "hue-rotate(-14deg) saturate(1.2) contrast(1.1)",
  "contrast(1.25) saturate(0.85) brightness(0.95)",
];

export default function CameraModesSection() {
  const { t } = useLanguage();
  const [activeId, setActiveId] = useState<CameraModeId>("cinematic");
  const [timelapseSpeed, setTimelapseSpeed] = useState("10x");
  const [aperture, setAperture] = useState(1.8);
  const [photoRatio, setPhotoRatio] = useState("4:3");
  const [filterIndex, setFilterIndex] = useState(1);

  const activeMode = t.modes.items[activeId];
  const ActiveIcon = MODE_ICONS[activeId];
  const activeFilterName = t.modes.filterNames[filterIndex] ?? "";

  const blurPixels =
    activeId === "cinematic"
      ? Math.max(1, Math.round((16 - aperture) * 0.75))
      : activeId === "portrait"
        ? 9
        : 0;

  return (
    <section
      id="mode-kamera"
      className="cv-auto relative mx-auto w-full max-w-7xl overflow-hidden px-4 py-14 sm:px-6 sm:py-20"
    >
      <div
        aria-hidden="true"
        className="stroke-pink pointer-events-none absolute -right-8 top-4 select-none font-display text-[4rem] font-black uppercase italic leading-none tracking-[-0.06em] opacity-20 sm:text-[7.5rem]"
      >
        08_MODES
      </div>

      <div className="relative z-10 mb-8 flex flex-col gap-4 sm:mb-10 md:flex-row md:items-end md:justify-between">
        <div>
          <span className="inline-flex items-center gap-2 border-2 border-[#CCFF00] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#CCFF00] shadow-[4px_4px_0_#00F0FF]">
            <Aperture className="h-3.5 w-3.5" />
            {t.modes.badge}
          </span>
          <h2 className="mt-4 font-display text-3xl font-black uppercase italic tracking-[-0.04em] text-white chromatic-text sm:text-5xl">
            {t.modes.titleLead}{" "}
            <span className="text-[#CCFF00]">{t.modes.titleAccent}</span>
          </h2>
        </div>
        <p className="max-w-md border-l-2 border-[#FF00FF] pl-3.5 text-sm leading-relaxed text-slate-300">
          {t.modes.subtitle}
        </p>
      </div>

      {/* Interactive Tab Selector */}
      <div
        role="tablist"
        aria-label={t.modes.tabListAria}
        className="no-scrollbar relative z-10 mb-6 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap"
      >
        {MODE_ORDER.map((id) => {
          const mode = t.modes.items[id];
          const Icon = MODE_ICONS[id];
          const isActive = id === activeId;
          return (
            <button
              key={id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveId(id)}
              className={`inline-flex shrink-0 items-center gap-2 border-2 px-4 py-2.5 font-mono text-xs font-extrabold uppercase tracking-wide transition-all duration-300 sm:text-sm ${
                isActive
                  ? "border-[#CCFF00] bg-[#CCFF00] text-black shadow-[4px_4px_0_#FF00FF]"
                  : "border-white/25 bg-[#080808] text-slate-200 hover:border-[#00F0FF] hover:text-[#00F0FF]"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{mode.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Active Mode Details & Warped Simulator Card */}
      <div
        role="tabpanel"
        aria-label={activeMode.name}
        className="acid-panel amoeba-card relative z-10 p-5 sm:p-8"
      >
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)]">
          <div className="min-w-0 space-y-6">
            <div className="flex flex-wrap items-center gap-3.5">
              <span className="glitch-hover flex h-14 w-14 items-center justify-center border-2 border-[#CCFF00] bg-black text-[#CCFF00] shadow-[4px_4px_0_#FF00FF]">
                <ActiveIcon className="h-7 w-7" />
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h3 className="font-display text-2xl font-black uppercase italic tracking-tight text-white sm:text-3xl">
                    {activeMode.name}
                  </h3>
                  <span className="border border-[#FF00FF] bg-[#FF00FF]/20 px-2.5 py-0.5 font-mono text-xs font-bold text-[#FF00FF]">
                    {activeMode.badge}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs font-bold text-[#00F0FF] sm:text-sm">
                  {activeMode.tagline}
                </p>
              </div>
            </div>

            <p className="text-base leading-relaxed text-slate-200">
              {activeMode.description}
            </p>

            <ul className="space-y-2.5">
              {activeMode.highlights.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm text-slate-200"
                >
                  <ThornAccent className="mt-1 h-4 w-4 shrink-0 text-[#CCFF00]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-3 gap-2.5 pt-1">
              {activeMode.telemetry.map((item) => (
                <div
                  key={item.label}
                  className="border border-white/25 bg-black/80 px-3 py-2.5"
                >
                  <div className="font-mono text-[10px] font-bold uppercase text-slate-400">
                    {item.label}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-extrabold text-[#CCFF00] sm:text-sm">
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative border-2 border-white/25 bg-[#040404] p-5 shadow-[6px_6px_0_#00F0FF]">
            <div className="mb-4 flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold uppercase text-white">
                <Sparkles className="h-3.5 w-3.5 text-[#CCFF00]" />
                {t.modes.simPrefix} {activeMode.shortLabel}
              </span>
              <span className="bg-[#CCFF00] px-2.5 py-0.5 font-mono text-[11px] font-black text-black">
                {activeId === "timelapse"
                  ? `${timelapseSpeed} SPEED`
                  : activeId === "cinematic"
                    ? `f/${aperture.toFixed(1)}`
                    : activeId === "photo"
                      ? `${t.modes.ratioPrefix} ${photoRatio}`
                      : activeId === "filter"
                        ? activeFilterName.toUpperCase()
                        : activeMode.badge}
              </span>
            </div>

            <div className="relative flex h-56 items-center justify-center overflow-hidden border border-white/20 bg-black">
              <div
                className="absolute inset-0 transition-all duration-300"
                style={{
                  filter: `${blurPixels > 0 ? `blur(${blurPixels}px)` : ""} ${
                    activeId === "filter" ? FILTER_CSS[filterIndex] : ""
                  }`.trim() || undefined,
                }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(204,255,0,0.52),transparent_40%),radial-gradient(circle_at_24%_70%,rgba(255,0,255,0.45),transparent_44%),radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.3),transparent_55%),linear-gradient(160deg,#0f0f0f_0%,#000000_100%)]" />
                <div className="amoeba-blob absolute left-8 top-8 h-24 w-24 bg-[radial-gradient(circle,rgba(204,255,0,0.55)_0%,transparent_70%)]" />
                <div className="amoeba-blob absolute bottom-8 right-10 h-28 w-28 bg-[radial-gradient(circle,rgba(255,0,255,0.5)_0%,transparent_70%)]" />
              </div>

              {activeId === "photo" && (
                <div
                  className={`relative z-10 flex items-center justify-center border-2 border-[#CCFF00] bg-black/55 transition-all duration-300 ${
                    photoRatio === "1:1"
                      ? "h-40 w-40"
                      : photoRatio === "16:9"
                        ? "h-32 w-56"
                        : photoRatio === "4:3"
                          ? "h-40 w-52"
                          : "h-48 w-[92%]"
                  }`}
                >
                  <span className="bg-black/85 px-3 py-1 font-mono text-xs font-extrabold text-[#CCFF00]">
                    {photoRatio} • {activeMode.simLabel}
                  </span>
                </div>
              )}

              {activeId !== "photo" && (
                <div className="relative z-10 flex flex-col items-center gap-2 border-2 border-white/40 bg-black/85 px-5 py-3.5 text-center">
                  <div className="flex items-center gap-2">
                    <SpikyStar className="h-4 w-4 text-[#CCFF00]" />
                    <span className="font-mono text-xs font-extrabold tracking-wide text-white">
                      {activeId === "cinematic"
                        ? `${activeMode.simLabel} • f/${aperture.toFixed(1)}`
                        : activeId === "timelapse"
                          ? `${timelapseSpeed} • ${activeMode.simLabel}`
                          : activeId === "filter"
                            ? `${activeMode.simLabel}: ${activeFilterName}`
                            : activeMode.simLabel}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#00F0FF]">
                    {activeMode.simSub}
                  </span>
                </div>
              )}

              {activeId === "photo" && (
                <div className="absolute bottom-2.5 right-2.5 z-20 border border-[#CCFF00] bg-black/80 px-2.5 py-1 font-mono text-[10px] font-bold text-[#CCFF00]">
                  SmoothCam v5.0 • {activeMode.simSub}
                </div>
              )}
            </div>

            <div className="mt-4">
              {activeId === "timelapse" && (
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-slate-300">
                    {t.modes.chooseTimelapse}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {TIMELAPSE_SPEEDS.map((spd) => (
                      <button
                        key={spd}
                        type="button"
                        onClick={() => setTimelapseSpeed(spd)}
                        className={`border px-3 py-1.5 font-mono text-xs font-extrabold transition-all ${
                          timelapseSpeed === spd
                            ? "border-[#CCFF00] bg-[#CCFF00] text-black"
                            : "border-white/25 bg-black text-white hover:border-[#FF00FF]"
                        }`}
                      >
                        {spd}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeId === "cinematic" && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-mono font-bold text-slate-300">
                      {t.modes.apertureLabel}
                    </span>
                    <span className="font-mono font-black text-[#CCFF00]">
                      f/{aperture.toFixed(1)}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={1.4}
                    max={16}
                    step={0.2}
                    value={aperture}
                    onChange={(e) => setAperture(parseFloat(e.target.value))}
                    aria-label={t.modes.apertureLabel}
                    className="h-2 w-full cursor-pointer appearance-none bg-white/20 accent-[#CCFF00]"
                  />
                  <div className="flex justify-between font-mono text-[10px] text-[#00F0FF]">
                    <span>{t.modes.apertureMin}</span>
                    <span>{t.modes.apertureMax}</span>
                  </div>
                </div>
              )}

              {activeId === "photo" && (
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-slate-300">
                    {t.modes.testRatio}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {PHOTO_RATIOS.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setPhotoRatio(r)}
                        className={`border px-3 py-1.5 font-mono text-xs font-extrabold transition-all ${
                          photoRatio === r
                            ? "border-[#CCFF00] bg-[#CCFF00] text-black"
                            : "border-white/25 bg-black text-white hover:border-[#00F0FF]"
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeId === "filter" && (
                <div className="space-y-2">
                  <div className="font-mono text-xs font-bold text-slate-300">
                    {t.modes.testFilter}
                  </div>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {t.modes.filterNames.map((name, i) => (
                      <button
                        key={name}
                        type="button"
                        onClick={() => setFilterIndex(i)}
                        className={`border px-2.5 py-2 font-mono text-xs font-extrabold transition-all ${
                          filterIndex === i
                            ? "border-[#FF00FF] bg-[#FF00FF] text-black"
                            : "border-white/25 bg-black text-white hover:border-[#CCFF00]"
                        }`}
                      >
                        {name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {activeId !== "timelapse" &&
                activeId !== "cinematic" &&
                activeId !== "photo" &&
                activeId !== "filter" && (
                  <div className="border border-white/20 bg-black/80 px-4 py-3 text-xs leading-relaxed text-slate-300">
                    {t.modes.autoAuditNotePrefix}{" "}
                    <strong className="text-[#CCFF00]">
                      {activeMode.name}
                    </strong>{" "}
                    {t.modes.autoAuditNoteSuffix}
                  </div>
                )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
