export type Locale = "en" | "ne";

export interface Translations {
  errors: {
    missingTitle: string;
    missingDetail: string;
    failedTitle: string;
    failedDetail: string;
    retry: string;
    home: string;
  };
  common: {
    siteName: string;
    skipToContent: string;
    opensNewTab: string;
    clearSearch: string;
    resetFilters: string;
    previous: string;
    next: string;
    pageOf: string;
    languageLabel: string;
    toggleSidebar: string;
    readSource: string;
    shortName: string;
    date: string;
    subject: string;
    source: string;
    copyLink: string;
    copied: string;
    allSubjects: string;
    allStatuses: string;
  };
  toasts: {
    languageChanged: string;
    filtersReset: string;
    linkCopied: string;
    copyFailed: string;
    a11yUpdated: string;
    a11yReset: string;
  };
  nav: {
    navigation: string;
    home: string;
    search: string;
    topics: string;
    settings: string;
    allPolicies: string;
    subjectsHeading: string;
    securityA11y: string;
  };
  a11y: {
    floatingLabel: string;
    modalTitle: string;
    modalDescription: string;
    closeModal: string;
    controlsHeading: string;
    textSizeLabel: string;
    sizeNormal: string;
    sizeLarge: string;
    sizeXLarge: string;
    displayModesLabel: string;
    highContrast: string;
    clearSpacing: string;
    reduceMotion: string;
    resetAll: string;
  };
  workspace: {
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    searchLabel: string;
    statusLabel: string;
    statusNow: string;
    statusNew: string;
    statusOld: string;
    showingCount: string;
    emptyTitle: string;
    emptyDesc: string;
    starter1Title: string;
    starter1Desc: string;
    starter2Title: string;
    starter2Desc: string;
    starter3Title: string;
    starter3Desc: string;
    starter4Title: string;
    starter4Desc: string;
  };
  statuses: Record<string, string>;
  securityPage: {
    title: string;
    subtitle: string;
    secHeading: string;
    secItems: { title: string; desc: string }[];
    a11yHeading: string;
    a11yItems: { title: string; desc: string }[];
  };
  footer: {
    title: string;
    lead: string;
    verification: string;
    commission: string;
    government: string;
  };
}
