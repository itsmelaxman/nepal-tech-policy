# Project Plan — Nepal Tech Policy Guide

## 1. Vision & Purpose
Build an independent, open-source, high-security, WCAG 2.1 AA+ accessible **Nepal Tech Policy & Digital Governance Guide** in **Next.js (App Router) + React + TypeScript**, deployable as a static site on **GitHub Pages**.

The guide bridges two core civic needs:
1. **Tech Policy Literacy**: Clear, structured, plain-language breakdowns of Nepal's key technology, cybersecurity, privacy, telecom, and digital governance frameworks.
2. **Verified Institutional Directory**: Direct integration of the open-source `reference-govtech` dataset (3,317 Nepal government offices, focal persons, information officers, grievance portals, and verified official websites) so citizens, researchers, and developers can find the exact regulatory authority or Information Officer responsible for each policy domain.

## 2. Core Constraints & Requirements
- **Color System**: Strictly centered on Nepal's national palette:
  - Crimson Red: `#DC143C`
  - Deep Blue: `#003893`
  - Pure White: `#FFFFFF`
  - Subtle tonal surface tints for hierarchy without borders or shadows.
- **Visual Philosophy**: **100% border-less and shadow-less**. No `border` on cards/panels/buttons and no `box-shadow` anywhere. Visual separation is achieved through whitespace, typography scale, and tonal background shifts.
- **Accessibility**:
  - Semantic HTML5 landmarks and heading hierarchy
  - Skip-to-main-content link
  - Built-in Accessibility Toolbar (Text Size scaling, High Contrast mode, Reduced Motion toggle, Clear Spacing toggle) persisted safely in `localStorage`
  - Full keyboard navigation with visible `:focus-visible` outlines
  - `aria-live` polite announcements for dynamic search/filter counts
- **Security (Industry Standard for Static Web Apps)**:
  - Strict Content Security Policy (CSP) meta headers & zero `eval` / zero `dangerouslySetInnerHTML`
  - URL protocol sanitization (`https:`, `http:`, `mailto:`, `tel:` only)
  - `rel="noopener noreferrer"` and `referrerPolicy="no-referrer"` on all external links
  - ReDoS-safe search input sanitization & length capping
  - Strict TypeScript (`strict: true`, `noUncheckedIndexedAccess: true`)
  - Zero third-party tracking, analytics, or external font/CDN requests at runtime
- **Disclaimer**: Clear, understandable footer disclaimer stating the project is **Not affiliated with the Government of Nepal**, with actionable points on independent civic research and verifying official notices on `.gov.np` / Nepal Gazette portals.
- **Hosting**: Static export (`output: 'export'`) with GitHub Actions workflow for **GitHub Pages**.

## 3. Architecture & Data Strategy
- **Source Data**: `/Users/laxman/nepal-tech-policy/reference-govtech/directory/data/`
  - `cards.json` (3,317 offices) and `districts.json` (77 districts).
  - Pre-processed via a deterministic Node script (`scripts/prepare-data.mjs`) into:
    - `public/data/directory.json` (compact, sanitized office records for client-side search/filter)
    - `public/data/districts.json` (district & province taxonomy)
    - `src/data/tech-regulators.ts` (curated tech/ICT/cyber/telecom regulatory bodies extracted & cross-referenced from `cards.json`)
    - `src/data/policies.ts` (structured Nepal Tech Policy & Legislation reference)

## 4. Implementation Phases
1. **Documentation**: Author `plan.md`, `styles.md`, and `structure.md`.
2. **Project Setup**: Initialize Next.js 15/16 App Router with TypeScript, `output: 'export'`, and strict security/lint config.
3. **Data Pipeline**: Build `scripts/prepare-data.mjs` to validate, sanitize, and optimize `reference-govtech` data.
4. **Design System & Accessibility**: Implement CSS tokens, border-less/shadow-less layout primitives, and the Accessibility Context + Toolbar.
5. **Pages & Features**:
   - `/` — Home: Executive overview, key policy pillars, quick access to Tech Regulators & Directory stats.
   - `/policies` — Nepal Tech Policy Guide: Interactive, searchable breakdown of ETA 2063, National Cyber Security Policy 2080, Privacy Act 2075, RTI Act 2064, Digital Nepal Framework, Telecom Act 2053, etc.
   - `/regulators` — Tech & Cyber Regulators: Direct cards for MoCIT, NTA, DoIT, NCSC, OCCA, Cyber Bureau, Press Council, with verified contacts from `reference-govtech`.
   - `/directory` — Full Government Directory: Fast, accessible search & filter across all 3,317 offices by level, province, and district, with safe copy-to-clipboard and official links.
   - `/security-accessibility` — Security Architecture & Accessibility Conformance statement.
6. **Verification & CI/CD**: Add `.github/workflows/deploy.yml`, run `npm run build`, `npm run lint`, TypeScript check, and `npm audit`.
