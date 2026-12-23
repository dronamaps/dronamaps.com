# dronamaps.com

[![Netlify Status](https://api.netlify.com/api/v1/badges/93d488d4-fc72-4fb4-9f01-084ac151a258/deploy-status)](https://app.netlify.com/projects/dronamaps/deploys)

Website of **DronaMaps Private Limited**: Corridor-Scale AI and Spatial AI for infrastructure. It turns drone imagery into 1–5 cm 3D maps and AI analytics for highways, cities, mining, agriculture, disaster management and utilities, and is home to the DAMS platform.

The site is built with [Astro](https://astro.build). Every page is pre-rendered to complete HTML, so search engines and AI assistants can read it without running JavaScript. Interactive parts (tabs, charts, menus, the 3D scenes) load in the browser on top of that HTML.

> **Working with Claude Code?** Read [`CLAUDE.md`](CLAUDE.md) first: it has the conventions and gotchas in short form.

## Contents

1. [Quick start](#quick-start)
2. [Pages](#pages)
3. [Project structure](#project-structure)
4. [How the site is built](#how-the-site-is-built)
5. [Editing content](#editing-content)
6. [Contact forms](#contact-forms)
7. [SEO and AI-crawler files](#seo-and-ai-crawler-files)
8. [Images and performance](#images-and-performance)
9. [Branches, review and deployment](#branches-review-and-deployment)
10. [Content rules](#content-rules)
11. [Roadmap](#roadmap)

## Quick start

You need [Node.js](https://nodejs.org) **22.23.4 or newer**. Netlify builds with Node 24, so that is the safest choice.

```sh
git clone https://github.com/dronamaps/dronamaps.com.git
cd dronamaps.com
git checkout dronamaps-web
npm install
npm run dev
```

Then open <http://localhost:4321>. The page reloads as you save files.

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server with live reload on port 4321 |
| `npm run build` | Production build into `dist/` (all pages, sitemap, `llms-full.txt`) |
| `npm run preview` | Serves the production build so you can check it before pushing |

There is no test suite or linter. Before opening a pull request, run `npm run build` and look at the changed pages in a browser, both on a desktop width and at 360–390 px wide (phone).

The contact forms only work on a Netlify deploy, not locally.

## Pages

Each page has its own URL, title and description (set in `src/site/pages.js`).

| URL | Page |
| --- | --- |
| `/` | Home: scroll-through 3D scene (corridor, key numbers, six verticals), overview, partners |
| `/platforms/dams/` | DAMS, the Drone Analytics Monitoring System: suites, throughput charts, highway lifecycle, features |
| `/capabilities/highways/` | Highways & Roads |
| `/capabilities/urban/` | Urban digital twins, property tax, Smart Cities |
| `/capabilities/mining/` | Mining volumetrics and pit compliance |
| `/capabilities/agriculture/` | Agriculture and rural decision support |
| `/capabilities/disaster-management/` | Flood modelling, evacuation, public health |
| `/capabilities/pipeline-utilities/` | Pipeline and utility mapping |
| `/technology/` | 4-layer pipeline, Geo-RCNN AI, NeRF, integrations, drone autonomy roadmap |
| `/case-studies/` | Deployments with filters |
| `/about/` | History, leadership, advisors, awards |
| `/careers/` | Open roles by department |
| `/contact/` | Demo, DSP onboarding and general inquiry forms |
| `/careers.html` | Standalone careers page with job descriptions and application links |

Generated files: `/sitemap.xml`, `/llms-full.txt`. Hand-written files: `/robots.txt`, `/llms.txt`.

## Project structure

```
src/
  site/
    app.js            Page content (data arrays), render functions, ROUTES, UI state and handlers
    pages.js          Per-page <title>, description and breadcrumb name
    client.js         Browser entry: icons, charts, 3D world, menus
    motion.js         Section entrances and card highlights
    world/            The 3D world: landscapes, drone, shaders, renderer (WebGL2, no library)
    org-jsonld.json   Structured data: Organization, WebSite, DAMS
    text.js           HTML-to-text conversion used by llms-full.txt
  layouts/Base.astro  <head> (meta, Open Graph, JSON-LD), page shell, static form copies
  pages/
    [...slug].astro   Builds one HTML page for each entry in ROUTES
    sitemap.xml.js    Generated sitemap
    llms-full.txt.js  Generated full-text version of the site for AI assistants
  styles/site.css     Tailwind directives and site styles
public/               Served unchanged
  images/             WebP images, with -960 variants for phones
  jds/                Job description PDFs
  careers.html        Standalone careers page
  pages.css           Styles shared by the Astro pages and careers.html
  robots.txt, llms.txt, humans.txt, favicons, site.webmanifest
netlify.toml          Build command, Node version, redirects, security and cache headers
astro.config.mjs, tailwind.config.cjs, postcss.config.cjs
```

## How the site is built

`app.js` produces each page as an HTML string. The same functions run in two places:

1. **At build time**, in Node: `Base.astro` calls `renderShell()` for the page being built and writes plain HTML. This is what crawlers and AI assistants read.
2. **In the browser**, after the page loads: `client.js` attaches icons, charts and the 3D world. Tabs and filters call `renderApp()`, which re-renders the page in place.

What this means when you edit:

- Keep the top level of `app.js` free of `window` and `document`, or the build fails.
- Inline `onclick="..."` handlers only work for functions in the `export { ... }` list at the bottom of `app.js`.
- `renderApp()` replaces the whole page, discarding anything typed into a form. Update the DOM directly for form state (see `handleContactSubmit`).
- Navigate with real links, `<a href="${routeOf('dams')}">`, so crawlers can follow them.

Tailwind CSS is compiled at build time and scans `src/` only. Classes used only in `public/` files are not generated.

## Editing content

**Change text, numbers or list items.** Find the data array at the top of `src/site/app.js` (`CAPABILITIES_MENU`, `DAMS_SUITES`, `CAPABILITY_DETAILS`, `CASE_STUDIES`, `OPEN_ROLES`, `AWARDS_LIST`, `PARTNERS_LIST` and others) or the matching `render…Page()` function.

**Headline numbers repeat in several places.** When one changes, search the whole repository. Check `app.js`, `pages.js`, `org-jsonld.json`, `public/llms.txt` and the text drawn on `public/images/og-image.jpg`.

**Add a page.**
1. Add an entry to `ROUTES` in `app.js` and to `PAGES` in `pages.js`.
2. Write a `render…Page()` function and add it to `renderActivePage()`.
3. Link it from the header or footer, and add it to `public/llms.txt`.

The sitemap and `llms-full.txt` pick up the new page automatically.

**Job roles** exist in two lists today: `OPEN_ROLES` in `app.js` (the `/careers/` page) and `JOBS` in `public/careers.html`. Change both until they are merged into one source.

## Contact forms

The three forms on `/contact/` post to [Netlify Forms](https://docs.netlify.com/manage/forms/setup/).

| Form name | Tab | Fields |
| --- | --- | --- |
| `demo-request` | Enterprise / Gov Demo | name, organization, capability, project_scale, email, phone, message |
| `dsp-onboarding` | Drone Service Provider | company, dgca_status, fleet_size, operating_states, email, phone |
| `general-inquiry` | General / Media / Investor | name, email, inquiry_type, message |

Netlify only accepts fields it saw at deploy time, so each form has a hidden static copy in `Base.astro`. **If you change a field in `renderContactPage()`, change the copy too.**

One-time setup in Netlify (needs account access):

1. **Forms** → *Enable form detection*, then trigger a deploy. The three forms appear.
2. **Project configuration → Notifications → Emails and webhooks → Form submission notifications** → add an email notification to `info@dronamaps.com` for any form.
3. Submissions can be downloaded as CSV from the **Forms** page.

The free plan allows about 100 submissions a month.

## SEO and AI-crawler files

| File | Purpose |
| --- | --- |
| `public/robots.txt` | Welcomes search engines and AI crawlers (Google, Bing, GPTBot, ClaudeBot, PerplexityBot and others) and points to the sitemap |
| `/sitemap.xml` | Generated: every route, standalone HTML pages and job description PDFs |
| `public/llms.txt` | Hand-written summary and page index for AI assistants |
| `/llms-full.txt` | Generated: the text of every page as Markdown |
| `src/site/org-jsonld.json` | Structured data for Google (Organization, WebSite, DAMS) |
| `Base.astro` | Per-page canonical URL, Open Graph, Twitter card and breadcrumb JSON-LD |

Titles and descriptions lead with **Corridor-Scale AI** and **Spatial AI**. Keep descriptions under about 160 characters.

## Images and performance

- Use WebP, at most 1920 px wide. Give hero images a `-960.webp` variant for phones.
- Set `alt` text, and `loading="lazy"` for images below the fold.
- `netlify.toml` caches `/images/*` for a week and the hashed `/_astro/*` bundles for a year.
- Videos use `youtube-nocookie.com` so no YouTube cookies are set on page load.

## Branches, review and deployment

| Branch | Role |
| --- | --- |
| `master` | **Production.** Netlify publishes it to dronamaps.com. Don't push or merge here directly. |
| `dronamaps-web` | Integration branch. Branch from it and open pull requests into it. |
| `web/*`, `content/*` | Short-lived work branches, one per change or batch of content |

To go live, open a pull request from `dronamaps-web` into `master`. Netlify builds a **Deploy Preview** for it, which is how anyone can review the full site before it ships. Merging that pull request deploys to dronamaps.com.

Netlify settings come from `netlify.toml`: `npm run build`, publish `dist/`, Node 24.

`content/legal-templates` holds draft Terms of Use, Privacy and Cookie pages. It predates the Astro rebuild, so move its files into `public/` before merging, and resolve every `VERIFY` marker first.

## Content rules

- Lead with **Corridor-Scale AI** and **Spatial AI** in headlines, titles and descriptions.
- The only public contact address is `info@dronamaps.com`.
- Don't invent numbers, clients, awards or citations. Use what is already on the site or supplied by the company, and mark unconfirmed items `VERIFY`.
- New articles, case studies, wiki entries and legal text start as drafts and are published after review.
- Label simulated visuals and sample data as such.

## Roadmap

Done: crawlable pre-rendered pages, working contact forms, crawler and AI-agent files, compressed images, favicons, Corridor-Scale AI tagline, draft legal pages.

Next:
- **Content system:** blog, wiki (tagged and linked for AI agents), engineering posts and tutorials, full case-study pages and FAQ, all as reviewed drafts.
- **Platforms:** DAMS and DIVA pages with real screenshots and 3D backgrounds.
- **Growth features:** an interactive demo experience, PDF brochures, and a single job data source feeding Google for Jobs and job boards, with links to LinkedIn.

## Contact

Questions, sales and partnerships: [info@dronamaps.com](mailto:info@dronamaps.com)
