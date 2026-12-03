# Kadirana Ceylon Cinnamon (kadirana.com)

Gatsby 5 website for KCC, Kadirana Ceylon Cinnamon. Deployed on Cloudflare Pages (project `kadirane`).

## Develop

```bash
npm install
npm run develop      # http://localhost:8000
npm run build        # static output in public/
npm run serve        # preview the production build
```

## Deploy to Cloudflare Pages

Set `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` in your shell (never commit them), then:

```bash
npm run deploy
```

## Structure

- `src/pages/` – `index.jsx` (home), `our-legacy.jsx`, `404.jsx`; each exports a `Head` with SEO tags.
- `src/components/Seo.jsx` – title, description, canonical, Open Graph, Twitter card, favicons, JSON-LD.
- `src/components/` – header, footer, dialogs and page content.
- `src/scripts/` – interactive behaviour (menu, tabs, dialogs, enquiry form, legacy reader).
- `src/styles/` – site CSS.
- `static/` – images (`assets/`), favicons, `og-image.jpg`, `site.webmanifest`, `robots.txt`, Cloudflare `_headers`.
- `gatsby-node.js` – writes `/sitemap.xml` after every build.
- `source-assets/` and `ASSET_SOURCES.md` – original imagery and credits.

## Domains

- Primary: **kadirana.com** (and www) on the `kadirane` Pages project.
- **kadirane.com** (and www) are attached to the `kadirane-redirect` Pages project, whose `redirect/_redirects` sends every path to `https://kadirana.com` with a 301. Redeploy it with:

```bash
npx wrangler pages deploy redirect --project-name kadirane-redirect --branch main
```

## Automatic deploys

`.github/workflows/deploy.yml` builds on every push to `main` and deploys to Cloudflare Pages once the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` are set (Settings > Secrets and variables > Actions). Without them the workflow only checks that the site builds.
