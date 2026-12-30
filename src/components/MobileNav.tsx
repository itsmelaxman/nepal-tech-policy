"use client";

import { Accessibility, House, LayoutGrid, Search } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/i18n/LanguageContext";

interface MobileNavProps {
  topicsOpen: boolean;
  openTopics: () => void;
  settingsOpen: boolean;
  openSettings: () => void;
}

export function MobileNav({ topicsOpen, openTopics, settingsOpen, openSettings }: MobileNavProps) {
  const { t } = useLanguage();
  const home = usePathname() === "/";

  return (
    <nav className="mobile-nav" aria-label={t.nav.navigation}>
      <Link href="/" aria-current={home ? "page" : undefined}
        onClick={() => { if (home) window.scrollTo({ top: 0 }); }}>
        <House aria-hidden="true" />
        {t.nav.home}
      </Link>
      <Link href="/#policy-search-input" onClick={(event) => {
        const input = document.getElementById("policy-search-input");
        if (input) {
          event.preventDefault();
          input.focus({ preventScroll: true });
          input.scrollIntoView({ block: "center" });
        }
      }}>
        <Search aria-hidden="true" />
        {t.nav.search}
      </Link>
      <button type="button" aria-controls="topic-drawer" aria-expanded={topicsOpen} onClick={openTopics}>
        <LayoutGrid aria-hidden="true" />
        {t.nav.topics}
      </button>
      <button type="button" aria-haspopup="dialog" aria-expanded={settingsOpen}
        aria-label={t.a11y.floatingLabel} onClick={openSettings}>
        <Accessibility aria-hidden="true" />
        {t.nav.settings}
      </button>
    </nav>
  );
}
