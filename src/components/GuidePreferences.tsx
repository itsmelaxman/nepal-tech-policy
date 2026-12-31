"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { safeGetStorage, safeSetStorage } from "@/lib/security";
import { useLanguage } from "@/i18n/LanguageContext";
import { tools } from "@/i18n/tools";

export function GuidePreferences() {
  const { locale } = useLanguage();
  const [dark, setDark] = useState(false);
  const [offline, setOffline] = useState(false);
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      const theme = safeGetStorage("ntp-theme");
      setDark(theme ? theme === "dark" : system.matches);
      setOffline(!navigator.onLine);
    };
    sync();
    system.addEventListener("change", sync);
    // Offline, use saved HTML instead of requesting a server component payload.
    const offlineLink = (event: MouseEvent) => {
      if (navigator.onLine || !(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      if (link?.origin === location.origin && link.pathname !== location.pathname) {
        event.preventDefault();
        event.stopPropagation();
        location.assign(link.href);
      }
    };
    document.addEventListener("click", offlineLink, true);
    window.addEventListener("online", sync);
    window.addEventListener("offline", sync);
    if (process.env.NODE_ENV === "production" && "serviceWorker" in navigator) {
      const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";
      navigator.serviceWorker.register(base + "/sw.js").catch(() => undefined);
    }
    return () => {
      system.removeEventListener("change", sync);
      document.removeEventListener("click", offlineLink, true);
      window.removeEventListener("online", sync);
      window.removeEventListener("offline", sync);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);
  const Icon = dark ? Sun : Moon;
  return <>
    {offline && <span role="status" className="offline-note">{tools[locale].offline}</span>}
    <button className="icon-btn" aria-label={dark ? tools[locale].light : tools[locale].dark} onClick={() => {
      safeSetStorage("ntp-theme", dark ? "light" : "dark");
      setDark(!dark);
    }}><Icon size={18}/></button>
  </>;
}
