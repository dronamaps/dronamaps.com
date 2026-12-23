// /llms-full.txt — the text of every page, generated at build time from the same render functions.
import { ROUTES, state, renderShell } from '../site/app.js';
import { PAGES } from '../site/pages.js';
import { htmlToText } from '../site/text.js';

export function GET({ site }) {
  let out = `# DronaMaps — full site text

> Corridor-Scale AI and Spatial AI for infrastructure. This file contains the text of every page of ${site.href} as Markdown, for LLMs and AI agents. Summary: ${site.href}llms.txt. Contact: info@dronamaps.com.
`;
  for (const [pageId, path] of Object.entries(ROUTES)) {
    state.currentPage = pageId;
    out += `\n---\n\n# ${PAGES[pageId].crumb}\n\nURL: ${new URL(path, site).href}\n\n${htmlToText(renderShell())}\n`;
  }
  return new Response(out, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
