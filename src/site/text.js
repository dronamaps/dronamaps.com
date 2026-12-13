// Convert rendered page HTML into readable Markdown-ish text for llms-full.txt.
const NOISE = new Set([
  'Explore', 'Explore DAMS', 'Watch overview', 'Simulated terrain', 'Move to orbit / Arrow keys', 'Drag to rotate',
  'Pause motion', 'View case studies', 'Schedule DAMS Walkthrough', '-', 'Watch on YouTube ↗', 'Send Another Inquiry',
  'Submit Inquiry', 'All', 'Book a Demo',
]);

export function htmlToText(html) {
  const main = (html.match(/<main[^>]*>([\s\S]*)<\/main>/) || [, html])[1];
  return main
    .replace(/<(script|style|form)[\s\S]*?<\/\1>/g, '')
    .replace(/<br\s*\/?>/g, ' ')
    .replace(/<h([1-6])[^>]*>/g, (m, l) => '\n' + '#'.repeat(Math.min(+l + 1, 6)) + ' ')
    .replace(/<\/h[1-6]>/g, '\n')
    .replace(/<li[^>]*>/g, '\n- ')
    .replace(/<\/(p|div|li|section|tr|dd|dt)>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#39;|&rsquo;/g, '’')
    .split('\n').map((l) => l.replace(/[ \t]+/g, ' ').trim()).filter((l) => !NOISE.has(l))
    .join('\n')
    .replace(/^(#+)\s*\n+/gm, '$1 ')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}
