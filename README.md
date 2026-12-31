# Nepal Tech Policy Guide

Use Node 26 and run `npm ci`, then `npm run dev`. The guide needs no sibling checkout for development or deployment. Next.js downloads Mukta when building. The PDF reader uses the original publisher. See [Pages deployment](PAGES.md) for the separate static build.

## Data and attribution

The local catalog in `src/data/policies.json` preserves the earlier project snapshot, previously named `govtech-policies.json`. Each record points to the publishing website. The catalog is not a live feed. Verify current status separately from the document’s contents.

The optional `npm run prepare-data -- /path/to/reference-govtech` imports five institution names, public websites and directory dates from a local GovTech Nepal directory checkout. The initial snapshot used revision `21fb1b2`. Its README describes the project as open source. No explicit license file was found in the checkout. Check reuse terms before distributing additional material. The guide does not bundle the office directory or contact lists.

## Maintenance

- Run `npm test`, `npm run lint`, and `npm run typecheck` before a build.
- Run `npm run check:links` to check public publisher responses. Inspect the local `link-report.json`. The script stops at redirects, preserves certificate checks and exits nonzero when manual review is needed. A successful HTTP response does not confirm a document’s content.
- Run `npm run review:queue` to group pending reviews by publisher document in `review-queue.json`. Neither report is published.
- Record bilingual notes only after reading the linked edition. Use `reviews.json` for individual documents, `agenda.json` for numbered reform items and `commitments.json` for the National Commitment. Record the review date and PDF page, and distinguish proposals from enforcement. Review dates refer to the edition checked. Existing catalog notes remain unverified.
- Saved records and reading history stay in the browser. In production a service worker caches the homepage and saved policy pages in both languages. External PDFs require a connection. Correction reports are copied locally for manual delivery.

## Project structure

Routes and metadata live in `src/app`. Shared search, catalog and review utilities live in `src/lib`. The `src/hooks` modules manage filters and local collections. Reader widgets live in `src/components/policy`. The guide uses Mukta, Lucide icons, shared CSS tokens and responsive layouts. Earlier planning documents describe the original design.
