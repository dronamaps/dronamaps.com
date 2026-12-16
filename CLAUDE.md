# dronamaps.com: `web/quick-wins` branch (merged, kept for history)

This branch's work was merged into `dronamaps-web` by pull request #1 and has since been superseded by the Astro rebuild there. Don't build on it: branch from `dronamaps-web` instead, and read `CLAUDE.md` on that branch.

## What this branch contains

The old single-page site plus the first batch of improvements. There is no build step and no `package.json`. To view it locally, serve the folder, for example `npx serve .`.

| File | What |
| --- | --- |
| `index.html` | The whole site. JavaScript templates fill `<div id="app">` (page content in data arrays such as `CASE_STUDIES`, render functions such as `renderHomePage()`, navigation through `navigate()`). Tailwind, Lucide and Chart.js come from CDNs. |
| `careers.html` | Standalone careers page with its own job list (`JOBS`) |
| `pages.css`, `point-cloud.js` | Shared styles and the procedural 3D point cloud on the home page |
| `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `humans.txt` | Crawler and AI-agent files. `sitemap.xml` and `llms-full.txt` are static copies and go stale. |
| `netlify.toml` | Security and cache headers only. No build command. |
| favicons, `site.webmanifest`, `images/`, `jds/` | Assets. Images are WebP with `-960` variants for phones. |

## Things to know

- Contact forms post to Netlify Forms (`demo-request`, `dsp-onboarding`, `general-inquiry`). Field names must match the hidden static form copies in `index.html`. They only work on a Netlify deploy.
- Pages are not separate URLs, so crawlers only see the static fallback summary inside `#app`. The Astro rebuild fixes this.
- `master` is production. Don't push or merge to it unless asked.

## Content rules

- Lead with **Corridor-Scale AI** and **Spatial AI**.
- Public contact email is `info@dronamaps.com` only.
- Don't invent numbers, clients, awards or citations.
