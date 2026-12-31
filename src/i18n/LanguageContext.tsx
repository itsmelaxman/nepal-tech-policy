"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { safeGetStorage, safeSetStorage } from "@/lib/security";
import { usePathname, useRouter } from "next/navigation";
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
  const pathname = usePathname();
  const router = useRouter();
  const [preference, setLocaleState] = useState<Locale>("en");
  const documentRoute = /^\/(ne\/)?documents\//.test(pathname);
  const locale = documentRoute ? (pathname.startsWith("/ne/") ? "ne" : "en") : preference;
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
    safeSetStorage(STORAGE_KEY, preference);
  }, [locale, preference, hydrated]);

  const setLocale = (next: Locale) => {
    setLocaleState(next);
    if (documentRoute) {
      const path = pathname.replace(/^\/ne\//, "/");
      router.replace(next === "ne" ? "/ne" + path : path, { scroll: false });
    }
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
