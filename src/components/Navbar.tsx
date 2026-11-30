"use client";

import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { useTheme } from "@/components/ThemeProvider";

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { locale, setLocale, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { href: "#rilis", label: locale === "id" ? "RILIS" : "RELEASE" },
    { href: "#ringkasan", label: t.nav.summary },
    { href: "#mode-kamera", label: t.nav.modes },
    { href: "#keunggulan", label: t.nav.auditUx },
    { href: "#tentang", label: t.nav.credits },
  ];

  return (
    <header className="swiss-nav sticky top-0 z-50 w-full transition-colors duration-300">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:h-20 sm:px-8"
      >
        {/* Brand */}
        <a
          href="#top"
          className="group flex shrink-0 items-baseline gap-2 text-[var(--fg)] focus:outline-none"
        >
          <span className="font-display text-base font-bold uppercase tracking-[-0.04em] sm:text-xl">
            SMOOTHCAM
          </span>
          <span className="font-mono text-[11px] font-medium text-[var(--fg-muted)]">
            v5.0
          </span>
        </a>

        {/* Desktop Links (14px uppercase Satoshi, 120ms hover transition) */}
        <ul className="hidden items-center gap-7 lg:flex">
          {navLinks.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[13px] font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors duration-120 hover:text-[var(--fg-muted)]"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Controls: Theme Toggle (Light default / Dark) + ID|EN + Pill CTA */}
        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5">
          {/* Light / Dark Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "light"
                ? locale === "id"
                  ? "Aktifkan mode gelap"
                  : "Switch to dark mode"
                : locale === "id"
                  ? "Aktifkan mode terang"
                  : "Switch to light mode"
            }
            className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3 text-[11px] font-medium uppercase tracking-wider text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)]"
          >
            {theme === "light" ? (
              <Moon className="h-3.5 w-3.5" />
            ) : (
              <Sun className="h-3.5 w-3.5" />
            )}
            <span className="hidden sm:inline">
              {theme === "light" ? "DARK" : "LIGHT"}
            </span>
          </button>

          {/* ID | EN Switcher */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex h-9 items-center rounded-full border border-[var(--border-hairline)] p-0.5 text-[11px] font-medium uppercase tracking-wider"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              className={`rounded-full px-2.5 py-1 transition-colors duration-150 ${
                locale === "id"
                  ? "bg-[var(--fg)] text-[var(--bg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              className={`rounded-full px-2.5 py-1 transition-colors duration-150 ${
                locale === "en"
                  ? "bg-[var(--fg)] text-[var(--bg)]"
                  : "text-[var(--fg-muted)] hover:text-[var(--fg)]"
              }`}
            >
              EN
            </button>
          </div>

          {/* Pill CTA */}
          <a
            href="#rilis"
            className="hidden h-9 items-center rounded-full border border-[var(--border-strong)] px-5 text-[12px] font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors duration-200 hover:bg-[var(--fg)] hover:text-[var(--bg)] sm:inline-flex"
          >
            {t.nav.releaseStatus}
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--fg)] transition-colors hover:bg-[var(--fg)] hover:text-[var(--bg)] lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-[var(--border-hairline)] bg-[var(--bg)] px-4 py-4 lg:hidden">
          <ul className="flex flex-col gap-1">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-2.5 text-sm font-medium uppercase tracking-[0.08em] text-[var(--fg)] transition-colors hover:text-[var(--fg-muted)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
}
