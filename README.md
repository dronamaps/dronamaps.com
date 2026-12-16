# dronamaps.com: `content/legal-templates`

[![Netlify Status](https://api.netlify.com/api/v1/badges/93d488d4-fc72-4fb4-9f01-084ac151a258/deploy-status)](https://app.netlify.com/projects/dronamaps/deploys)

Draft **Terms of Use**, **Privacy Policy** and **Cookie Policy** for dronamaps.com, written for Indian law. **These are templates, not legal advice.**

## Status

- Built on `web/quick-wins`, **before the Astro rebuild**. The layout is out of date, so this branch can't be merged into `dronamaps-web` as it stands. First move `terms.html`, `privacy.html`, `cookies.html` and `legal.css` into `public/` so Astro serves them, and re-add the footer links in `src/site/app.js`.
- Not for publishing until a lawyer has reviewed the text and every `[VERIFY: …]` item is resolved.

## Files

| File | What |
| --- | --- |
| `terms.html` | Terms of Use: acceptance, platform terms, permitted use, search engines and AI crawlers, intellectual property, accuracy, recruitment fraud, liability, governing law, Grievance Officer |
| `privacy.html` | Privacy Policy under the DPDP Act 2023: data collected, purposes, legal basis, sharing, cross-border transfer, retention, your rights, children, security |
| `cookies.html` | Cookie Policy: the site sets no cookies and uses no analytics; lists third-party content (YouTube no-cookie, Google Forms, Google Fonts, CDNs, Netlify) |
| `legal.css` | Styles, including the draft banner and the `VERIFY` highlight |

Footer links, sitemap entries and `llms.txt` entries for the three pages are included.

## Open items before publishing

There are 28 `VERIFY` markers. The main ones:

- Company registration number (CIN)
- Grievance Officer name and contact
- Data retention periods
- Court jurisdiction and limit of liability
- Alignment with the DAMS Terms & Conditions page (not yet located)
- DIVA and trademark details
- Any CRM, email or recruitment tools that process personal data

Also remove the "TEMPLATE" banner from each page when done.

## Decisions for leadership

- **Terms section 4** allows AI systems to quote and cite site content with attribution. This supports being found by AI assistants. Confirm it is intended.
- **Cookie Policy** says the site has no analytics. Update it before adding analytics, chat widgets or other third-party tools.

## Local preview

```sh
npx serve .
```
