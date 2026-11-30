"use client";

import { useState } from "react";
import { Aperture, Globe, Menu, X } from "lucide-react";
import { SpikyStar } from "@/components/AcidAccents";
import { useLanguage } from "@/components/LanguageProvider";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();

  const navLinks = [
    { href: "#ringkasan", label: t.nav.summary },
    { href: "#mode-kamera", label: t.nav.modes },
    { href: "#keunggulan", label: t.nav.auditUx },
    { href: "#stabilisasi", label: t.nav.horizon },
    { href: "#tentang", label: t.nav.credits },
  ];

  return (
    <header className="sticky top-2 z-50 mx-auto w-full max-w-7xl px-3 sm:top-4 sm:px-6">
      <nav
        aria-label="Main navigation"
        className="acid-panel acid-nav-blur rounded-[1.5rem_0.5rem_1.5rem_0.5rem] px-3 py-2.5 sm:px-6"
      >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand */}
          <a
            href="#top"
            className="group flex min-w-0 shrink items-center gap-1.5 text-white focus:outline-none sm:gap-2.5"
          >
            <span className="glitch-hover flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[#CCFF00] bg-black text-[#CCFF00] shadow-[0_0_16px_rgba(204,255,0,0.45)] sm:h-9 sm:w-9 sm:rounded-xl">
              <Aperture className="h-4 w-4 sm:h-5 sm:w-5" />
            </span>
            <span className="flex min-w-0 items-center gap-1 sm:gap-2">
              <span className="truncate font-display text-[11px] font-extrabold uppercase italic tracking-[-0.04em] text-white chromatic-text min-[400px]:text-xs sm:text-lg">
                SMOOTHCAM
              </span>
              <span className="shrink-0 rounded-sm border border-[#FF00FF] bg-[#FF00FF]/15 px-1 py-0.5 font-mono text-[9px] font-bold text-[#FF00FF] sm:px-1.5 sm:text-[10px]">
                v5.0
              </span>
            </span>
          </a>

          {/* Desktop links */}
          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map((item, idx) => (
              <li key={item.href} className="flex items-center">
                <a
                  href={item.href}
                  className="px-2.5 py-1.5 font-mono text-xs font-bold tracking-wider text-slate-200 transition-all hover:bg-[#CCFF00] hover:text-black"
                >
                  {item.label}
                </a>
                {idx < navLinks.length - 1 && (
                  <SpikyStar className="h-2.5 w-2.5 text-[#FF00FF]/70" />
                )}
              </li>
            ))}
          </ul>

          {/* Language Switcher + Chrome CTA + Mobile Menu */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* ID / EN Switcher */}
            <div
              role="group"
              aria-label="Language switcher"
              className="inline-flex items-center border border-[#00F0FF]/70 bg-black p-0.5 font-mono text-[10px] font-extrabold"
            >
              <Globe className="mx-1 hidden h-3 w-3 text-[#00F0FF] sm:block" />
              <button
                type="button"
                onClick={() => setLocale("id")}
                className={`px-2 py-1 transition-colors ${
                  locale === "id"
                    ? "bg-[#CCFF00] text-black"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                ID
              </button>
              <button
                type="button"
                onClick={() => setLocale("en")}
                className={`px-2 py-1 transition-colors ${
                  locale === "en"
                    ? "bg-[#CCFF00] text-black"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                EN
              </button>
            </div>

            <a
              href="#rilis"
              className="chrome-button hidden rounded-full px-4 py-1.5 font-display text-xs font-black uppercase tracking-wide text-black sm:inline-flex"
            >
              <span>{t.nav.releaseStatus}</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              className="inline-flex h-8 w-8 items-center justify-center border border-[#CCFF00]/60 bg-black text-[#CCFF00] transition-colors hover:bg-[#CCFF00] hover:text-black sm:h-9 sm:w-9 lg:hidden"
            >
              {mobileOpen ? (
                <X className="h-4 w-4 sm:h-5 sm:w-5" />
              ) : (
                <Menu className="h-4 w-4 sm:h-5 sm:w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile dropdown */}
        {mobileOpen && (
          <div className="mt-3 border-t border-[#CCFF00]/30 pt-3 lg:hidden">
            <ul className="grid grid-cols-2 gap-1.5">
              {navLinks.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block border border-white/15 bg-black/70 px-3 py-2 font-mono text-xs font-bold text-white transition-colors hover:border-[#CCFF00] hover:bg-[#CCFF00] hover:text-black"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}
