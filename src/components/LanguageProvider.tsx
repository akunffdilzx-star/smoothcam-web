"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";
import { TRANSLATIONS, type Locale, type TranslationDictionary } from "@/data/i18n";

const STORAGE_KEY = "smoothcam_locale";
const LOCALE_EVENT = "smoothcam-locale-change";

const INDONESIA_TIMEZONES = new Set([
  "Asia/Jakarta",
  "Asia/Pontianak",
  "Asia/Makassar",
  "Asia/Jayapura",
]);

function detectBrowserLocale(): Locale {
  if (typeof window === "undefined") return "id";

  // 1. Explicit URL query (?lang=en or ?lang=id)
  const urlLang = new URLSearchParams(window.location.search).get("lang");
  if (urlLang === "id" || urlLang === "en") {
    return urlLang;
  }

  // 2. Manual user preference stored in localStorage
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "id" || saved === "en") {
      return saved;
    }
  } catch {
    // Ignore storage restriction errors
  }

  // 3. Auto-detect Indonesia via browser language(s) or IANA timezone
  const langs = [
    ...(navigator.languages ?? []),
    navigator.language ?? "",
  ].map((l) => l.toLowerCase());

  const hasIndonesianLang = langs.some(
    (l) => l === "id" || l.startsWith("id-") || l === "in" || l.startsWith("in-") || l.endsWith("-id")
  );

  let isIndonesianTz = false;
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    isIndonesianTz = INDONESIA_TIMEZONES.has(tz);
  } catch {
    isIndonesianTz = false;
  }

  return hasIndonesianLang || isIndonesianTz ? "id" : "en";
}

function subscribeLocale(callback: () => void) {
  window.addEventListener("popstate", callback);
  window.addEventListener("storage", callback);
  window.addEventListener(LOCALE_EVENT, callback);
  return () => {
    window.removeEventListener("popstate", callback);
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCALE_EVENT, callback);
  };
}

function getLocaleSnapshot(): Locale {
  return detectBrowserLocale();
}

function getLocaleServerSnapshot(): Locale {
  return "id";
}

interface LanguageContextValue {
  locale: Locale;
  setLocale: (next: Locale) => void;
  t: TranslationDictionary;
}

const LanguageContext = createContext<LanguageContextValue>({
  locale: "id",
  setLocale: () => {},
  t: TRANSLATIONS.id,
});

export function LanguageProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getLocaleSnapshot,
    getLocaleServerSnapshot
  );

  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      setLocale: (next: Locale) => {
        try {
          window.localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage error
        }
        const url = new URL(window.location.href);
        if (url.searchParams.has("lang")) {
          url.searchParams.set("lang", next);
          window.history.replaceState({}, "", url.toString());
        }
        window.dispatchEvent(new Event(LOCALE_EVENT));
      },
      t: TRANSLATIONS[locale],
    }),
    [locale]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
