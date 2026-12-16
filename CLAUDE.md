# dronamaps.com: `content/legal-templates` branch

Draft Terms of Use, Privacy Policy and Cookie Policy for the site. This branch is built on `web/quick-wins`, **before the Astro rebuild**, so its layout is out of date. It can't be merged into `dronamaps-web` as it stands: first move the pages into `public/` (and `legal.css` next to them, or into `src/styles/`) so Astro serves them. Read `CLAUDE.md` on `dronamaps-web` for the current project layout and commands.

## Files added by this branch

- `terms.html`, `privacy.html`, `cookies.html`: standalone pages sharing `pages.css` and `legal.css`.
- `legal.css`: styles for the legal pages, including the draft banner and the `VERIFY` highlight.
- Footer links in `index.html` and `careers.html`, plus entries in `sitemap.xml` and `llms.txt`.

The pages are generated from a script kept outside the repo. Edit the HTML files directly from now on.

## These are templates, not final legal text

- Each page shows a "TEMPLATE, NOT LEGAL ADVICE" banner and highlights open items as `[VERIFY: ...]`. There are 28 in total: company registration number (CIN), Grievance Officer, data retention periods, jurisdiction, and alignment with the DAMS Terms & Conditions page.
- A lawyer must review the text. Remove the banner and resolve every `VERIFY` item before publishing.
- Written for Indian law (DPDP Act 2023, IT Act 2000 and IT Rules). The Cookie Policy states the site sets no cookies and uses no analytics. Update it whenever analytics, chat widgets or other third-party tools are added.
- Terms section 4 permits AI systems to quote and cite site content with attribution. That is a business decision for leadership to confirm.

## Rules

- `master` is production. Don't push or merge to it unless asked.
- Public contact email is `info@dronamaps.com` only.
- Don't invent legal facts: leave a `VERIFY` marker instead.
