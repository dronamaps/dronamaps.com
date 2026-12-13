// /sitemap.xml — every route, plus standalone HTML pages and job description PDFs from public/.
import fs from 'node:fs';
import path from 'node:path';
import { ROUTES } from '../site/app.js';

const today = new Date().toISOString().slice(0, 10);

export function GET({ site }) {
  const urls = Object.values(ROUTES).map((path) => ({
    loc: new URL(path, site).href,
    priority: path === '/' ? '1.0' : path.startsWith('/platforms/') ? '0.9' : path.split('/').length > 3 ? '0.7' : '0.8',
  }));
  // Resolved from the project root: import.meta.url points into dist/ after bundling.
  const publicDir = path.join(process.cwd(), 'public');
  for (const f of fs.readdirSync(publicDir).filter((f) => f.endsWith('.html'))) {
    urls.push({ loc: new URL(f, site).href, priority: f === 'careers.html' ? '0.8' : '0.3' });
  }
  for (const f of fs.readdirSync(path.join(publicDir, 'jds')).filter((f) => f.endsWith('.pdf'))) {
    urls.push({ loc: new URL(`jds/${f}`, site).href, priority: '0.4' });
  }
  const body = urls
    .map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
}
