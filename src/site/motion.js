// Light page motion: sections ease in once as they enter, and cards catch light from the pointer.
// Hidden states are only applied from here, so content is always visible without JavaScript.
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let first = true;

export function animateSections(root) {
  // After an interaction the page is re-rendered in place; don't replay entrances then.
  if (!first || reduced.matches) return;
  first = false;
  const items = root.querySelectorAll('main .py-16 .section-heading, main .py-16 .grid > *, .feature > *, .numbers > div');
  const seen = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    e.target.classList.add('enter-active');
    e.target.addEventListener('transitionend', () => { e.target.classList.remove('enter', 'enter-active'); e.target.style.removeProperty('--i'); }, { once: true });
  }), { rootMargin: '0px 0px -8% 0px' });
  items.forEach((el) => {
    if (el.getBoundingClientRect().top < innerHeight) return;
    el.style.setProperty('--i', Math.min(5, [...el.parentElement.children].indexOf(el) % 6));
    el.classList.add('enter');
    seen.observe(el);
  });
}

document.addEventListener('pointermove', (e) => {
  if (e.pointerType === 'touch') return;
  const card = e.target.closest?.('main .rounded-2xl, main .rounded-xl');
  if (!card) return;
  const b = card.getBoundingClientRect();
  card.style.setProperty('--mx', `${e.clientX - b.left}px`);
  card.style.setProperty('--my', `${e.clientY - b.top}px`);
}, { passive: true });
