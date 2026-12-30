"use client";

import Link from "next/link";
import { isPdf } from "@/lib/documents";
import { TopicIcon } from "../TopicIcon";
import { Search, X, RotateCcw, ChevronDown, ChevronRight } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import Select, { components, type DropdownIndicatorProps, type StylesConfig } from "react-select";
import toast from "react-hot-toast";
import policiesData from "@/data/govtech-policies.json";
import { sanitizeSearchQuery } from "@/lib/security";
import { useLanguage } from "@/i18n/LanguageContext";
import { usePolicyFilter } from "../PolicyFilterContext";
import { PolicyActions } from "../PolicyActions";

interface SelectOption {
  value: string;
  label: string;
}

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

function DropdownIndicator(props: DropdownIndicatorProps<SelectOption, false>) {
  return (
    <components.DropdownIndicator {...props}>
      <ChevronDown size={18} aria-hidden="true" />
    </components.DropdownIndicator>
  );
}

const selectStyles: StylesConfig<SelectOption, false> = {
  control: (base, state) => ({
    ...base,
    backgroundColor: "#FFFFFF",
    border: "none",
    boxShadow: state.isFocused ? "0 0 0 2px #DC143C" : "none",
    borderRadius: "8px",
    minHeight: "42px",
    fontSize: "0.9rem",
    cursor: "pointer",
  }),
  menu: (base) => ({
    ...base,
    backgroundColor: "#F7F9FC",
    border: "none",
    boxShadow: "none",
    borderRadius: "10px",
    padding: "4px",
  }),
  menuPortal: (base) => ({
    ...base,
    zIndex: 1100,
  }),
  option: (base, state) => ({
    ...base,
    borderRadius: "6px",
    fontSize: "0.9rem",
    cursor: "pointer",
    backgroundColor: state.isSelected
      ? "#003893"
      : state.isFocused
      ? "#EEF3FB"
      : "transparent",
    color: state.isSelected ? "#FFFFFF" : "#0F172A",
  }),
  singleValue: (base) => ({
    ...base,
    color: "#0F172A",
    fontWeight: 500,
  }),
  placeholder: (base) => ({
    ...base,
    color: "#475569",
  }),
  indicatorSeparator: () => ({
    display: "none",
  }),
};

export function HomeView() {
  const { locale, t } = useLanguage();
  const { selectedTopic, setSelectedTopic } = usePolicyFilter();
  const searchRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [statusGroup, setStatusGroup] = useState<"all" | "now" | "new" | "old">("all");
  const [expandedSlug, setExpandedSlug] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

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
    const cleanQ = sanitizeSearchQuery(query).toLowerCase();
    return policiesData.policies.filter((p) => {
      if (selectedTopic !== "all" && p.topic !== selectedTopic) return false;
      if (statusGroup !== "all" && STATUS_GROUPS[p.status] !== statusGroup) return false;
      if (!cleanQ) return true;
      return (
        p.titleEn.toLowerCase().includes(cleanQ) ||
        p.titleNe.toLowerCase().includes(cleanQ) ||
        p.shortName.toLowerCase().includes(cleanQ) ||
        p.sourceLabel.toLowerCase().includes(cleanQ) ||
        p.searchText.includes(cleanQ)
      );
    });
  }, [query, selectedTopic, statusGroup]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActiveFilter =
    selectedTopic !== "all" || statusGroup !== "all" || query.trim().length > 0;

  const handleReset = () => {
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
              <Select<SelectOption, false>
                components={{ DropdownIndicator }}
                instanceId="subject-select"
                inputId="subject-select-input"
                aria-label={t.nav.subjectsHeading}
                options={subjectOptions}
                value={selectedSubjectOption}
                styles={selectStyles}
                menuPortalTarget={mounted ? document.body : undefined}
                menuPosition="fixed"
                isSearchable
                onChange={(opt) => {
                  setSelectedTopic(opt?.value ?? "all");
                  setPage(1);
                }}
              />
            </div>

            <div className="react-select-wrap">
              <Select<SelectOption, false>
                components={{ DropdownIndicator }}
                instanceId="status-select"
                inputId="status-select-input"
                aria-label={t.workspace.statusLabel}
                options={statusOptions}
                value={selectedStatusOption}
                styles={selectStyles}
                menuPortalTarget={mounted ? document.body : undefined}
                menuPosition="fixed"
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

      {/* 2x2 Starter Cards when browsing unfiltered */}
      {!hasActiveFilter && (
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
      <div className="results-meta-row" aria-live="polite">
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
            const summary = locale === "ne" ? p.summaryNe : p.summaryEn;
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
                    {!isPdf(p.officialUrl) && (
                      <Link href={`/documents/${p.slug}/`} prefetch={false} className="link-action">
                        {primaryTitle}
                      </Link>
                    )}
                    {p.sourceLabel && (
                      <p style={{ margin: 0 }}>
                        <strong>{t.common.source}:</strong> <bdi lang="en">{p.sourceLabel}</bdi>
                      </p>
                    )}
                  </div>
                )}

                <div className="policy-meta-line">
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
              onClick={() => setPage((pg) => Math.max(1, pg - 1))}
            >
              {t.common.previous}
            </button>
            <button
              type="button"
              className="btn btn-soft"
              disabled={currentPage >= totalPages}
              onClick={() => setPage((pg) => Math.min(totalPages, pg + 1))}
            >
              {t.common.next}
            </button>
          </div>
        </nav>
      )}
    </div>
  );
}
