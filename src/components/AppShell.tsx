"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";
import toast from "react-hot-toast";
import policiesData from "@/data/govtech-policies.json";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePolicyFilter } from "./PolicyFilterContext";
import { SiteFooter } from "./SiteFooter";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { locale, t, setLocale } = useLanguage();
  const { selectedTopic, setSelectedTopic } = usePolicyFilter();
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const isSecurityPage = pathname.startsWith("/security-accessibility");

  const handleSelectTopic = (topicSlug: string) => {
    setSelectedTopic(topicSlug);
    if (isSecurityPage) {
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
        className={`gpt-sidebar ${sidebarOpen ? "" : "gpt-sidebar-hidden"}`}
        aria-label="Policy subjects sidebar"
      >
        <div className="gpt-sidebar-top">
          <Link
            href="/"
            className="gpt-brand"
            onClick={() => handleSelectTopic("all")}
          >
            <span className="brand-dot" aria-hidden="true" />
            <span>{t.common.siteName}</span>
          </Link>

          <button
            type="button"
            className="icon-btn"
            aria-label={t.common.toggleSidebar}
            onClick={() => setSidebarOpen(false)}
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="16" rx="2" />
              <path d="M9 4v16" />
            </svg>
          </button>
        </div>

        <button
          type="button"
          className="sidebar-item-btn"
          aria-current={!isSecurityPage && selectedTopic === "all" ? "true" : undefined}
          onClick={() => handleSelectTopic("all")}
        >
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
                    !isSecurityPage && selectedTopic === topic.slug ? "true" : undefined
                  }
                  onClick={() => handleSelectTopic(topic.slug)}
                >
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
            className="sidebar-item-btn"
            aria-current={isSecurityPage ? "page" : undefined}
          >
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
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="4" width="18" height="16" rx="2" />
                  <path d="M9 4v16" />
                </svg>
              </button>
            )}
            <span className="gpt-topbar-title">{t.common.siteName}</span>
          </div>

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
    </div>
  );
}
