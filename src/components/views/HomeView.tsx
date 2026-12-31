"use client";

import { reviewFor } from "@/lib/reviews";
import Link from "next/link";
import { searchMatcher, documentPath } from "@/lib/catalog";
import { useLibrary } from "@/hooks/useLibrary";
import { useSearchState } from "@/hooks/useSearchState";
import { SaveButton } from "../policy/SaveButton";
import { LibraryBar, type View } from "../policy/LibraryBar";
import { tools } from "@/i18n/tools";
import { TopicIcon } from "../TopicIcon";
import { Search, X, RotateCcw, ChevronDown, ChevronRight } from "lucide-react";
import { useMemo, useRef, useState } from "react";
import { GuideSelect, type SelectOption } from "../GuideSelect";
import toast from "react-hot-toast";
import policiesData from "@/data/policies.json";
import { sanitizeSearchQuery } from "@/lib/security";
import { useLanguage } from "@/i18n/LanguageContext";

import { PolicyActions } from "../PolicyActions";

const STATUS_GROUPS: Record<string, string> = {
  in_force: "now",
  approved: "now",
  passed: "now",
  published: "now",
  bill: "new",
  draft: "new",
  review: "new",
  progress: "new",
  announced: "new",
  superseded: "old",
  lapsed: "old",
};

const PAGE_SIZE = 20;

export function HomeView() {
  const { locale, t } = useLanguage();
  const { selectedTopic, setSelectedTopic, query, setQuery, statusGroup, setStatusGroup, page, setPage } = useSearchState();
  const { saved, recent, toggle, clear } = useLibrary();
  const [view, setView] = useState<View>("all");
  const searchRef = useRef<HTMLInputElement>(null);
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);

  const resultsRef = useRef<HTMLDivElement>(null);
  function changePage(next: number) {
    setPage(next);
    requestAnimationFrame(() => {
      resultsRef.current?.focus({ preventScroll: true });
      resultsRef.current?.scrollIntoView({ block: "start" });
    });
  }

  const topicMap = useMemo(() => {
    return new Map(
      policiesData.topics.map((tp) => [tp.slug, locale === "ne" ? tp.ne : tp.en])
    );
  }, [locale]);

  const subjectOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t.common.allSubjects },
      ...policiesData.topics.map((tp) => ({
        value: tp.slug,
        label: `${locale === "ne" ? tp.ne : tp.en} (${tp.count})`,
      })),
    ],
    [locale, t.common.allSubjects]
  );

  const statusOptions: SelectOption[] = useMemo(
    () => [
      { value: "all", label: t.common.allStatuses },
      { value: "now", label: t.workspace.statusNow },
      { value: "new", label: t.workspace.statusNew },
      { value: "old", label: t.workspace.statusOld },
    ],
    [t.common.allStatuses, t.workspace.statusNew, t.workspace.statusNow, t.workspace.statusOld]
  );

  const filtered = useMemo(() => {
    const matches = searchMatcher(sanitizeSearchQuery(query));
    const collection = view === "saved" ? saved : view === "recent" ? recent : null;
    const rows = policiesData.policies.filter(p =>
      (!collection || collection.includes(p.slug)) &&
      (selectedTopic === "all" || p.topic === selectedTopic) &&
      (statusGroup === "all" || STATUS_GROUPS[p.status] === statusGroup) && matches(p)
    );
    if (collection) rows.sort((a,b) => collection.indexOf(a.slug) - collection.indexOf(b.slug));
    if (view === "timeline") rows.sort((a,b) => Number(b.yearBS) - Number(a.yearBS));
    return rows;
  }, [query, selectedTopic, statusGroup, view, saved, recent]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilter =
    selectedTopic !== "all" || statusGroup !== "all" || query.trim().length > 0;

  const handleReset = () => {
    setView("all");
    setQuery("");
    setSelectedTopic("all");
    setStatusGroup("all");
    setPage(1);
    toast.success(t.toasts.filtersReset);
  };

  const starters = [
    {
      topic: "privacy-and-cyber-security",
      title: t.workspace.starter1Title,
      desc: t.workspace.starter1Desc,
    },
    {
      topic: "ai-and-new-technology",
      title: t.workspace.starter2Title,
      desc: t.workspace.starter2Desc,
    },
    {
      topic: "digital-payments",
      title: t.workspace.starter3Title,
      desc: t.workspace.starter3Desc,
    },
    {
      topic: "digital-government",
      title: t.workspace.starter4Title,
      desc: t.workspace.starter4Desc,
    },
  ];

  const countText = t.workspace.showingCount.replace(
    "{count}",
    filtered.length.toLocaleString()
  );
  const pageText = t.common.pageOf
    .replace("{current}", String(currentPage))
    .replace("{total}", String(totalPages));

  const selectedSubjectOption =
    subjectOptions.find((o) => o.value === selectedTopic) ?? subjectOptions[0];
  const selectedStatusOption =
    statusOptions.find((o) => o.value === statusGroup) ?? statusOptions[0];

  return (
    <div>
      <div className="gpt-hero">
        <h1>{t.workspace.heading}</h1>
        <p>{t.workspace.subheading}</p>
      </div>

      {/* ChatGPT-Style Search & React-Select Filter Box */}
      <div className="gpt-prompt-box" role="search">
        <div className="gpt-prompt-input-row">
          <Search size={20} aria-hidden="true" />
          <input
            ref={searchRef}
            id="policy-search-input"
            type="search"
            aria-label={t.workspace.searchLabel}
            className="gpt-prompt-input"
            placeholder={t.workspace.searchPlaceholder}
            value={query}
            maxLength={120}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
          />
          {query && (
            <button type="button" className="clear-query" onClick={() => {
              setQuery("");
              setPage(1);
              searchRef.current?.focus();
            }}>
              <X size={17} aria-hidden="true" />
              {t.common.clearSearch}
            </button>
          )}
        </div>

        <div className="gpt-prompt-controls">
          <div className="select-row">
            <div className="react-select-wrap">
              <GuideSelect
                instanceId="subject-select"
                inputId="subject-select-input"
                aria-label={t.nav.subjectsHeading}
                options={subjectOptions}
                value={selectedSubjectOption}
                isSearchable
                onChange={(opt) => {
                  setSelectedTopic(opt?.value ?? "all");
                  setPage(1);
                }}
              />
            </div>

            <div className="react-select-wrap">
              <GuideSelect
                instanceId="status-select"
                inputId="status-select-input"
                aria-label={t.workspace.statusLabel}
                options={statusOptions}
                value={selectedStatusOption}
                isSearchable={false}
                onChange={(opt) => {
                  setStatusGroup((opt?.value as "all" | "now" | "new" | "old") ?? "all");
                  setPage(1);
                }}
              />
            </div>
          </div>

          {hasActiveFilter && (
            <button type="button" className="btn btn-blue" onClick={handleReset}>
              <RotateCcw size={16} aria-hidden="true" />
              {t.common.resetFilters}
            </button>
          )}
        </div>
      </div>

      <LibraryBar view={view} saved={saved.length} recent={recent.length}
        change={next => { setView(next); setPage(1); }} clear={clear} filtered={hasActiveFilter} />
      {!hasActiveFilter && view === "all" && (
        <div className="starter-grid">
          {starters.map((s) => (
            <button
              key={s.topic}
              type="button"
              className="starter-card"
              onClick={() => {
                setSelectedTopic(s.topic);
                setPage(1);
              }}
            >
              <span className="starter-icon"><TopicIcon topic={s.topic} /></span>
              <h2 className="starter-title">{s.title}</h2>
              <p className="starter-desc">{s.desc}</p>
            </button>
          ))}
        </div>
      )}

      {/* Results Count */}
      <div ref={resultsRef} tabIndex={-1} className="results-meta-row" aria-live="polite">
        <span>{countText}</span>
        {selectedTopic !== "all" && (
          <span className="tag-quiet tag-blue">{topicMap.get(selectedTopic)}</span>
        )}
      </div>

      {/* Policy List */}
      {filtered.length === 0 ? (
        <div className="policy-row-card">
          <h2 className="policy-title">{t.workspace.emptyTitle}</h2>
          <p className="policy-summary">{t.workspace.emptyDesc}</p>
          <div>
            <button type="button" className="btn btn-blue" onClick={handleReset}>
              {t.common.resetFilters}
            </button>
          </div>
        </div>
      ) : (
        <div className="policy-list">
          {pageItems.map((p) => {
            const primaryTitle = locale === "ne" ? p.titleNe : p.titleEn;
            const secondaryTitle = locale === "ne" ? p.titleEn : p.titleNe;
            const summary = reviewFor(p.slug, locale)?.overview ?? (locale === "ne" ? p.summaryNe : p.summaryEn);
            const kind = locale === "ne" ? p.kindNe : p.kindEn;
            const statusLabel = t.statuses[p.status] ?? p.status;
            const isExpanded = expandedSlug === p.slug;
            const DisclosureIcon = isExpanded ? ChevronDown : ChevronRight;

            return (
              <article key={p.slug} className="policy-row-card">
                <div className="policy-row-top">
                  <div className="policy-title-col">
                    <button
                      type="button"
                      aria-expanded={isExpanded}
                      onClick={() => setExpandedSlug(isExpanded ? null : p.slug)}
                      className="policy-expand-btn"
                    >
                      <h2 className="policy-title">
                        <DisclosureIcon size="1em" aria-hidden="true" />{" "}
                        {primaryTitle}
                      </h2>
                    </button>
                    {secondaryTitle && secondaryTitle !== primaryTitle && (
                      <p className="policy-alt" lang={locale === "ne" ? "en" : "ne"}>
                        {secondaryTitle}
                      </p>
                    )}
                  </div>

                  {p.officialUrl && <PolicyActions slug={p.slug} url={p.officialUrl} title={primaryTitle} />}
                </div>

                {summary && <p className="policy-summary">{summary}</p>}

                {isExpanded && (
                  <div className="policy-detail-box">
                    {p.shortName && (
                      <p style={{ margin: 0 }}>
                        <strong>{t.common.shortName}:</strong> {p.shortName}
                      </p>
                    )}
                    {p.dateText && (
                      <p style={{ margin: 0 }}>
                        <strong>{t.common.date}:</strong> {p.dateText}
                      </p>
                    )}
                    <p style={{ margin: 0 }}>
                      <strong>{t.common.subject}:</strong> {topicMap.get(p.topic) ?? p.topic}
                    </p>
                    {p.sourceLabel && (
                      <p style={{ margin: 0 }}>
                        <strong>{t.common.source}:</strong> <bdi lang="en">{p.sourceLabel}</bdi>
                      </p>
                    )}
                  </div>
                )}

                <div className="policy-meta-line">
                  <SaveButton title={primaryTitle} active={saved.includes(p.slug)} toggle={() => toggle(p.slug)} />
                  <Link className="btn policy-action" prefetch={false} href={documentPath(p.slug, locale)}>{tools[locale].details}</Link>
                  <span className="tag-quiet tag-blue">{statusLabel}</span>
                  {kind && <span className="tag-quiet">{kind}</span>}
                  {p.yearBS && (
                    <span className="tag-quiet">
                      {p.yearBS} BS{p.yearAD ? ` (${p.yearAD})` : ""}
                    </span>
                  )}
                  <span className="tag-quiet">{topicMap.get(p.topic) ?? p.topic}</span>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <nav aria-label="Policies pagination" className="pagination-row">
          <span className="policy-alt">{pageText}</span>
          <div style={{ display: "flex", gap: "0.5rem" }}>
            <button
              type="button"
              className="btn btn-soft"
              disabled={currentPage <= 1}
              onClick={() => changePage(currentPage - 1)}
            >
              {t.common.previous}
            </button>
            <button
              type="button"
              className="btn btn-soft"
              disabled={currentPage >= totalPages}
              onClick={() => changePage(currentPage + 1)}
            >
              {t.common.next}
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
