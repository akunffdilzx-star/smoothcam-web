"use client";

import { useState } from "react";
import {
  Camera,
  Check,
  Clock,
  Film,
  Gauge,
  Palette,
  Sliders,
  User,
  Video,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Reveal } from "@/components/Reveal";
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
      className="cv-auto mx-auto w-full max-w-7xl px-4 py-14 sm:px-8 sm:py-24"
    >
      <Reveal className="mb-10 flex flex-col justify-between gap-4 border-t border-[var(--border-hairline)] pt-12 md:flex-row md:items-end">
        <div>
          <p className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)]">
            {t.modes.badge}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-[-0.04em] text-[var(--fg)] sm:text-5xl">
            {t.modes.titleLead}{" "}
            <span className="font-serif-editorial font-normal italic">
              {t.modes.titleAccent}
            </span>
          </h2>
        </div>
        <p className="max-w-md text-sm font-light leading-relaxed text-[var(--fg-secondary)]">
          {t.modes.subtitle}
        </p>
      </Reveal>

      {/* Clean Swiss Editorial Tabs */}
      <div
        role="tablist"
        aria-label={t.modes.tabListAria}
        className="no-scrollbar mb-8 flex gap-2 overflow-x-auto pb-2 sm:flex-wrap"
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
              className={`inline-flex shrink-0 items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium uppercase tracking-[0.08em] transition-colors duration-200 sm:text-[13px] ${
                isActive
                  ? "border-[var(--border-strong)] bg-[var(--fg)] text-[var(--bg)]"
                  : "border-[var(--border-hairline)] bg-transparent text-[var(--fg-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--fg)]"
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              <span>{mode.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Mode Panel */}
      <Reveal>
        <div
          role="tabpanel"
          aria-label={activeMode.name}
          className="border border-[var(--border-hairline)] bg-[var(--bg-elevated)] p-6 transition-colors duration-300 sm:p-10"
        >
          <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-12">
            {/* Left Copy */}
            <div className="min-w-0 space-y-6">
              <div className="flex flex-wrap items-center gap-4">
                <span className="flex h-14 w-14 items-center justify-center border border-[var(--border-strong)] text-[var(--fg)]">
                  <ActiveIcon className="h-6 w-6" />
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <h3 className="font-display text-2xl font-bold tracking-tight text-[var(--fg)] sm:text-3xl">
                      {activeMode.name}
                    </h3>
                    <span className="rounded-full border border-[var(--border-hairline)] px-3 py-0.5 font-mono text-[11px] font-medium text-[var(--fg-secondary)]">
                      {activeMode.badge}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-medium text-[var(--fg-muted)]">
                    {activeMode.tagline}
                  </p>
                </div>
              </div>

              <p className="text-base font-light leading-relaxed text-[var(--fg-secondary)]">
                {activeMode.description}
              </p>

              <ul className="space-y-2.5">
                {activeMode.highlights.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm text-[var(--fg)]"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[var(--fg)]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-3 gap-3 pt-2">
                {activeMode.telemetry.map((item) => (
                  <div
                    key={item.label}
                    className="border border-[var(--border-hairline)] bg-[var(--bg)] px-3 py-3"
                  >
                    <div className="text-[10px] font-medium uppercase tracking-[0.14em] text-[var(--fg-muted)]">
                      {item.label}
                    </div>
                    <div className="mt-1 font-mono text-xs font-semibold text-[var(--fg)] sm:text-sm">
                      {item.value}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Simulator (Dark Optical Frame for Contrast) */}
            <div className="border border-[var(--border-hairline)] bg-[#111111] p-5 text-white sm:p-6">
              <div className="mb-4 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-white/70">
                  {t.modes.simPrefix} {activeMode.shortLabel}
                </span>
                <span className="rounded-full border border-white/25 px-2.5 py-0.5 font-mono text-[11px] text-white">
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

              <div className="relative flex h-56 items-center justify-center overflow-hidden border border-white/15 bg-[#08080a]">
                <div
                  className="absolute inset-0 transition-all duration-300"
                  style={{
                    filter:
                      `${blurPixels > 0 ? `blur(${blurPixels}px)` : ""} ${
                        activeId === "filter" ? FILTER_CSS[filterIndex] : ""
                      }`.trim() || undefined,
                  }}
                >
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_25%,rgba(255,214,10,0.4),transparent_40%),radial-gradient(circle_at_24%_70%,rgba(56,189,248,0.32),transparent_44%),linear-gradient(160deg,#1a1b1f_0%,#09090b_100%)]" />
                  <div className="absolute left-8 top-8 h-24 w-24 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.22)_0%,transparent_70%)]" />
                </div>

                {activeId === "photo" && (
                  <div
                    className={`relative z-10 flex items-center justify-center border border-white/70 bg-black/40 transition-all duration-300 ${
                      photoRatio === "1:1"
                        ? "h-40 w-40"
                        : photoRatio === "16:9"
                          ? "h-32 w-56"
                          : photoRatio === "4:3"
                            ? "h-40 w-52"
                            : "h-48 w-[92%]"
                    }`}
                  >
                    <span className="bg-black/80 px-3 py-1 font-mono text-xs text-white">
                      {photoRatio} • {activeMode.simLabel}
                    </span>
                  </div>
                )}

                {activeId !== "photo" && (
                  <div className="relative z-10 flex flex-col items-center gap-1.5 border border-white/25 bg-black/75 px-5 py-3.5 text-center">
                    <span className="font-mono text-xs font-semibold tracking-wide text-white">
                      {activeId === "cinematic"
                        ? `${activeMode.simLabel} • f/${aperture.toFixed(1)}`
                        : activeId === "timelapse"
                          ? `${timelapseSpeed} • ${activeMode.simLabel}`
                          : activeId === "filter"
                            ? `${activeMode.simLabel}: ${activeFilterName}`
                            : activeMode.simLabel}
                    </span>
                    <span className="font-mono text-[11px] text-white/65">
                      {activeMode.simSub}
                    </span>
                  </div>
                )}

                {activeId === "photo" && (
                  <div className="absolute bottom-2.5 right-2.5 z-20 border border-white/20 bg-black/80 px-2.5 py-1 font-mono text-[10px] text-white/85">
                    SmoothCam v5.0 • {activeMode.simSub}
                  </div>
                )}
              </div>

              <div className="mt-4">
                {activeId === "timelapse" && (
                  <div className="space-y-2">
                    <div className="font-mono text-xs text-white/75">
                      {t.modes.chooseTimelapse}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {TIMELAPSE_SPEEDS.map((spd) => (
                        <button
                          key={spd}
                          type="button"
                          onClick={() => setTimelapseSpeed(spd)}
                          className={`rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                            timelapseSpeed === spd
                              ? "border-white bg-white text-black"
                              : "border-white/25 text-white/80 hover:border-white"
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
                      <span className="font-mono text-white/75">
                        {t.modes.apertureLabel}
                      </span>
                      <span className="font-mono font-bold text-white">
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
                      className="h-1.5 w-full cursor-pointer appearance-none bg-white/25 accent-white"
                    />
                    <div className="flex justify-between font-mono text-[10px] text-white/60">
                      <span>{t.modes.apertureMin}</span>
                      <span>{t.modes.apertureMax}</span>
                    </div>
                  </div>
                )}

                {activeId === "photo" && (
                  <div className="space-y-2">
                    <div className="font-mono text-xs text-white/75">
                      {t.modes.testRatio}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {PHOTO_RATIOS.map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setPhotoRatio(r)}
                          className={`rounded-full border px-3 py-1 font-mono text-xs font-medium transition-colors ${
                            photoRatio === r
                              ? "border-white bg-white text-black"
                              : "border-white/25 text-white/80 hover:border-white"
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
                    <div className="font-mono text-xs text-white/75">
                      {t.modes.testFilter}
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                      {t.modes.filterNames.map((name, i) => (
                        <button
                          key={name}
                          type="button"
                          onClick={() => setFilterIndex(i)}
                          className={`rounded-full border px-2.5 py-1.5 font-mono text-xs font-medium transition-colors ${
                            filterIndex === i
                              ? "border-white bg-white text-black"
                              : "border-white/25 text-white/80 hover:border-white"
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
                    <div className="border border-white/15 bg-black/50 px-4 py-3 text-xs leading-relaxed text-white/75">
                      {t.modes.autoAuditNotePrefix}{" "}
                      <strong className="text-white">{activeMode.name}</strong>{" "}
                      {t.modes.autoAuditNoteSuffix}
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
