"use client";

import { ArrowUp, ExternalLink, Megaphone, Send } from "lucide-react";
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
      className="cv-auto mt-16 border-t border-[var(--footer-border)] bg-[var(--footer-bg)] text-[var(--footer-fg)] transition-colors duration-300"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-8 sm:py-20">
        {/* 4-Column Superdesign Editorial Footer */}
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Col 1: Brand Summary */}
          <div className="space-y-4">
            <div className="font-display text-2xl font-bold uppercase tracking-[-0.04em]">
              SMOOTHCAM
            </div>
            <p className="text-sm font-light leading-relaxed text-[var(--footer-muted)]">
              {t.footer.subtitle}
            </p>
            <div className="font-mono text-xs text-[var(--footer-muted)]">
              {APP_INFO.platform[locale]} • {t.footer.estWord}{" "}
              {APP_INFO.apkSize}
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="space-y-3">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--footer-muted)]">
              {locale === "id" ? "Navigasi" : "Navigation"}
            </div>
            <ul className="space-y-2 text-sm text-[var(--footer-muted)]">
              {[
                { href: "#top", label: "SMOOTHCAM v5.0" },
                { href: "#rilis", label: t.nav.releaseStatus },
                { href: "#ringkasan", label: t.nav.summary },
                { href: "#mode-kamera", label: t.nav.modes },
                { href: "#keunggulan", label: t.nav.auditUx },
              ].map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[var(--footer-fg)]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Official Credits */}
          <div className="space-y-4">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--footer-muted)]">
              {t.footer.badge}
            </div>
            <div className="space-y-3">
              {OFFICIAL_CREDITS.map((group, idx) => (
                <div key={group.role}>
                  <div className="text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--footer-muted)]">
                    {t.footer.creditRoles[idx] ?? group.role}
                  </div>
                  <div className="mt-1 flex flex-wrap gap-1.5 font-mono text-xs text-[var(--footer-fg)]">
                    {group.names.map((person, pIdx) => (
                      <span key={person}>
                        {person}
                        {pIdx < group.names.length - 1 ? " •" : ""}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Col 4: Telegram & Release Info */}
          <div className="space-y-4">
            <div className="text-[11px] font-medium uppercase tracking-[0.2em] text-[var(--footer-muted)]">
              {t.footer.communityLabel}
            </div>
            <div className="flex flex-col gap-2.5">
              <a
                href={TELEGRAM_GROUP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between border border-white/15 px-3.5 py-2.5 text-xs font-medium text-[var(--footer-fg)] transition-colors hover:border-white/50 hover:bg-white/5"
              >
                <span className="inline-flex items-center gap-2">
                  <Send className="h-3.5 w-3.5" />
                  <span>{t.footer.joinGroup}</span>
                </span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-between border border-white/15 px-3.5 py-2.5 text-xs font-medium text-[var(--footer-fg)] transition-colors hover:border-white/50 hover:bg-white/5"
              >
                <span className="inline-flex items-center gap-2">
                  <Megaphone className="h-3.5 w-3.5" />
                  <span>{t.footer.joinChannel}</span>
                </span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </div>
            <div className="font-mono text-[11px] text-[var(--footer-muted)]">
              {t.footer.releaseWord}: {RELEASE_DISPLAY_DATE[locale]}
            </div>
          </div>
        </div>

        {/* Bottom Hairline Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--footer-border)] pt-6 text-xs text-[var(--footer-muted)] sm:flex-row sm:items-center">
          <span>
            © 2026 {APP_INFO.fullName} — EllioWz &amp; AmiaXf
          </span>
          <a
            href="#top"
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[var(--footer-fg)] transition-colors hover:bg-white hover:text-black"
          >
            <ArrowUp className="h-3.5 w-3.5" />
            <span>{t.footer.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
