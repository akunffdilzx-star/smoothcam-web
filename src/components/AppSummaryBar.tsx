"use client";

import { Cpu, HardDriveDownload, Smartphone, Sparkles } from "lucide-react";
import { SpikyStar } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";

const ICONS = [Sparkles, Smartphone, HardDriveDownload, Cpu];

export default function AppSummaryBar() {
  const { t } = useLanguage();

  return (
    <section
      id="ringkasan"
      className="cv-auto relative mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14"
    >
      <div className="acid-panel amoeba-card p-5 sm:p-8">
        <div className="mb-7 flex flex-col justify-between gap-4 border-b-2 border-[#CCFF00]/30 pb-6 md:flex-row md:items-end">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#FF00FF] px-3 py-1 font-mono text-xs font-black uppercase tracking-widest text-black">
              <SpikyStar className="h-3.5 w-3.5 text-black" />
              {t.summary.badge}
            </div>
            <h2 className="mt-3 font-display text-2xl font-black uppercase italic tracking-[-0.04em] text-white chromatic-text sm:text-4xl">
              {t.summary.title}
            </h2>
          </div>
          <p className="max-w-lg border-l-2 border-[#CCFF00] pl-3.5 text-sm leading-relaxed text-slate-300">
            {t.summary.subtitle}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {t.summary.cards.map((card, index) => {
            const Icon = ICONS[index] ?? Sparkles;
            const accentColors = [
              "border-[#CCFF00] shadow-[5px_5px_0_#CCFF00]",
              "border-[#FF00FF] shadow-[5px_5px_0_#FF00FF]",
              "border-[#00F0FF] shadow-[5px_5px_0_#00F0FF]",
              "border-white shadow-[5px_5px_0_#CCFF00]",
            ];
            return (
              <div
                key={card.label}
                className={`min-w-0 border-2 bg-[#060606] p-4 transition-transform duration-300 hover:-translate-y-1 sm:p-5 ${
                  index % 2 === 1 ? "lg:translate-y-3" : ""
                } ${accentColors[index % accentColors.length]}`}
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-400">
                    {card.label}
                  </span>
                  <span className="glitch-hover flex h-8 w-8 shrink-0 items-center justify-center border border-white/25 bg-black text-[#CCFF00]">
                    <Icon className="h-4 w-4" />
                  </span>
                </div>
                <div className="chrome-text font-display text-base font-black uppercase tracking-[-0.02em] break-words xl:text-lg">
                  {card.value}
                </div>
                <div className="mt-1 font-mono text-xs text-slate-300">
                  {card.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
