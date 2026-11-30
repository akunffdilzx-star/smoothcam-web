"use client";

import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ArrowDownRight,
  CalendarClock,
  CheckCircle2,
  Download,
  ExternalLink,
  FlaskConical,
  Megaphone,
  RefreshCw,
  Send,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { SpikyStar, ThornAccent } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";
import {
  APP_INFO,
  DOWNLOAD_URL,
  RELEASE_DISPLAY_DATE,
  RELEASE_TIMESTAMP,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
  UNLOCK_QUERY_PARAM,
} from "@/config/release";

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

const TARGET_EPOCH_MS = Date.parse(RELEASE_TIMESTAMP);

function computeCountdown(nowMs: number): CountdownParts {
  const diff = TARGET_EPOCH_MS - nowMs;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, completed: false };
}

function pad2(value: number): string {
  return String(value).padStart(2, "0");
}

let cachedNowMs = 0;

function subscribeClock(callback: () => void) {
  cachedNowMs = Date.now();
  const id = window.setInterval(() => {
    cachedNowMs = Date.now();
    callback();
  }, 1000);
  return () => window.clearInterval(id);
}

function getClockSnapshot(): number | null {
  if (cachedNowMs === 0 && typeof window !== "undefined") {
    cachedNowMs = Date.now();
  }
  return cachedNowMs;
}

function getClockServerSnapshot(): number | null {
  return null;
}

const URL_CHANGE_EVENT = "smoothcam-url-change";

function subscribeUnlockParam(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener(URL_CHANGE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener(URL_CHANGE_EVENT, callback);
  };
}

function getUnlockSnapshot(): boolean {
  const params = new URLSearchParams(window.location.search);
  const val = params.get(UNLOCK_QUERY_PARAM);
  return val === "1" || val === "true";
}

function getUnlockServerSnapshot(): boolean {
  return false;
}

const VIEWFINDER_MODES = [
  "Time-Lapse",
  "Slo-Mo",
  "Cinematic",
  "Video",
  "Photo",
  "Portrait",
  "Pro",
  "Filter",
];

const ZOOM_SCALES = [
  { label: "0.6x", scale: 0.84 },
  { label: "1x", scale: 1 },
  { label: "2x", scale: 1.24 },
];

export default function HeroSection() {
  const { locale, t } = useLanguage();
  const nowMs = useSyncExternalStore(
    subscribeClock,
    getClockSnapshot,
    getClockServerSnapshot
  );
  const previewUnlocked = useSyncExternalStore(
    subscribeUnlockParam,
    getUnlockSnapshot,
    getUnlockServerSnapshot
  );
  const mounted = nowMs !== null;
  const [placeholderNotice, setPlaceholderNotice] = useState(false);

  const [activeVfMode, setActiveVfMode] = useState("Cinematic");
  const [zoomIndex, setZoomIndex] = useState(1);

  const countdown = useMemo(
    () => computeCountdown(nowMs ?? TARGET_EPOCH_MS - 1),
    [nowMs]
  );
  const isReleased = mounted && (countdown.completed || previewUnlocked);
  const currentZoom = ZOOM_SCALES[zoomIndex];
  const currentZoomHint = t.hero.zoomHints[zoomIndex] ?? "";
  const releaseLabel = RELEASE_DISPLAY_DATE[locale];

  const handleDownloadClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (DOWNLOAD_URL.startsWith("#")) {
      e.preventDefault();
      setPlaceholderNotice(true);
    }
  };

  const exitPreviewMode = () => {
    const url = new URL(window.location.href);
    url.searchParams.delete(UNLOCK_QUERY_PARAM);
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(URL_CHANGE_EVENT));
    setPlaceholderNotice(false);
  };

  return (
    <section
      id="top"
      className="relative mx-auto w-full max-w-7xl overflow-hidden px-4 pb-16 pt-6 sm:px-6 sm:pb-24 sm:pt-10"
    >
      {/* Massive Oversized Outlined Background Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-6 top-6 select-none font-display text-[4.5rem] font-black uppercase leading-none tracking-[-0.06em] opacity-25 sm:text-[8.5rem] lg:text-[11.5rem]"
      >
        <div className="stroke-acid italic">SMOOTHCAM</div>
        <div className="stroke-pink -mt-3 ml-12 sm:-mt-6 sm:ml-28">
          LIQUID_GLASS
        </div>
      </div>

      {/* Vertical 90-degree rotated side label */}
      <div
        aria-hidden="true"
        className="vertical-label pointer-events-none absolute right-2 top-16 hidden font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#00F0FF] xl:block"
      >
        {t.hero.verticalTag} — {releaseLabel}
      </div>

      <div
        id="rilis"
        className="relative z-10 grid items-start gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(340px,380px)] lg:gap-10"
      >
        {/* Left: Hero + Countdown / Release Box + Telegram Links */}
        <div className="min-w-0 space-y-6 pt-2 sm:space-y-7 sm:pt-4">
          <div className="inline-flex max-w-full flex-wrap items-center gap-2 border-2 border-[#CCFF00] bg-black/85 px-3 py-1.5 shadow-[4px_4px_0_#FF00FF] sm:px-3.5">
            <SpikyStar className="h-3.5 w-3.5 shrink-0 text-[#CCFF00]" />
            <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#CCFF00] sm:text-xs">
              {APP_INFO.edition} Edition
            </span>
            <span className="font-mono text-xs text-[#FF00FF]">/</span>
            <span className="font-mono text-[11px] text-white sm:text-xs">
              Android 8.0 – 16 • {APP_INFO.apkSize}
            </span>
          </div>

          <div className="relative space-y-3">
            <h1 className="font-display text-[1.72rem] font-black uppercase italic leading-[0.95] tracking-[-0.05em] sm:text-5xl lg:text-[3.4rem] xl:text-[3.9rem]">
              <span className="chrome-text chromatic-strong block origin-left pr-3 sm:skew-x-[-4deg]">
                SMOOTHCAM
              </span>
              <span className="mt-1.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                <span className="bg-[#CCFF00] px-2.5 py-0.5 text-2xl not-italic text-black shadow-[4px_4px_0_#00F0FF] sm:px-3 sm:text-4xl">
                  v5.0
                </span>
                <span className="stroke-pink text-xl not-italic sm:text-4xl">
                  (LIQUID GLASS)
                </span>
              </span>
            </h1>

            <p className="max-w-xl border-l-4 border-[#00F0FF] bg-black/85 py-1.5 pl-3.5 text-sm leading-relaxed text-slate-200 sm:pl-4 sm:text-base">
              {t.hero.tagline}
            </p>
          </div>

          {/* Acid Liquid Container: Countdown OR Released Download CTA */}
          <div className="acid-panel amoeba-card p-4 sm:p-7">
            <div
              aria-hidden="true"
              className="absolute -right-2.5 -top-2.5 flex h-8 w-8 items-center justify-center rounded-full border border-[#FF00FF] bg-black text-[#CCFF00] shadow-[0_0_18px_#FF00FF] sm:-right-3 sm:-top-3 sm:h-9 sm:w-9"
            >
              <SpikyStar className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>

            {!mounted ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
                    <CalendarClock className="h-4 w-4" />
                    {t.hero.syncing}
                  </span>
                  <span className="font-mono text-xs text-[#00F0FF]">
                    UTC+7
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-3">
                  {[
                    t.hero.countdownUnits.days,
                    t.hero.countdownUnits.hours,
                    t.hero.countdownUnits.minutes,
                    t.hero.countdownUnits.seconds,
                  ].map((unit) => (
                    <div
                      key={unit}
                      className="border border-white/25 bg-[#0A0A0A] px-2 py-3.5 text-center"
                    >
                      <div className="font-mono text-2xl font-black text-white sm:text-4xl">
                        --
                      </div>
                      <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#CCFF00]">
                        {unit}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : isReleased ? (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 border border-[#CCFF00] bg-[#CCFF00] px-3.5 py-1 font-mono text-xs font-extrabold uppercase text-black shadow-[0_0_24px_rgba(204,255,0,0.65)]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{t.hero.releasedBadge}</span>
                  </div>

                  {previewUnlocked && !countdown.completed && (
                    <div className="inline-flex items-center gap-2 border border-[#FF00FF] bg-black px-3 py-1 font-mono text-[11px] font-bold text-[#FF00FF]">
                      <FlaskConical className="h-3.5 w-3.5" />
                      <span>{t.hero.previewBadge}</span>
                      <button
                        type="button"
                        onClick={exitPreviewMode}
                        className="ml-1 text-[#CCFF00] underline hover:text-white"
                      >
                        {t.hero.resetPreview}
                      </button>
                    </div>
                  )}
                </div>

                <div>
                  <h2 className="font-display text-xl font-extrabold uppercase tracking-tight text-white chromatic-text sm:text-2xl">
                    {t.hero.releasedHeadline}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {t.hero.releasedDesc}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <a
                    href={DOWNLOAD_URL}
                    target={DOWNLOAD_URL.startsWith("http") ? "_blank" : undefined}
                    rel={
                      DOWNLOAD_URL.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    onClick={handleDownloadClick}
                    className="chrome-button inline-flex max-w-full items-center justify-center gap-2 rounded-full px-4 py-3 font-display text-xs font-black uppercase tracking-tight text-black sm:whitespace-nowrap sm:px-6 sm:py-3.5 sm:text-base"
                  >
                    <Download className="h-4 w-4 shrink-0 text-black sm:h-5 sm:w-5" />
                    <span className="text-black">{t.hero.downloadCta}</span>
                  </a>
                  <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#00F0FF] sm:whitespace-nowrap">
                    <ShieldCheck className="h-4 w-4 shrink-0 text-[#CCFF00]" />
                    {t.hero.trustLine}
                  </span>
                </div>

                {placeholderNotice && (
                  <div className="border-2 border-[#00F0FF] bg-black/85 px-4 py-3 text-xs leading-relaxed text-slate-100">
                    {t.hero.placeholderHintPrefix}{" "}
                    <code className="bg-[#CCFF00]/20 px-1.5 py-0.5 font-mono text-[#CCFF00]">
                      {DOWNLOAD_URL}
                    </code>
                    . {t.hero.placeholderHintMiddle}{" "}
                    <code className="bg-[#CCFF00]/20 px-1.5 py-0.5 font-mono text-[#CCFF00]">
                      DOWNLOAD_URL
                    </code>{" "}
                    {t.hero.placeholderHintIn}{" "}
                    <code className="bg-white/10 px-1.5 py-0.5 font-mono text-white">
                      src/config/release.ts
                    </code>{" "}
                    {t.hero.placeholderHintSuffix}
                  </div>
                )}
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#CCFF00]">
                    <Zap className="h-4 w-4 text-[#FF00FF]" />
                    <span>{t.hero.countdownTitle}</span>
                  </div>
                  <span className="border border-[#00F0FF]/60 bg-[#00F0FF]/10 px-3 py-1 font-mono text-[11px] font-bold text-[#00F0FF]">
                    {releaseLabel}
                  </span>
                </div>

                <div className="grid grid-cols-4 gap-2 sm:gap-3.5">
                  {[
                    {
                      label: t.hero.countdownUnits.days,
                      value: countdown.days,
                    },
                    {
                      label: t.hero.countdownUnits.hours,
                      value: countdown.hours,
                    },
                    {
                      label: t.hero.countdownUnits.minutes,
                      value: countdown.minutes,
                    },
                    {
                      label: t.hero.countdownUnits.seconds,
                      value: countdown.seconds,
                    },
                  ].map((item, idx) => (
                    <div
                      key={item.label}
                      className={`group relative border-2 bg-[#050505] px-1.5 py-3.5 text-center transition-transform duration-300 hover:-translate-y-1 sm:py-4 ${
                        idx === 3
                          ? "border-[#FF00FF] shadow-[0_0_20px_-4px_rgba(255,0,255,0.6)]"
                          : "border-white/25 hover:border-[#CCFF00]"
                      }`}
                    >
                      <div
                        className={`font-mono text-2xl font-black tabular-nums tracking-tight sm:text-4xl ${
                          idx === 3
                            ? "text-[#FF00FF] chromatic-text"
                            : "chrome-text"
                        }`}
                      >
                        {pad2(item.value)}
                      </div>
                      <div className="mt-1 font-mono text-[10px] font-bold uppercase tracking-widest text-[#CCFF00] sm:text-xs">
                        {item.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-slate-300">
                  <span className="inline-flex items-center gap-1.5 font-mono">
                    <CalendarClock className="h-4 w-4 text-[#CCFF00]" />
                    {t.hero.countdownFoot}
                  </span>
                  <a
                    href="#mode-kamera"
                    className="inline-flex items-center gap-1 bg-[#CCFF00] px-3 py-1 font-mono text-xs font-extrabold uppercase text-black transition-transform hover:scale-105"
                  >
                    <span>{t.hero.peekModes}</span>
                    <ArrowDownRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Telegram Community & Update Channel CTA Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={TELEGRAM_GROUP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[#00F0FF] bg-[#00F0FF]/12 px-4 py-2.5 font-mono text-xs font-extrabold uppercase text-[#00F0FF] shadow-[4px_4px_0_#00F0FF] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#00F0FF] hover:text-black"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.hero.telegramGroupCta}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-[#FF00FF] bg-[#FF00FF]/12 px-4 py-2.5 font-mono text-xs font-extrabold uppercase text-[#FF00FF] shadow-[4px_4px_0_#FF00FF] transition-transform duration-200 hover:-translate-y-0.5 hover:bg-[#FF00FF] hover:text-black"
            >
              <Megaphone className="h-3.5 w-3.5" />
              <span>{t.hero.telegramChannelCta}</span>
              <ExternalLink className="h-3 w-3 opacity-80" />
            </a>
          </div>

          {/* Spiky Feature Callouts */}
          <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs font-bold">
            {t.hero.featurePills.map((pill) => (
              <span
                key={pill}
                className="inline-flex items-center gap-1.5 border border-white/25 bg-[#0A0A0A] px-3 py-1.5 text-slate-100"
              >
                <ThornAccent className="h-3.5 w-3.5 text-[#CCFF00]" />
                {pill}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Warped Liquid Chrome Phone Viewfinder */}
        <div className="relative mx-auto mt-2 w-full max-w-[330px] min-w-0 sm:max-w-[375px] lg:mt-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-8 bg-[radial-gradient(circle_at_35%_35%,rgba(204,255,0,0.32),transparent_55%),radial-gradient(circle_at_70%_65%,rgba(255,0,255,0.28),transparent_55%),radial-gradient(circle_at_50%_50%,rgba(0,240,255,0.22),transparent_65%)]"
          />

          <div className="acid-panel relative rounded-[2.6rem_1.2rem_2.6rem_1.2rem] p-3">
            <div className="absolute -left-3 -top-3 z-30 border-2 border-black bg-[#CCFF00] px-3 py-1 font-mono text-[10px] font-black uppercase tracking-wider text-black shadow-[4px_4px_0_#FF00FF]">
              LIVE_VIEW // 2099
            </div>

            <div className="relative overflow-hidden rounded-[2rem_0.9rem_2rem_0.9rem] border border-white/25 bg-[#030303]">
              <div
                className="relative h-[465px] w-full overflow-hidden transition-transform duration-300 ease-out sm:h-[505px]"
                style={{ transform: `scale(${currentZoom.scale})` }}
              >
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(204,255,0,0.45),transparent_42%),radial-gradient(circle_at_24%_65%,rgba(255,0,255,0.42),transparent_46%),radial-gradient(circle_at_55%_80%,rgba(0,240,255,0.35),transparent_48%),linear-gradient(180deg,#0a0a0a_0%,#000000_100%)]" />
                <div className="amoeba-blob absolute left-7 top-20 h-28 w-28 bg-[radial-gradient(circle,rgba(204,255,0,0.38)_0%,transparent_70%)]" />
                <div className="amoeba-blob absolute right-8 top-32 h-32 w-32 bg-[radial-gradient(circle,rgba(255,0,255,0.38)_0%,transparent_70%)]" />

                <svg
                  viewBox="0 0 400 220"
                  className="absolute bottom-20 left-0 w-full opacity-70"
                  aria-hidden="true"
                >
                  <path
                    d="M0,180 Q75,115 150,155 T295,135 T400,165 L400,220 L0,220 Z"
                    fill="#000000"
                  />
                  <circle cx="275" cy="95" r="26" fill="#CCFF00" opacity="0.8" />
                </svg>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3"
              >
                <div className="border-b border-r border-[#CCFF00]/15" />
                <div className="border-b border-r border-[#CCFF00]/15" />
                <div className="border-b border-[#CCFF00]/15" />
                <div className="border-b border-r border-[#CCFF00]/15" />
                <div className="border-b border-r border-[#CCFF00]/15" />
                <div className="border-b border-[#CCFF00]/15" />
                <div className="border-r border-[#CCFF00]/15" />
                <div className="border-r border-[#CCFF00]/15" />
                <div />
              </div>

              <div className="absolute inset-x-3 top-4 flex items-center justify-between gap-2">
                <div className="border border-[#00F0FF] bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#00F0FF]">
                  4K • 60FPS
                </div>
                <div className="border border-[#FF00FF] bg-black/80 px-2.5 py-0.5 font-mono text-[10px] font-bold text-[#FF00FF]">
                  {activeVfMode === "Cinematic"
                    ? "f/1.8 • BOKEH"
                    : activeVfMode === "Pro"
                      ? "ISO 200 • 1/120s"
                      : "HORIZON 360°"}
                </div>
              </div>

              <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <div className="relative flex h-24 w-24 items-center justify-center border-2 border-[#CCFF00] bg-[#CCFF00]/[0.06] shadow-[0_0_20px_rgba(204,255,0,0.45)]">
                  <SpikyStar className="h-4 w-4 text-[#CCFF00]" />
                  <span className="absolute -bottom-5 bg-black/90 px-1.5 font-mono text-[9px] font-bold tracking-wider text-[#CCFF00]">
                    AF TRACK • 0.0°
                  </span>
                </div>
              </div>

              <div className="chrome-filter-panel absolute inset-x-2.5 bottom-2.5 rounded-[1.4rem_0.5rem_1.4rem_0.5rem] border border-white/30 bg-black/75 p-3">
                <div className="mb-2.5 flex items-center justify-center gap-1.5">
                  {ZOOM_SCALES.map((z, idx) => (
                    <button
                      key={z.label}
                      type="button"
                      onClick={() => setZoomIndex(idx)}
                      className={`rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold transition-all ${
                        zoomIndex === idx
                          ? "bg-[#CCFF00] text-black shadow-[0_0_14px_#CCFF00]"
                          : "border border-white/25 bg-black/60 text-white hover:border-[#00F0FF]"
                      }`}
                    >
                      {z.label}
                    </button>
                  ))}
                </div>

                <div className="no-scrollbar mb-3 flex items-center gap-1.5 overflow-x-auto px-1 py-0.5">
                  {VIEWFINDER_MODES.map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setActiveVfMode(m)}
                      className={`shrink-0 px-2.5 py-1 font-mono text-[11px] font-bold uppercase transition-all ${
                        activeVfMode === m
                          ? "bg-[#FF00FF] text-black"
                          : "text-slate-300 hover:text-[#CCFF00]"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <div className="flex items-center justify-between px-3">
                  <div className="amoeba-blob h-9 w-9 border border-[#00F0FF] bg-gradient-to-br from-[#CCFF00]/40 to-[#FF00FF]/40" />
                  <button
                    type="button"
                    aria-label={t.hero.shutterAria}
                    onClick={() =>
                      setZoomIndex((prev) => (prev + 1) % ZOOM_SCALES.length)
                    }
                    className="chrome-surface flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#CCFF00] p-1 transition-transform active:scale-95"
                  >
                    <span className="h-full w-full rounded-full bg-[#CCFF00] shadow-[0_0_20px_#CCFF00]" />
                  </button>
                  <div
                    title={`${t.hero.lensTitlePrefix} ${currentZoomHint}`}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-black/80 text-[#00F0FF]"
                  >
                    <RefreshCw className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
