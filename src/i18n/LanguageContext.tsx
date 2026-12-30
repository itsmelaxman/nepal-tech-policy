"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { safeGetStorage, safeSetStorage } from "@/lib/security";
import { en } from "./en";
import { ne } from "./ne";
import type { Locale, Translations } from "./types";

interface LanguageContextValue {
  locale: Locale;
  t: Translations;
  setLocale: (locale: Locale) => void;
}

const STORAGE_KEY = "ntp-locale";
const DICTIONARIES: Record<Locale, Translations> = { en, ne };

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("en");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const saved = safeGetStorage(STORAGE_KEY);
    if (saved === "en" || saved === "ne") {
      setLocaleState(saved);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.lang = locale;
    safeSetStorage(STORAGE_KEY, locale);
  }, [locale, hydrated]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
  };

  return (
    <LanguageContext.Provider
      value={{
        locale,
        t: DICTIONARIES[locale],
        setLocale,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return ctx;
}
