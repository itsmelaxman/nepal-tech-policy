# GitHub Pages

The private repository currently has no Pages entitlement. This workflow is manual and never runs on push. A private source repository does not guarantee a private website. Confirm the site visibility in GitHub settings before deploying.

## Local export

Use Node 26 and run `npm ci` followed by `npm run build:pages`. The output is in `pages-dist/`. The build uses the checked-in policy catalog, so no GovTech checkout is needed. It verifies the sitemap, canonical links and llms.txt against all catalog entries.

The default target is `https://itsmelaxman.github.io/nepal-tech-policy/`. Set `SITE_URL` to the origin and `NEXT_PUBLIC_BASE_PATH` to the project path without a trailing slash, or an empty string for a root domain.

## Deployment when hosting is available

1. Include the workflow and application changes on the repository’s default branch.
2. Under Settings → Pages, select GitHub Actions as the source. Check site visibility.
3. Under Actions, choose Publish Nepal Tech Policy Guide and run it on main. The workflow obtains the origin and path from GitHub Pages.
4. Check the deployment URL, a policy page, sitemap.xml and llms.txt. Submit the sitemap directly to search engines for a project site, as crawlers look for robots.txt at the domain root.

Pages serves pre-rendered HTML. PDFs load directly from their publishers, which can block embedding. The Source link remains available. The regular Next.js server build retains the same-origin PDF endpoint.
