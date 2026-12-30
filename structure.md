# Project Structure (`structure.md`) — Nepal Tech Policy Guide

## Repository Layout

```text
nepal-tech-policy/
├── plan.md                         # Project plan, goals, security & architecture
├── styles.md                       # Border-less/shadow-less design system & tokens
├── structure.md                    # Directory & file organization guide
├── next.config.ts                  # Static export (output: 'export'), basePath, unoptimized images
├── package.json                    # Scripts, dependencies, security audit helpers
├── tsconfig.json                   # Strict TypeScript configuration
├── .github/
│   └── workflows/
│       └── deploy.yml              # GitHub Actions build & GitHub Pages deployment
├── scripts/
│   └── prepare-data.mjs            # Validates & transforms reference-govtech JSON -> public/data/
├── public/
│   ├── .nojekyll                   # Prevents GitHub Pages Jekyll processing (_next/ support)
│   └── data/
│       ├── directory.json          # Compact, sanitized 3,317-office dataset
│       └── districts.json          # 77 districts & 7 provinces taxonomy
├── reference-govtech/              # Upstream open-source data reference (read-only source)
└── src/
    ├── app/
    │   ├── layout.tsx              # Root layout, CSP meta, AccessibilityProvider, Header & Footer
    │   ├── globals.css             # Design tokens, border-less/shadow-less rules, a11y modes
    │   ├── page.tsx                # Home: Nepal Tech Policy Guide overview & key pillars
    │   ├── policies/
    │   │   └── page.tsx            # Interactive Tech Policy & Legislation explorer
    │   ├── regulators/
    │   │   └── page.tsx            # Tech, Cyber & Telecom Regulatory Bodies (live data)
    │   ├── directory/
    │   │   └── page.tsx            # Searchable & filterable 3,317-office Government Directory
    │   └── security-accessibility/
    │       └── page.tsx            # Security architecture & WCAG 2.1 AA+ statement
    ├── components/
    │   ├── AccessibilityContext.tsx     # Client state + safe localStorage persistence for a11y prefs
    │   ├── FloatingAccessibilityModal.tsx # Bottom-right floating trigger + on-demand modal (controls at bottom)
    │   ├── SiteHeader.tsx               # Border-less navigation with EN/NE language switcher
    │   ├── SiteFooter.tsx               # Localized "Not affiliated with the Government of Nepal" disclaimer
    │   ├── SkipLink.tsx                 # Localized skip-to-main-content link
    │   ├── PolicyExplorer.tsx           # Client-side filterable policy cards with official links
    │   ├── DirectoryExplorer.tsx        # Paginated, ReDoS-safe search & filter over 3,317 offices
    │   ├── SafeExternalLink.tsx         # Enforces URL sanitization, noopener noreferrer, no-referrer
    │   └── views/                       # Localized client views for each App Router page
    ├── i18n/
    │   ├── types.ts                     # Strongly-typed translation dictionary schema
    │   ├── en.ts                        # English translations
    │   ├── ne.ts                        # Nepali (नेपाली) translations
    │   └── LanguageContext.tsx          # Locale state + safe localStorage persistence
    ├── data/
    │   ├── policies.ts             # Curated Nepal Tech Policies, Acts, Frameworks & compliance notes
    │   └── regulators.ts           # Key Tech/Cyber/Telecom regulatory bodies & mandates
    └── lib/
        └── security.ts             # URL sanitizer, search input sanitizer, safe clipboard & storage
```

## Key Architectural Decisions
1. **Static Export First**: Every route is statically pre-rendered at build time (`output: 'export'`). Dynamic filtering happens purely client-side over sanitized static JSON.
2. **Zero External Runtime Dependencies**: No external analytics, no third-party font CDNs, no runtime API keys.
3. **Separation of Concerns**:
   - `src/lib/security.ts` centralizes all untrusted-input & URL handling.
   - `src/components/SafeExternalLink.tsx` guarantees no unsafe `href` (`javascript:`, `data:`) can ever render.
   - `scripts/prepare-data.mjs` sanitizes and trims `reference-govtech` data before it enters `public/data/`.
