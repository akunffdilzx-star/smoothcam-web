"use client";

import {
  Aperture,
  ArrowUp,
  ExternalLink,
  Heart,
  Megaphone,
  Send,
  Sparkles,
  Users,
} from "lucide-react";
import { SpikyStar } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";
import {
  APP_INFO,
  RELEASE_DISPLAY_DATE,
  TELEGRAM_CHANNEL_URL,
  TELEGRAM_GROUP_URL,
} from "@/config/release";
import { OFFICIAL_CREDITS } from "@/data/smoothcam";

export default function FooterSection() {
  const { locale, t } = useLanguage();

  return (
    <footer
      id="tentang"
      className="cv-auto mx-auto w-full max-w-7xl px-4 pb-12 pt-12 sm:px-6 sm:pb-16 sm:pt-16"
    >
      <div className="acid-panel amoeba-card p-6 sm:p-9">
        <div className="mb-7 flex flex-col justify-between gap-4 border-b-2 border-[#FF00FF]/40 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-2 border-2 border-[#CCFF00] bg-black px-3 py-1 font-mono text-xs font-extrabold uppercase text-[#CCFF00]">
              <Users className="h-3.5 w-3.5" />
              {t.footer.badge}
            </span>
            <h2 className="mt-3 font-display text-2xl font-black uppercase italic tracking-tight text-white chromatic-text sm:text-4xl">
              {t.footer.title}
            </h2>
          </div>
          <p className="max-w-md border-l-2 border-[#00F0FF] pl-3 text-xs leading-relaxed text-slate-300 sm:text-sm">
            {t.footer.subtitle}
          </p>
        </div>

        {/* Telegram Community & Updates Strip */}
        <div className="mb-7 border-2 border-[#00F0FF] bg-[#040404] p-4 shadow-[5px_5px_0_#FF00FF] sm:p-5">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#00F0FF]">
              {t.footer.communityLabel}
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#CCFF00] bg-[#CCFF00] px-4 py-2 font-mono text-xs font-black uppercase text-black transition-transform hover:-translate-y-0.5"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{t.footer.joinGroup}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border-2 border-[#FF00FF] bg-black px-4 py-2 font-mono text-xs font-black uppercase text-[#FF00FF] transition-colors hover:bg-[#FF00FF] hover:text-black"
              >
                <Megaphone className="h-3.5 w-3.5" />
                <span>{t.footer.joinChannel}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Official Credits */}
        <div className="grid gap-4 md:grid-cols-3">
          {OFFICIAL_CREDITS.map((group, idx) => (
            <div
              key={group.role}
              className={`border-2 bg-[#050505] p-5 ${
                idx === 0
                  ? "border-[#CCFF00] shadow-[5px_5px_0_#CCFF00]"
                  : idx === 1
                    ? "border-[#FF00FF] shadow-[5px_5px_0_#FF00FF]"
                    : "border-[#00F0FF] shadow-[5px_5px_0_#00F0FF]"
              }`}
            >
              <div className="mb-3 flex items-center gap-2 font-mono text-xs font-extrabold uppercase tracking-wider text-[#CCFF00]">
                {group.highlight ? (
                  <Sparkles className="h-3.5 w-3.5 text-[#CCFF00]" />
                ) : (
                  <Heart className="h-3.5 w-3.5 text-[#FF00FF]" />
                )}
                <span>{t.footer.creditRoles[idx] ?? group.role}</span>
                <SpikyStar className="ml-auto h-3.5 w-3.5 text-white/60" />
              </div>
              <div className="flex flex-wrap gap-2">
                {group.names.map((person) => (
                  <span
                    key={person}
                    className="border border-white/25 bg-black px-3 py-1.5 font-mono text-sm font-bold text-white"
                  >
                    {person}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/20 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 items-center justify-center border border-[#CCFF00] bg-black text-[#CCFF00]">
              <Aperture className="h-4 w-4" />
            </span>
            <div>
              <div className="font-display text-sm font-extrabold uppercase text-white">
                {APP_INFO.fullName}
              </div>
              <div className="font-mono text-[11px] text-slate-300">
                {APP_INFO.platform[locale]} • {t.footer.estWord}{" "}
                {APP_INFO.apkSize} • {t.footer.releaseWord}{" "}
                {RELEASE_DISPLAY_DATE[locale]}
              </div>
            </div>
          </div>

          <a
            href="#top"
            className="chrome-button inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs font-black uppercase text-black"
          >
            <ArrowUp className="h-3.5 w-3.5 text-black" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
