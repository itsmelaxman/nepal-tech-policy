"use client";

import { GuidePreferences } from "./GuidePreferences";
import { MobileNav } from "./MobileNav";
import { FloatingAccessibilityModal } from "./FloatingAccessibilityModal";
import { TopicIcon } from "./TopicIcon";
import { BookOpen, ShieldCheck, PanelLeftClose, PanelLeftOpen } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import policiesData from "@/data/policies.json";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePolicyFilter } from "./PolicyFilterContext";
import { SiteFooter } from "./SiteFooter";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t, setLocale } = useLanguage();
  const { selectedTopic, setSelectedTopic } = usePolicyFilter();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 860px)");
    const syncSidebar = () => setSidebarOpen(!mobile.matches);
    syncSidebar();
    mobile.addEventListener("change", syncSidebar);
    return () => mobile.removeEventListener("change", syncSidebar);
  }, []);

  const isSecurityPage = pathname.startsWith("/security-accessibility");

  const handleSelectTopic = (topicSlug: string) => {
    setSelectedTopic(topicSlug);
    if (pathname !== "/") {
      router.push("/");
    }
    if (typeof window !== "undefined" && window.innerWidth <= 860) {
      setSidebarOpen(false);
    }
  };

  return (
    <div className="gpt-shell">
      {sidebarOpen && (
        <div
          className="drawer-backdrop"
          role="presentation"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        id="topic-drawer"
        inert={!sidebarOpen}
        className={`gpt-sidebar ${sidebarOpen ? "" : "gpt-sidebar-hidden"}`}
        aria-label={t.nav.subjectsHeading}
      >
        <div className="gpt-sidebar-top">
          <Link
            href="/"
            className="gpt-brand"
            onClick={() => handleSelectTopic("all")}
          >
            <BookOpen className="brand-mark" aria-hidden="true" />
            <span>{t.common.siteName}</span>
          </Link>

          <button
            type="button"
            className="icon-btn"
            aria-label={t.common.toggleSidebar}
            onClick={() => setSidebarOpen(false)}
          >
            <PanelLeftClose size={18} aria-hidden="true" />
          </button>
        </div>

        <button
          type="button"
          className="sidebar-item-btn"
          aria-current={pathname === "/" && selectedTopic === "all" ? "true" : undefined}
          onClick={() => handleSelectTopic("all")}
        >
          <TopicIcon topic="all" />
          <span>{t.nav.allPolicies}</span>
        </button>

        <nav className="gpt-sidebar-scroll" aria-label={t.nav.subjectsHeading}>
          <p className="sidebar-section-label">{t.nav.subjectsHeading}</p>
          <ul className="sidebar-nav-list">
            {policiesData.topics.map((topic) => (
              <li key={topic.slug}>
                <button
                  type="button"
                  className="sidebar-item-btn"
                  aria-current={
                    pathname === "/" && selectedTopic === topic.slug ? "true" : undefined
                  }
                  onClick={() => handleSelectTopic(topic.slug)}
                >
                  <TopicIcon topic={topic.slug} />
                  <span>{locale === "ne" ? topic.ne : topic.en}</span>
                  <span className="sidebar-count">{topic.count}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div style={{ paddingTop: "0.25rem" }}>
          <Link
            href="/security-accessibility/"
            onClick={() => { if (window.innerWidth <= 860) setSidebarOpen(false); }}
            className="sidebar-item-btn"
            aria-current={isSecurityPage ? "page" : undefined}
          >
            <ShieldCheck size={17} aria-hidden="true" />
            <span>{t.nav.securityA11y}</span>
          </Link>
        </div>
      </aside>

      <div className={`gpt-main-col ${sidebarOpen ? "" : "gpt-main-col-expanded"}`}>
        <header className="gpt-topbar">
          <div className="gpt-topbar-left">
            {!sidebarOpen && (
              <button
                type="button"
                className="icon-btn"
                aria-label={t.common.toggleSidebar}
                onClick={() => setSidebarOpen(true)}
              >
                <PanelLeftOpen size={20} aria-hidden="true" />
              </button>
            )}
            {!sidebarOpen && <BookOpen className="brand-mark" aria-hidden="true" />}
            <span className="gpt-topbar-title">{t.common.siteName}</span>
          </div>

          <GuidePreferences />
          <div className="lang-switch" role="group" aria-label={t.common.languageLabel}>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "en"}
              onClick={() => {
                if (locale !== "en") {
                  setLocale("en");
                  toast.success("Language switched to English");
                }
              }}
            >
              EN
            </button>
            <button
              type="button"
              className="lang-btn"
              aria-pressed={locale === "ne"}
              onClick={() => {
                if (locale !== "ne") {
                  setLocale("ne");
                  toast.success("भाषा नेपालीमा परिवर्तन गरियो");
                }
              }}
            >
              नेपाली
            </button>
          </div>
        </header>

        <main id="main-content" tabIndex={-1} className="gpt-content-wrap">
          {children}
        </main>

        <SiteFooter />
      </div>
      <MobileNav
        topicsOpen={sidebarOpen}
        openTopics={() => setSidebarOpen(true)}
        settingsOpen={settingsOpen}
        openSettings={() => setSettingsOpen(true)}
      />
      <FloatingAccessibilityModal open={settingsOpen} setOpen={setSettingsOpen} />
    </div>
  );
}
