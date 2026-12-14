# dronamaps.com

Corporate website of DronaMaps Private Limited. Static Astro site: every route is pre-rendered to complete HTML so search engines and LLM crawlers can read it without JavaScript. Hosted on Netlify.

## Commands

Requires Node.js 22.23.4 or newer (Netlify uses 24).

```sh
npm install
npm run dev       # http://localhost:4321
npm run build     # output in dist/ (gitignored)
npm run preview   # serve dist/
```

There is no test suite or linter. Verify changes by building, then checking the affected pages in a browser at 360–390px and desktop widths.

## Branches and deployment

- `master` is the production branch. Netlify publishes it to dronamaps.com, so never push or merge to it unless asked.
- `dronamaps-web` is the integration branch. Branch from it and open PRs into it.
- Going live is a PR from `dronamaps-web` into `master`. Its Netlify deploy preview is how leadership reviews changes.
- `content/legal-templates` holds draft Terms, Privacy and Cookie pages. It predates the Astro migration: move its files into `public/` (or routes) before merging, or they won't be published.

## Layout

| Path | Contents |
| --- | --- |
| `src/site/app.js` | Page content (data arrays), render functions, `ROUTES`, UI state and handlers |
| `src/site/pages.js` | Per-page title, meta description and breadcrumb name |
| `src/site/client.js` | Browser entry: exposes handlers on `window`, hydrates icons, charts, point cloud |
| `src/site/point-cloud.js` | Procedural 3D point cloud on the home page |
| `src/site/org-jsonld.json` | Organization, WebSite and DAMS structured data |
| `src/site/text.js` | HTML-to-text conversion for `llms-full.txt` |
| `src/layouts/Base.astro` | `<head>`, page shell, static Netlify form copies |
| `src/pages/[...slug].astro` | Builds one page per entry in `ROUTES` |
| `src/pages/sitemap.xml.js`, `llms-full.txt.js` | Generated at build time |
| `src/styles/site.css` | Tailwind directives and site styles |
| `public/` | Served unchanged: images, `jds/` PDFs, `careers.html`, `pages.css`, `robots.txt`, `llms.txt`, favicons |

## How rendering works

`app.js` produces HTML strings. The same functions run in Node at build time and in the browser after an interaction. So:

- Keep the top level of `app.js`, and anything a render function calls, free of `window` and `document` access (or guard it). Otherwise the build fails.
- Inline `onclick="..."` handlers only work if the function is in the `export { ... }` list at the bottom of `app.js`.
- `renderApp()` replaces the whole page with `innerHTML`, which discards anything typed into a form. For in-form state, update the DOM directly (see `handleContactSubmit`).
- Navigate with real links: `<a href="${routeOf(id)}">`. Don't use buttons with JavaScript navigation, because crawlers can't follow them.

## Common changes

**Add a page:** add it to `ROUTES` and `PAGES`, write a render function and add it to `renderActivePage()`, then link it from the nav or footer and add it to `public/llms.txt`. The sitemap and `llms-full.txt` pick it up automatically.

**Change a form field:** update the form in `renderContactPage()` and the matching hidden copy in `Base.astro`. Netlify only accepts fields it saw in the static copy. The forms are `demo-request`, `dsp-onboarding` and `general-inquiry`; they only work on a Netlify deploy, not locally.

**Change a headline number or company fact:** search the whole repo. Figures are repeated in `app.js`, `pages.js`, `org-jsonld.json`, `public/llms.txt` and in the text drawn on `public/images/og-image.jpg`.

**Add an image:** use WebP, at most 1920px wide, with a `-960.webp` variant for hero images. Set `alt`, and `loading="lazy"` for images below the fold.

## Gotchas

- `public/careers.html` is a standalone page with its own job list (`JOBS`), its own header and footer, and the Tailwind CDN. The `/careers/` route uses `OPEN_ROLES` in `app.js`. A role change must be made in both until they're merged into one source.
- `public/pages.css` is shared by the Astro pages and `careers.html`.
- Tailwind only scans `src/`. Classes used only in `public/` files aren't compiled.
- `public/llms.txt` and `public/robots.txt` are maintained by hand.

## Content rules

- Lead with **Corridor-Scale AI** and **Spatial AI** in headlines, titles and descriptions.
- The only public email address is `info@dronamaps.com`. Don't publish personal emails or phone numbers.
- Don't invent numbers, clients, awards or citations. Use what's already on the site or what the company supplies, and mark anything unconfirmed `VERIFY`.
- New articles, case studies, wiki entries and legal text are drafts until a person approves them.
- Label simulated visuals and sample data as such.

## Roadmap (not built yet)

- Content collections for blog, wiki, engineering posts, case study pages and FAQ, with tags, drafts and structured data.
- DIVA platform page, interactive demo, PDF brochures, a single job data source feeding job boards, and more 3D backgrounds.
