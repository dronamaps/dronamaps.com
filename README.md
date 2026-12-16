# dronamaps.com: `web/quick-wins`

[![Netlify Status](https://api.netlify.com/api/v1/badges/93d488d4-fc72-4fb4-9f01-084ac151a258/deploy-status)](https://app.netlify.com/projects/dronamaps/deploys)

> **Merged and superseded.** This branch was merged into `dronamaps-web` (pull request #1), which has since been rebuilt with Astro. Start new work from `dronamaps-web` and read its README. This branch is kept for history.

It holds the old single-page site plus the first batch of improvements.

## What this branch added

- **Contact forms** that really send, via Netlify Forms (`demo-request`, `dsp-onboarding`, `general-inquiry`). The demo form gained email and phone fields.
- **One public email**, `info@dronamaps.com`, replacing personal addresses and phone numbers.
- **Crawler and AI-agent files:** `robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `humans.txt`. The sitemap and `llms-full.txt` are static copies here and go stale.
- **Page metadata:** description, canonical URL, Open Graph and Twitter card, JSON-LD (Organization, WebSite, DAMS), and a plain-text content summary for visitors without JavaScript.
- **Favicons and manifest**, and an Open Graph preview image.
- **Compressed images:** WebP, about 45% smaller, with `-960` variants for phones.
- **Tagline:** Corridor-Scale AI and Spatial AI in the title, home headline and footer.
- `netlify.toml` with security and cache headers (no build command).

## Files

| File | What |
| --- | --- |
| `index.html` | The whole site: JavaScript templates fill `<div id="app">`. Tailwind, Lucide and Chart.js load from CDNs. |
| `careers.html` | Standalone careers page with its own job list |
| `pages.css`, `point-cloud.js` | Shared styles; procedural 3D point cloud |
| `images/`, `jds/` | Images and job description PDFs |

## Run it locally

There is no build step. Serve the folder, for example:

```sh
npx serve .
```

Form submissions only work on a Netlify deploy.

## Known limits

Pages are not separate URLs, so crawlers only see the static summary. The Astro rebuild on `dronamaps-web` fixes this.
