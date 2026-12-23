// Attaches the 3D world to a page. One canvas lives for the whole visit: renderApp() replaces the
// page's HTML, so the canvas is moved into the new `.world` host instead of being created again.
import { createWorld } from './engine.js';
import { CHAPTERS } from './chapters.js';

const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let world, canvas, overlay, readout, tags = [], paused = false, lifetime, host, shownChapter;

// Landscapes are generated in a worker; fall back to the main thread if workers are unavailable.
let worker; const waiting = new Map();
function loadForm(id, count) {
  const direct = () => import('./forms.js').then((m) => m.buildForm(id, count));
  if (worker === null) return direct();
  try {
    if (!worker) {
      worker = new Worker(new URL('./worker.js', import.meta.url), { type: 'module' });
      worker.onmessage = ({ data }) => { waiting.get(data.id)?.resolve(data); waiting.delete(data.id); };
      worker.onerror = () => { worker = null; const w = [...waiting.values()]; waiting.clear(); w.forEach((x) => x.fail()); };
    }
    return new Promise((resolve, reject) => {
      waiting.set(id, { resolve, fail: () => direct().then(resolve, reject) });
      worker.postMessage({ id, count });
    });
  } catch { worker = null; return direct(); }
}

function build(viewName) {
  canvas = document.createElement('canvas');
  canvas.className = 'world-canvas';
  overlay = document.createElement('div');
  overlay.className = 'world-tags';
  overlay.setAttribute('aria-hidden', 'true');
  readout = document.createElement('span');
  readout.className = 'world-readout';
  host.prepend(canvas, overlay);
  const small = matchMedia('(max-width: 760px), (pointer: coarse)').matches;
  world = createWorld(canvas, { view: viewName, loadForm, small, still: reduced.matches });
  if (!world) { canvas.remove(); overlay.remove(); return false; }
  if (import.meta.env.DEV) window.__world = world;
  world.onFrame(paintTags);

  // Pointer: move to fly the drone, drag to orbit, click to send a ping.
  let drag;
  canvas.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary) return;
    drag = { x: e.clientX, y: e.clientY, sx: e.clientX, sy: e.clientY, moved: false };
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 6) drag.moved = true;
    if (!drag.moved) return;
    canvas.classList.add('dragging');
    world.orbitBy(-(e.clientX - drag.x) * 0.0042, e.pointerType === 'touch' ? 0 : (e.clientY - drag.y) * 0.003);
    drag.x = e.clientX; drag.y = e.clientY;
  });
  const drop = (e) => {
    if (drag && !drag.moved && e.type === 'pointerup') world.ping(...ndc(e));
    drag = null; canvas.classList.remove('dragging');
  };
  canvas.addEventListener('pointerup', drop);
  canvas.addEventListener('pointercancel', drop);
  canvas.addEventListener('keydown', (e) => {
    const step = { ArrowLeft: [-0.15, 0], ArrowRight: [0.15, 0], ArrowUp: [0, 0.1], ArrowDown: [0, -0.1] }[e.key];
    if (step) world.orbitBy(...step); else if (e.key === 'Home') world.orbitHome(); else if (e.key === 'Enter') world.ping(0.35, -0.3); else return;
    e.preventDefault();
  });
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); fail('The 3D view stopped. Reload the page to restart it.'); });
  return true;
}

const ndc = (e) => { const b = canvas.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * 2 - 1, 1 - (e.clientY - b.top) / b.height * 2]; };

function fail(message) {
  host.closest('.world-root')?.classList.remove('is-live');
  host.closest('.world-root')?.classList.add('no-3d');
  const status = host.querySelector('.world-status');
  if (status && message) { status.textContent = message; status.hidden = false; }
}

function paintTags(w) {
  if (w.chapter !== shownChapter) {
    shownChapter = w.chapter;
    const list = w.follow ? [] : CHAPTERS[shownChapter].labels;
    w.setLabels(list);
    overlay.replaceChildren(readout);
    tags = list.map(([text]) => { const t = document.createElement('span'); t.className = 'world-tag'; t.textContent = text; overlay.append(t); return t; });
  }
  w.labels.forEach((l, i) => {
    const t = tags[i]; if (!t) return;
    // Keep clear of the text on the left and the chapter rail on the right
    const wide = canvas.clientWidth > 800, railed = host.dataset.at && host.dataset.at !== 'home';
    const covered = wide && (l.x < canvas.clientWidth * 0.47 || (railed && l.x > canvas.clientWidth * 0.74));
    t.style.opacity = covered ? 0 : Math.min(1, l.a * 1.6).toFixed(2);
    if (l.a > 0) t.style.transform = `translate(${l.x.toFixed(1)}px, ${l.y.toFixed(1)}px)`;
  });
  const p = w.follow ? null : w.probe;
  readout.style.opacity = p ? 1 : 0;
  if (p) {
    readout.style.transform = `translate(${((p.x + 1) / 2 * canvas.clientWidth).toFixed(1)}px, ${((1 - p.y) / 2 * canvas.clientHeight).toFixed(1)}px)`;
    readout.textContent = `Z ${(p.elevation * 5).toFixed(1)} m (simulated)`;
  }
}

export function mountWorld(root) {
  lifetime?.abort();
  host = root.querySelector('.world');
  if (!host) return;
  lifetime = new AbortController();
  const { signal } = lifetime, area = host.closest('.world-root') || host, steps = [...area.querySelectorAll('[data-view]')].filter((s) => s !== host);

  if (!world) {
    try { if (!build(host.dataset.view)) return fail(); } catch (error) { console.error('3D world failed to start:', error); canvas?.remove(); overlay?.remove(); return fail(); }
    world.start().then(() => {
      host.closest('.world-root')?.classList.add('is-live');
      // Prepare the following landscapes while the visitor reads
      const next = [...new Set(steps.map((s) => s.dataset.chapter).filter(Boolean))];
      const warm = () => { const id = next.shift(); if (id) world.preload(id).then(() => (window.requestIdleCallback || setTimeout)(warm)); };
      setTimeout(warm, 2500);
    }, (error) => { console.error('3D world failed to load:', error); fail(); });
  } else {
    host.prepend(canvas, overlay);
    area.classList.add('is-live');
    world.redraw();
  }
  canvas.tabIndex = 0;
  canvas.setAttribute('role', 'img');
  canvas.setAttribute('aria-label', host.dataset.label);
  canvas.setAttribute('aria-describedby', 'world-hint');

  if (!reduced.matches) {
    area.addEventListener('pointermove', (e) => { if (e.pointerType !== 'touch' && !canvas.classList.contains('dragging')) world.hover(...ndc(e)); }, { signal, passive: true });
    area.addEventListener('pointerleave', () => world.leave(), { signal });
  }

  const button = host.querySelector('[data-world-motion]');
  const label = () => { button.textContent = paused ? 'Resume motion' : 'Pause motion'; };
  if (button) { label(); button.addEventListener('click', () => { paused = !paused; world.pause(paused); label(); }, { signal }); }

  const seen = new IntersectionObserver(([e]) => world.show(e.isIntersecting));
  seen.observe(host);
  signal.addEventListener('abort', () => seen.disconnect());

  if (steps.length) {
    const links = [...host.querySelectorAll('.world-rail a')];
    const watch = new IntersectionObserver((entries) => entries.forEach((e) => {
      e.target.classList.toggle('is-active', e.isIntersecting);
      if (!e.isIntersecting) return;
      world.setView(e.target.dataset.view);
      links.forEach((a) => (a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'step') : a.removeAttribute('aria-current')));
      host.dataset.at = e.target.dataset.view;
    }), { rootMargin: '-50% 0px -50% 0px' });
    steps.forEach((s) => watch.observe(s));
    signal.addEventListener('abort', () => watch.disconnect());
  }
}
