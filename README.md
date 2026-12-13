# dronamaps.com

[![Netlify Status](https://api.netlify.com/api/v1/badges/93d488d4-fc72-4fb4-9f01-084ac151a258/deploy-status)](https://app.netlify.com/projects/dronamaps/deploys)

Static site built with [Astro](https://astro.build). Every page is pre-rendered to plain HTML, so search engines and AI crawlers can read it without JavaScript.

## Run it locally

Requires Node.js 22.23 or newer.

```sh
npm install
npm run dev       # live-reloading dev server at http://localhost:4321
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## Where things live

| Path | What |
| --- | --- |
| `src/site/app.js` | Page content (data arrays) and render functions, used at build time and in the browser |
| `src/site/pages.js` | Per-page SEO titles and descriptions |
| `src/site/client.js` | Browser entry: icons, charts, tabs, menus |
| `src/site/point-cloud.js` | Procedural 3D point cloud on the home page |
| `src/layouts/Base.astro` | HTML head (meta, Open Graph, JSON-LD) and page shell |
| `src/pages/` | Routes, plus generated `sitemap.xml` and `llms-full.txt` |
| `public/` | Files served as-is: images, job descriptions, careers.html, robots.txt, llms.txt, favicons |

Contact form submissions go to Netlify Forms (`demo-request`, `dsp-onboarding`, `general-inquiry`).
