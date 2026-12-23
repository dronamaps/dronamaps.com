// Procedural landscapes. Each builder returns a height map, a cloud of structure points, traffic
// paths and a solid mesh. Everything is generated: no survey data is used or implied.
import { CHAPTERS } from './chapters.js';
import { GRID, HALF, PATHS, PATH_LEN } from './grid.js';
import { meshKit } from './kit.js';

const CELL = 2 * HALF / GRID;

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

function rng(a) {
  return () => {
    a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeNoise(seed) {
  const r = rng(seed), g = new Float32Array(512), h = new Float32Array(512), p = new Uint8Array(512);
  for (let i = 0; i < 256; i++) { p[i] = i; const a = r() * Math.PI * 2; g[i] = g[i + 256] = Math.cos(a); h[i] = h[i + 256] = Math.sin(a); }
  for (let i = 255; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 256; i++) p[i + 256] = p[i];
  const noise = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), fx = x - xi, fy = y - yi, X = xi & 255, Y = yi & 255;
    const u = fx * fx * fx * (fx * (fx * 6 - 15) + 10), v = fy * fy * fy * (fy * (fy * 6 - 15) + 10);
    const a = p[p[X] + Y], b = p[p[X + 1] + Y], c = p[p[X] + Y + 1], d = p[p[X + 1] + Y + 1];
    return 1.5 * mix(mix(g[a] * fx + h[a] * fy, g[b] * (fx - 1) + h[b] * fy, u),
      mix(g[c] * fx + h[c] * (fy - 1), g[d] * (fx - 1) + h[d] * (fy - 1), u), v);
  };
  const fbm = (x, y, o = 5) => { let s = 0, a = 0.5; for (let i = 0; i < o; i++) { s += a * noise(x, y); a *= 0.5; [x, y] = [x * 1.62 + y * 1.18 + 9.1, y * 1.62 - x * 1.18 + 3.7]; } return s; };
  const ridge = (x, y, o = 6) => {
    let s = 0, a = 0.5, w = 1;
    for (let i = 0; i < o; i++) { let n = 1 - Math.abs(noise(x, y)); n *= n * w; w = clamp(n * 1.8, 0, 1); s += a * n; a *= 0.5; [x, y] = [x * 1.62 + y * 1.18 + 5.3, y * 1.62 - x * 1.18 + 1.9]; }
    return s;
  };
  return { noise, fbm, ridge };
}

function cloud(rand) {
  const d = [];
  const add = (x, y, z, size, c, i) => d.push(x, y, z, size, c[0], c[1], c[2], i);
  return {
    d, add,
    line(a, b, step, size, c, i, jitter = 0) {
      const n = Math.max(1, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / step));
      for (let k = 0; k <= n; k++) { const t = k / n; add(mix(a[0], b[0], t) + (rand() - 0.5) * jitter, mix(a[1], b[1], t) + (rand() - 0.5) * jitter, mix(a[2], b[2], t) + (rand() - 0.5) * jitter, size, c, i * (0.7 + 0.6 * rand())); }
    },
    conifer(x, y, z, h, c, n) { for (let k = 0; k < n; k++) { const t = Math.sqrt(rand()), a = rand() * 6.283, r = t * h * 0.24; add(x + Math.cos(a) * r, y + h * (1 - t) + 0.1, z + Math.sin(a) * r, 0.10, c, 0.25 + 0.5 * rand()); } },
    crown(x, y, z, r, c, n) { for (let k = 0; k < n; k++) { const u = rand() * 1.5 - 0.5, a = rand() * 6.283, q = Math.sqrt(Math.max(0, 1 - u * u)); add(x + Math.cos(a) * q * r, y + r * (0.8 + u), z + Math.sin(a) * q * r, 0.11, c, (0.3 + 0.7 * Math.max(0, u)) * (0.6 + 0.7 * rand())); } },
    // Fixed-length, shuffled buffer: drawing a prefix of it is an even level of detail.
    finish(count) {
      const m = d.length / 8, order = new Uint32Array(m), out = new Float32Array(count * 8);
      for (let i = 0; i < m; i++) order[i] = i;
      for (let i = m - 1; i > 0; i--) { const j = Math.floor(rand() * (i + 1)), t = order[i]; order[i] = order[j]; order[j] = t; }
      for (let i = 0; i < count; i++) { const s = order[i % m] * 8; for (let k = 0; k < 8; k++) out[i * 8 + k] = d[s + k]; if (i >= m) out[i * 8 + 7] = 0; }
      return out;
    },
  };
}

// Shared scaffolding for every builder.
function stage(seed) {
  const rand = rng(seed), N = makeNoise(seed), H = new Float32Array(GRID * GRID), A = new Float32Array(GRID * GRID);
  const pos = (i) => (i + 0.5) * CELL - HALF;
  const each = (f) => { for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) f(pos(i), pos(j), j * GRID + i); };
  // The land is an island in still water: heights fall away towards the rim.
  const rim = (x, z) => { const r = Math.pow(Math.pow(Math.abs(x / HALF), 3) + Math.pow(Math.abs(z / HALF), 3), 1 / 3); return smooth(0.97, 0.76, r + 0.10 * N.noise(x * 0.035, z * 0.035)); };
  const at = (F) => (x, z) => {
    const fx = clamp((x + HALF) / CELL - 0.5, 0, GRID - 1.001), fz = clamp((z + HALF) / CELL - 0.5, 0, GRID - 1.001);
    const i = Math.floor(fx), j = Math.floor(fz), u = fx - i, v = fz - j, k = j * GRID + i;
    return mix(mix(F[k], F[k + 1], u), mix(F[k + GRID], F[k + GRID + 1], u), v);
  };
  // Grade the land towards a path, flat within `flat` units and blended out to `blend`.
  function grade(path, flat, blend, lift = 0) {
    const best = new Float32Array(GRID * GRID).fill(1e9), level = new Float32Array(GRID * GRID), R = Math.ceil(blend / CELL);
    for (const p of path) {
      const ci = Math.round((p[0] + HALF) / CELL - 0.5), cj = Math.round((p[2] + HALF) / CELL - 0.5);
      for (let j = Math.max(0, cj - R); j <= Math.min(GRID - 1, cj + R); j++) for (let i = Math.max(0, ci - R); i <= Math.min(GRID - 1, ci + R); i++) {
        const q = (pos(i) - p[0]) ** 2 + (pos(j) - p[2]) ** 2, k = j * GRID + i;
        if (q < best[k]) { best[k] = q; level[k] = p[1]; }
      }
    }
    for (let k = 0; k < H.length; k++) if (best[k] < blend * blend) H[k] = mix(level[k] + lift, H[k], smooth(flat, blend, Math.sqrt(best[k])));
  }
  return { rand, N, H, A, each, rim, at, grade, pts: cloud(rand), mesh: meshKit(), paths: [] };
}

const curve = (n, f) => Array.from({ length: n + 1 }, (_, i) => f(i / n));
function offsetPath(path, off, lift) {
  return path.map((p, i) => {
    const a = path[Math.max(0, i - 1)], b = path[Math.min(path.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
    return [p[0] - (b[2] - a[2]) / l * off, p[1] + lift, p[2] + (b[0] - a[0]) / l * off];
  });
}
const GOLD = [1.0, 0.62, 0.22], WARM = [1.0, 0.72, 0.38], ICE = [0.42, 0.80, 1.0], WHITE = [0.95, 0.97, 1.0], LAMP = [1.0, 0.50, 0.17];

// ── A mountain highway: ridges, a river and a viaduct ──────────────────────────────────────────
function corridor(s) {
  const { N, H, A, rand, pts, mesh } = s;
  const rx = (z) => 12 * Math.sin(z * 0.036 + 0.35) + 4 * Math.sin(z * 0.083);
  const vx = (z) => rx(z) - 27 * Math.sin((z - 4) * 0.029);
  const deck = (z) => 6.6 + 1.7 * Math.sin(z * 0.024 + 1);
  s.each((x, z, k) => {
    const c = (rx(z) + vx(z)) / 2, d = Math.abs(x - c), half = 9 + Math.abs(rx(z) - vx(z)) / 2;
    const side = smooth(half, half + 50, d);
    let h = 3.6 + 2.6 * N.fbm(x * 0.05, z * 0.05) + side * (5 + 50 * N.ridge(x * 0.0155 + 4, z * 0.0155 + 1.7) ** 1.35);
    h = mix(deck(z) - 0.3, h, smooth(3.4, 15, Math.abs(x - rx(z))));
    h = mix(-3.6, h, smooth(4.6 + N.noise(z * 0.06, 3), 15, Math.abs(x - vx(z))));
    H[k] = mix(-7, h, s.rim(x, z));
    A[k] = clamp(H[k] / 34, 0, 1);
  });
  const at = s.at(H), road = curve(300, (t) => { const z = mix(94, -94, t); return [rx(z), deck(z), z]; });
  mesh.ribbon(road, 2.7, 0.55, [0.030, 0.032, 0.038]);
  for (let z = -90; z < 91; z += 7.5) {
    const y = deck(z), g = at(rx(z), z);
    if (y - g > 1.6) for (const o of [-1.3, 1.3]) {
      mesh.lathe(rx(z) + o, z, [[0.62, g - 1], [0.42, y - 1.1], [0.7, y - 0.5]], 10, [0.10, 0.11, 0.13]);
      for (let h = Math.max(0, g); h < y; h += 0.22) for (let a = 0; a < 5; a++) { const q = rand() * 6.28; pts.add(rx(z) + o + Math.cos(q) * 0.52, h, z + Math.sin(q) * 0.52, 0.06, ICE, 0.5); }
    }
  }
  for (let i = 0; i < 300; i++) {
    const a = road[i], b = road[i + 1], l = offsetPath([a, b], 2.5, 0.12), r = offsetPath([a, b], -2.5, 0.12);
    pts.line(l[0], l[1], 0.045, 0.055, GOLD, 1.0); pts.line(r[0], r[1], 0.045, 0.055, GOLD, 1.0);
    pts.line(l[0].with(1, l[0][1] + 0.42), l[1].with(1, l[1][1] + 0.42), 0.09, 0.05, GOLD, 0.4);
    pts.line(r[0].with(1, r[0][1] + 0.42), r[1].with(1, r[1][1] + 0.42), 0.09, 0.05, GOLD, 0.4);
    if (i % 5 < 2) for (const o of [-1.25, 1.25]) { const q = offsetPath([a, b], o, 0.07); pts.line(q[0], q[1], 0.06, 0.05, WHITE, 0.7); }
    pts.line([a[0], a[1] + 0.07, a[2]], [b[0], b[1] + 0.07, b[2]], 0.07, 0.05, GOLD, 0.55);
    if (i % 12 === 0) for (const o of [-2.9, 2.9]) {
      const p = offsetPath([a, b], o, 0)[0];
      pts.line(p, [p[0], p[1] + 2.6, p[2]], 0.13, 0.04, ICE, 0.3);
      for (let k = 0; k < 7; k++) pts.add(p[0] - Math.sign(o) * 0.35 + (rand() - 0.5) * 0.12, p[1] + 2.62, p[2] + (rand() - 0.5) * 0.12, 0.17, WARM, 2.4);
    }
  }
  for (let i = 0, n = 0; i < 9000 && n < 1500; i++) {
    const x = (rand() - 0.5) * 190, z = (rand() - 0.5) * 190, h = at(x, z);
    if (h < 2.4 || h > 19 || Math.abs(x - rx(z)) < 5.5 || N.noise(x * 0.06, z * 0.06) < -0.12) continue;
    pts.conifer(x, h, z, 1.3 + rand() * 1.5, [0.10, 0.52, 0.52], 20); n++;
  }
  s.paths = [-1.9, -0.7, 0.7, 1.9].map((o) => { const p = offsetPath(road, o, 0.22); return o < 0 ? p : p.reverse(); });
}

// ── A waterfront city with a cable-stayed bridge ───────────────────────────────────────────────
function urban(s) {
  const { N, H, A, rand, pts, mesh } = s, top = new Float32Array(GRID * GRID).fill(-99);
  const shore = (x) => 36 + 5 * Math.sin(x * 0.045 + 1) + 2.5 * N.noise(x * 0.08, 1), BX = 34;
  s.each((x, z, k) => {
    const hill = smooth(-46, -86, z) * (4 + 34 * N.ridge(x * 0.018, z * 0.018 + 6) ** 1.4);
    H[k] = mix(-6, 1.5 + hill, Math.min(smooth(shore(x) + 2.2, shore(x), z), s.rim(x, z)));
    A[k] = clamp(H[k] / 30, 0, 1) * 0.6;
  });
  const at = s.at(H), body = [0.014, 0.017, 0.030];
  const facade = (cx, cz, sx, sz, y0, y1, tone) => {
    const lit = 0.24 + 0.36 * rand();
    for (let y = y0 + 0.5; y < y1 - 0.25; y += 0.62) for (let f = 0; f < 4; f++) {
      const w = f < 2 ? sx : sz;
      for (let u = -w + 0.3; u < w - 0.2; u += 0.5) {
        if (rand() > lit) continue;
        const sg = f % 2 ? 1 : -1, x = f < 2 ? cx + u : cx + sg * (sx + 0.03), z = f < 2 ? cz + sg * (sz + 0.03) : cz + u;
        pts.add(x, y, z, 0.125, rand() < 0.82 ? LAMP : tone, 1.2 + 6.5 * rand() ** 2.4);
      }
    }
    for (const [ax, az, bx, bz] of [[-sx, -sz, sx, -sz], [sx, -sz, sx, sz], [sx, sz, -sx, sz], [-sx, sz, -sx, -sz]]) pts.line([cx + ax, y1 + 0.03, cz + az], [cx + bx, y1 + 0.03, cz + bz], 0.13, 0.05, ICE, 0.75);
    if (y1 > 9) for (const [ax, az] of [[-sx, -sz], [sx, -sz], [sx, sz], [-sx, sz]]) pts.line([cx + ax, y0, cz + az], [cx + ax, y1, cz + az], 0.22, 0.045, ICE, 0.4);
  };
  const place = (cx, cz, sx, sz, h) => {
    const g = at(cx, cz); let y = g + h, tone = rand() < 0.5 ? ICE : [0.72, 0.62, 1.0];
    mesh.box(cx, g - 1, y, cz, sx, sz, body); facade(cx, cz, sx, sz, g, y, tone);
    if (h > 15) { const y2 = y + h * 0.28; mesh.box(cx, y, y2, cz, sx * 0.68, sz * 0.68, body); facade(cx, cz, sx * 0.68, sz * 0.68, y, y2, tone); y = y2; }
    if (h > 24) { mesh.lathe(cx, cz, [[0.16, y], [0.03, y + 6]], 6, body); pts.line([cx, y, cz], [cx, y + 6, cz], 0.12, 0.05, ICE, 0.9); for (let k = 0; k < 5; k++) pts.add(cx, y + 6, cz, 0.22, [1, 0.2, 0.15], 2.4); y += 1; }
    for (let j = Math.floor((cz - sz + HALF) / CELL); j <= (cz + sz + HALF) / CELL; j++) for (let i = Math.floor((cx - sx + HALF) / CELL); i <= (cx + sx + HALF) / CELL; i++) if (i >= 0 && j >= 0 && i < GRID && j < GRID) top[j * GRID + i] = Math.max(top[j * GRID + i], y);
  };
  for (let bx = -88; bx <= 88; bx += 11) for (let bz = -66; bz <= 34; bz += 11) {
    if (Math.abs(bx - BX) < 5 && bz > 20) continue;
    if (bz + 5 > shore(bx) - 1 || s.rim(bx, bz) < 0.95 || at(bx, bz) > 7) continue;
    if (rand() < 0.08) { for (let k = 0; k < 16; k++) pts.crown(bx + (rand() - 0.5) * 7, at(bx, bz), bz + (rand() - 0.5) * 7, 0.6 + rand() * 0.5, [0.10, 0.62, 0.42], 22); continue; }
    const core = Math.exp(-(((bx - 4) / 34) ** 2 + ((bz + 8) / 30) ** 2)), n = rand() < 0.45 ? 1 : 2;
    for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) {
      const sz = 3.9 / n - (n > 1 ? 0.25 : 0.5);
      place(bx + (n > 1 ? (a - 0.5) * 3.9 : 0), bz + (n > 1 ? (b - 0.5) * 3.9 : 0), sz * (0.78 + 0.2 * rand()), sz * (0.78 + 0.2 * rand()), 1.4 + 4.5 * rand() ** 1.6 + core * (n > 1 ? 10 : 30) * (0.25 + 0.75 * rand()));
    }
  }
  // The bridge
  const deckY = (z) => 3.4 + 3 * Math.sin(clamp((z - 26) / 78, 0, 1) * Math.PI), span = curve(160, (t) => { const z = mix(24, 106, t); return [BX, z < 27 ? mix(1.7, deckY(27), (z - 24) / 3) : deckY(z), z]; });
  mesh.ribbon(span, 1.7, 0.4, [0.045, 0.048, 0.060]);
  for (const o of [-1.65, 1.65]) for (let i = 0; i < 160; i++) pts.line([BX + o, span[i][1] + 0.1, span[i][2]], [BX + o, span[i + 1][1] + 0.1, span[i + 1][2]], 0.07, 0.055, ICE, 0.9);
  for (const pz of [48, 82]) {
    const y = deckY(pz);
    for (const o of [-1.9, 1.9]) { mesh.tube([[BX + o * 1.25, -4, pz], [BX + o, y, pz], [BX + o * 0.12, y + 15, pz]], 0.3, 8, [0.12, 0.13, 0.16]); pts.line([BX + o, y, pz], [BX + o * 0.12, y + 15, pz], 0.06, 0.06, WHITE, 0.9); }
    for (let k = 0; k < 6; k++) pts.add(BX, y + 15.4, pz, 0.24, [1, 0.2, 0.15], 2.4);
    for (let k = 1; k <= 9; k++) for (const d of [-1, 1]) for (const o of [-1.6, 1.6]) pts.line([BX + o * 0.15, y + 14.6 - (9 - k) * 0.65, pz], [BX + o, deckY(pz + d * k * 1.8) + 0.1, pz + d * k * 1.8], 0.17, 0.035, ICE, 0.55);
  }
  for (let x = -90; x < 90; x += 0.35) pts.add(x, 1.75, shore(x) - 0.6, 0.10, WARM, 1.1);
  for (const x of [-49.5, -27.5, -5.5, 16.5, 38.5]) { const p = curve(120, (t) => { const z = mix(31, -62, t); return [x, at(x, z) + 0.25, z]; }); s.paths.push(offsetPath(p, 0.8, 0), offsetPath(p, -0.8, 0).reverse()); }
  s.paths.push(offsetPath(span, 0.7, 0.3), offsetPath(span, -0.7, 0.3).reverse());
  s.top = top;
}

// ── An open-pit mine: benches, a spiral haul road and stockpiles ───────────────────────────────
function mining(s) {
  const { N, H, A, rand, pts, mesh } = s, CX = 8, CZ = -2, RIM = 56, FLOOR = 12, LEVELS = 8, TOP = 20;
  const pr = (x, z) => Math.hypot((x - CX) / 1.16, z - CZ) + 3.4 * N.noise(x * 0.03, z * 0.03);
  const piles = [[-60, 30, 12, 9], [-67, 12, 9, 6.5], [-48, 46, 9.5, 7], [74, 32, 10, 7.5], [-70, -28, 9, 6]];
  s.each((x, z, k) => {
    const r = pr(x, z), t = clamp((RIM - r) / (RIM - FLOOR), 0, 1) * LEVELS, f = Math.floor(t);
    let h = TOP - (TOP + 1.7) * (f + smooth(0, 0.34, t - f)) / LEVELS;
    if (t <= 0) h = TOP + 2.2 * N.fbm(x * 0.05, z * 0.05) + smooth(RIM + 12, RIM + 48, r) * 26 * N.ridge(x * 0.016 + 8, z * 0.016) ** 1.4;
    for (const [px, pz, pw, ph] of piles) h += ph * Math.max(0, 1 - Math.hypot(x - px, z - pz) / pw) ** 0.92;
    h += 0.35 * N.fbm(x * 0.35, z * 0.35, 3);
    H[k] = mix(-7, h, s.rim(x, z));
    A[k] = clamp(H[k] / 30, 0, 1);
  });
  const at = s.at(H);
  const haul = curve(420, (t) => {
    const a = 2.5 + t * Math.PI * 3.6, want = mix(RIM + 1, FLOOR - 2, t);
    let r = want;
    for (let i = 0; i < 4; i++) r += want - pr(CX + Math.cos(a) * r * 1.16, CZ + Math.sin(a) * r);
    return [CX + Math.cos(a) * r * 1.16, TOP - (TOP + 1.0) * t, CZ + Math.sin(a) * r];
  });
  s.grade(haul, 1.3, 2.6);
  for (let i = 0; i < 420; i++) for (const o of [-1.25, 1.25]) { const q = offsetPath([haul[i], haul[i + 1]], o, 0.25); pts.line(q[0], q[1], 0.12, 0.07, GOLD, 0.75); }
  // Bench crests traced as survey lines
  for (let l = 0; l < LEVELS; l++) for (let a = 0; a < 6.283; a += 0.0055) {
    const want = RIM - (RIM - FLOOR) * l / LEVELS - 0.1;
    let r = want;
    for (let i = 0; i < 3; i++) r += want - pr(CX + Math.cos(a) * r * 1.16, CZ + Math.sin(a) * r);
    const x = CX + Math.cos(a) * r * 1.16, z = CZ + Math.sin(a) * r;
    pts.add(x, at(x, z) + 0.12, z, 0.065, mixc([1.0, 0.86, 0.6], [0.15, 0.66, 0.85], l / LEVELS), 0.8);
  }
  for (const [px, pz, pw] of piles) for (let i = 0; i < 1500; i++) { const a = rand() * 6.283, r = pw * Math.sqrt(rand()), x = px + Math.cos(a) * r, z = pz + Math.sin(a) * r; pts.add(x, at(x, z) + 0.08, z, 0.07, [1.0, 0.62, 0.26], 0.55 * rand() + 0.2); }
  // Excavators on the benches and floodlight masts
  for (const [x, z, r] of [[36, -6, 0.6], [30, 16, 2.2], [-14, -14, 4], [22, -26, 1.2], [-20, 24, 5.2]]) {
    const y = at(x, z), c = Math.cos(r), n = Math.sin(r), col = [0.24, 0.115, 0.022];
    mesh.box(x, y, y + 0.7, z, 1.1, 0.8, [0.03, 0.03, 0.03], r); mesh.box(x, y + 0.7, y + 1.8, z, 0.85, 0.72, col, r);
    mesh.tube([[x + c * 0.6, y + 1.4, z - n * 0.6], [x + c * 2.2, y + 3.3, z - n * 2.2], [x + c * 3.5, y + 2.1, z - n * 3.5], [x + c * 3.3, y + 0.8, z - n * 3.3]], 0.16, 6, col);
    for (let k = 0; k < 4; k++) pts.add(x + c, y + 2, z - n, 0.22, WARM, 2.4);
  }
  for (let i = 0; i < 26; i++) { const a = i / 26 * 6.283, x = CX + Math.cos(a) * 71, z = CZ + Math.sin(a) * 61, y = at(x, z); if (y < 12) continue; pts.line([x, y, z], [x, y + 4, z], 0.16, 0.05, WARM, 0.35); for (let k = 0; k < 8; k++) pts.add(x + (rand() - 0.5) * 0.3, y + 4.1, z + (rand() - 0.5) * 0.3, 0.2, WARM, 2.2); }
  s.paths = [-0.55, 0.55].flatMap((o) => { const p = offsetPath(haul, o, 0.45); return o < 0 ? [p, p] : [p.reverse(), p]; });
}
const mixc = (a, b, t) => a.map((v, i) => mix(v, b[i], t));

// ── Farmland: parcels coloured by crop health, orchards and a canal ────────────────────────────
function agriculture(s) {
  const { N, H, A, rand, pts, mesh } = s, c = Math.cos(0.32), n = Math.sin(0.32);
  const canal = (z) => 4 + 13 * Math.sin(z * 0.030 + 0.2), PU = 24, PV = 17;
  const health = (h, x, z) => clamp(h + 0.55 * N.fbm(x * 0.055, z * 0.055, 4), 0.03, 1);
  const seeds = new Map();
  const parcel = (x, z) => {
    const u = x * c + z * n, v = -x * n + z * c, a = Math.floor(u / PU), b = Math.floor((v + (a & 1) * 6) / PV), key = a + ':' + b;
    if (!seeds.has(key)) seeds.set(key, { h: rand() < 0.22 ? 0.18 + 0.2 * rand() : 0.55 + 0.4 * rand(), kind: rand() < 0.26 ? 1 : 0, row: rand() < 0.5 });
    const fu = u - a * PU, fv = v + (a & 1) * 6 - b * PV;
    return { ...seeds.get(key), u, v, edge: Math.min(fu, PU - fu, fv, PV - fv) };
  };
  s.each((x, z, k) => {
    const far = smooth(48, 92, Math.hypot(x, z + 10)), f = parcel(x, z);
    let h = 2.0 + 2.0 * N.fbm(x * 0.022, z * 0.022, 3) + far * 20 * N.ridge(x * 0.017 + 2, z * 0.017 + 3) ** 1.5 * smooth(20, -40, z);
    h -= 0.22 * smooth(0.9, 0.2, f.edge);
    h = mix(-1.8, h, smooth(1.7, 5.2, Math.abs(x - canal(z))));
    H[k] = mix(-6, h, s.rim(x, z));
    A[k] = health(f.h, x, z) * smooth(0.2, 0.9, f.edge);
  });
  const at = s.at(H), ramp = CHAPTERS.agriculture.ramp;
  const tint = (v) => (v < 0.5 ? mixc(ramp[0], ramp[1], v * 2) : mixc(ramp[1], ramp[2], v * 2 - 1));
  const world = (u, v) => [u * c - v * n, u * n + v * c];
  for (let u = -96; u < 96; u += 0.95) for (let v = -96; v < 96; v += 0.42) {
    const [x, z] = world(u + (rand() - 0.5) * 0.14, v + (rand() - 0.5) * 0.2), r = Math.hypot(x, z);
    if (r > 90 || rand() < smooth(38, 90, r) * 0.8 || Math.abs(x - canal(z)) < 5) continue;
    const f = parcel(x, z); if (f.kind || f.edge < 0.9) continue;
    const y = at(x, z); if (y < 0.5 || y > 6) continue;
    const q = health(f.h, x, z); pts.add(x, y + 0.12 + 0.55 * rand() * (0.4 + q), z, 0.10, tint(q), 0.35 + 0.5 * rand());
  }
  for (let u = -90; u < 90; u += 2.9) for (let v = -90; v < 90; v += 2.9) {
    const [x, z] = world(u, v), f = parcel(x, z);
    if (!f.kind || f.edge < 1.6 || Math.abs(x - canal(z)) < 6 || Math.hypot(x, z) > 84) continue;
    const y = at(x, z); if (y < 0.6 || y > 7) continue;
    const q = health(f.h, x, z), R = 0.72 + 0.3 * rand();
    mesh.lathe(x, z, [[0.12, y - 0.2], [0.12, y + R * 0.3], [R * 0.8, y + R * 0.65], [R * 0.78, y + R * 1.25], [0.01, y + R * 1.75]], 7, [0.014, 0.036, 0.018]);
    pts.crown(x, y, z, R, tint(q), 46);
  }
  for (let z = -88; z < 88; z += 0.25) for (const o of [-3, 3]) pts.add(canal(z) + o + (rand() - 0.5) * 0.3, at(canal(z) + o, z) + 0.12, z, 0.07, ICE, 0.6);
  for (const [u, v] of [[-22, 9], [30, 24], [44, -20]]) for (let k = 0; k < 4; k++) { const [x, z] = world(u + k * 2.6, v + (k & 1) * 2.4), y = at(x, z); if (y < 0.5) continue; mesh.box(x, y - 0.3, y + 1.3, z, 0.9, 0.7, [0.10, 0.085, 0.075], 0.3); for (let i = 0; i < 6; i++) pts.add(x + (rand() - 0.5) * 1.6, y + 0.8, z + 0.85, 0.12, WARM, 1.6); }
  const flow = curve(200, (t) => { const z = mix(-80, 84, t); return [canal(z), 0.12, z]; });
  s.paths = [-1.2, -0.3, 0.6, 1.4].map((o) => offsetPath(flow, o, 0));
}

// ── A river town under rising flood water ──────────────────────────────────────────────────────
function disaster(s) {
  const { N, H, A, rand, pts, mesh } = s, vx = (z) => 14 * Math.sin(z * 0.030 + 0.6);
  s.each((x, z, k) => {
    const d = Math.abs(x - vx(z)), h = -3 + 5.6 * smooth(5, 26, d) + 6 * smooth(22, 60, d) + smooth(34, 90, d) * 34 * N.ridge(x * 0.017 + 7, z * 0.017 + 2) ** 1.4 + 1.5 * N.fbm(x * 0.045, z * 0.045);
    H[k] = mix(-7, h, s.rim(x, z));
    A[k] = clamp((H[k] + 0.5) / 13, 0, 1);
  });
  const at = s.at(H);
  const route = curve(200, (t) => { const x = mix(17, 62, t), z = 32 - 52 * t + 9 * Math.sin(t * 9); return [x, 0, z]; });
  route.forEach((p) => { p[1] = at(p[0], p[2]) + 0.1; });
  for (let pass = 0; pass < 8; pass++) for (let i = 1; i < 200; i++) route[i][1] = (route[i - 1][1] + route[i][1] * 2 + route[i + 1][1]) / 4;
  s.grade(route, 1.4, 4.2);
  const placed = [];
  for (let i = 0; i < 7000 && placed.length < 330; i++) {
    const x = (rand() - 0.5) * 120, z = (rand() - 0.5) * 130, y = at(x, z);
    if (y < 1.0 || y > 11.5 || rand() < smooth(4, 12, y) * 0.75 || placed.some((p) => (p[0] - x) ** 2 + (p[1] - z) ** 2 < 11) || route.some((p) => (p[0] - x) ** 2 + (p[2] - z) ** 2 < 6)) continue;
    placed.push([x, z]);
    const r = Math.atan2(x - vx(z), 20) + (rand() < 0.5 ? 0 : 1.57), sx = 0.9 + rand() * 0.6, sz = 0.75 + rand() * 0.35, h = 1.2 + rand() * 1.4 + (rand() < 0.1 ? 2.5 : 0), cc = Math.cos(r), sn = Math.sin(r), col = [0.075, 0.080, 0.088];
    const P = (a, b, q) => [x + a * cc + q * sn, y + b, z - a * sn + q * cc];
    mesh.box(x, y - 1, y + h, z, sx, sz, col, r);
    const rf = [0.10, 0.060, 0.050], e = 0.15, ridgeH = h + 0.75;
    mesh.quad(P(-sx - e, h, sz + e), P(sx + e, h, sz + e), P(sx + e, ridgeH, 0), P(-sx - e, ridgeH, 0), [0.7 * sn, 0.7, 0.7 * cc], rf, 0);
    mesh.quad(P(sx + e, h, -sz - e), P(-sx - e, h, -sz - e), P(-sx - e, ridgeH, 0), P(sx + e, ridgeH, 0), [-0.7 * sn, 0.7, -0.7 * cc], rf, 0);
    pts.line(P(-sx, ridgeH, 0), P(sx, ridgeH, 0), 0.10, 0.05, ICE, 0.8);
    for (const q of [-sz - e, sz + e]) pts.line(P(-sx, h, q), P(sx, h, q), 0.13, 0.05, ICE, 0.55);
    if (rand() < 0.6) for (const a of [-0.45, 0.45]) for (const q of [-1, 1]) for (let k = 0; k < 4; k++) pts.add(...P(a * sx + (rand() - 0.5) * 0.2, h * 0.55 + (rand() - 0.5) * 0.25, q * (sz + 0.03)), 0.10, WARM, 1.2);
  }
  for (let i = 0; i < 200; i++) for (const o of [-1.2, 1.2]) { const q = offsetPath([route[i], route[i + 1]], o, 0.22); pts.line(q[0], q[1], 0.09, 0.07, [1.0, 0.56, 0.12], 1.0); }
  for (let i = 0, k = 0; i < 9000 && k < 1100; i++) { const x = (rand() - 0.5) * 180, z = (rand() - 0.5) * 180, y = at(x, z); if (y < 5 || y > 22 || N.noise(x * 0.05, z * 0.05) < -0.1) continue; pts.conifer(x, y, z, 1.4 + rand() * 1.5, [0.14, 0.42, 0.46], 20); k++; }
  s.paths = [offsetPath(route, -0.4, 0.35), offsetPath(route, 0.4, 0.35)];
}

// ── Twin pipelines over dunes, with a pumping station and power poles ──────────────────────────
function pipeline(s) {
  const { N, H, A, rand, pts, mesh } = s, px = (z) => 6 * Math.sin(z * 0.030 + 0.5) - 0.05 * z, creek = (x) => -16 + 7 * Math.sin(x * 0.045);
  s.each((x, z, k) => {
    const w = x * 0.055 + z * 0.028 + 1.3 * N.fbm(x * 0.012, z * 0.012, 3), t = w - Math.floor(w), dune = t < 0.72 ? smooth(0, 0.72, t) : smooth(1, 0.72, t);
    let h = 1.6 + 5.4 * dune * smooth(6, 28, Math.abs(x - px(z))) + 0.9 * N.fbm(x * 0.05, z * 0.05, 3) + smooth(-46, -92, z) * 26 * N.ridge(x * 0.018, z * 0.018 + 5) ** 1.4;
    h = mix(1.5, h, smooth(9, 22, Math.hypot(x - 32, (z - 8) * 0.9)));
    h = mix(-2.4, h, smooth(2.8, 9, Math.abs(z - creek(x))));
    H[k] = mix(-6, h, s.rim(x, z));
    A[k] = clamp(H[k] / 15, 0, 1);
  });
  const at = s.at(H), run = curve(260, (t) => { const z = mix(92, -84, t); return [px(z), 0, z]; });
  run.forEach((p) => { p[1] = Math.max(at(p[0], p[2]), 0.8) + 1.9; });
  for (let pass = 0; pass < 40; pass++) for (let i = 1; i < 260; i++) run[i][1] = (run[i - 1][1] + 2 * run[i][1] + run[i + 1][1]) / 4;
  const steel = [0.19, 0.20, 0.23];
  for (const o of [-1.05, 1.05]) {
    const p = offsetPath(run, o, 0);
    mesh.tube(p, 0.72, 16, steel);
    for (let i = 0; i < 260; i++) {
      for (const a of [0.7, 1.57, 2.44]) pts.line([p[i][0] + Math.cos(a) * 0.74, p[i][1] + Math.sin(a) * 0.74, p[i][2]], [p[i + 1][0] + Math.cos(a) * 0.74, p[i + 1][1] + Math.sin(a) * 0.74, p[i + 1][2]], 0.10, 0.045, ICE, a > 1.5 && a < 1.6 ? 0.8 : 0.35);
      if (i % 9 === 0) for (let k = 0; k < 40; k++) { const a = k / 40 * 6.283; pts.add(p[i][0] + Math.cos(a) * 0.82, p[i][1] + Math.sin(a) * 0.82, p[i][2], 0.06, GOLD, 0.9); }
    }
  }
  for (let i = 4; i < 260; i += 9) { const p = run[i], g = at(p[0], p[2]); mesh.box(p[0], g - 2, p[1] - 0.62, p[2], 1.9, 0.18, [0.07, 0.07, 0.08]); }
  // Pumping station: tanks and manifold
  for (const [x, z, r, h] of [[26, 2, 3.6, 5.2], [35, 0, 3.6, 5.2], [30, 11, 4.4, 6.4], [41, 9, 3.2, 4.4]]) {
    const y = at(x, z);
    mesh.lathe(x, z, [[r, y - 1], [r, y + h], [r * 0.55, y + h + 0.75], [0.01, y + h + 0.95]], 36, [0.20, 0.205, 0.23]);
    for (const q of [0.12, 0.5, 1]) for (let a = 0; a < 6.283; a += 0.035) pts.add(x + Math.cos(a) * (r + 0.05), y + h * q, z + Math.sin(a) * (r + 0.05), 0.055, q === 1 ? GOLD : ICE, 0.8);
    for (let a = 0; a < 6.283; a += 0.02) pts.add(x + Math.cos(a) * (r + 0.05), y + ((a * 2.2) % 1) * h, z + Math.sin(a) * (r + 0.05), 0.05, WARM, 0.35);
    for (let k = 0; k < 8; k++) pts.add(x, y + h + 1.2, z, 0.2, WARM, 1.8);
  }
  const link = curve(30, (t) => [mix(px(8) + 1, 26, t), at(mix(px(8), 26, t), 8) + 1.5 + Math.sin(t * Math.PI) * 0.3, 8]); mesh.tube(link, 0.45, 12, steel);
  for (let i = 0; i < 30; i++) pts.line([link[i][0], link[i][1] + 0.48, 8], [link[i + 1][0], link[i + 1][1] + 0.48, 8], 0.08, 0.05, ICE, 0.8);
  // Power line beside the pipeline
  const poles = curve(11, (t) => { const z = mix(84, -78, t), x = px(z) - 15; return [x, at(x, z), z]; });
  poles.forEach((p, i) => {
    const [x, y, z] = p, T = y + 9;
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { mesh.tube([[x + a * 0.8, y - 0.5, z + b * 0.8], [x + a * 0.18, T, z + b * 0.18]], 0.055, 4, [0.13, 0.14, 0.16]); pts.line([x + a * 0.8, y, z + b * 0.8], [x + a * 0.18, T, z + b * 0.18], 0.12, 0.045, ICE, 0.55); }
    for (let h = 0; h < 6; h++) { const w0 = mix(0.8, 0.18, h / 6), w1 = mix(0.8, 0.18, (h + 1) / 6); pts.line([x - w0, y + h * 1.5, z + w0], [x + w1, y + (h + 1) * 1.5, z + w1], 0.14, 0.04, ICE, 0.4); pts.line([x + w0, y + h * 1.5, z + w0], [x - w1, y + (h + 1) * 1.5, z + w1], 0.14, 0.04, ICE, 0.4); }
    for (const h of [T - 1.8, T - 0.3]) { mesh.box(x, h, h + 0.12, z, 1.9, 0.07, [0.13, 0.14, 0.16]); pts.line([x - 1.9, h + 0.1, z], [x + 1.9, h + 0.1, z], 0.10, 0.05, ICE, 0.7); }
    if (i) { const q = poles[i - 1]; for (const h of [7.2, 8.7]) for (const o of [-1.8, 1.8]) for (let t = 0; t <= 1; t += 0.008) pts.add(mix(q[0], x, t) + o, mix(q[1], y, t) + h - 1.5 * 4 * t * (1 - t), mix(q[2], z, t), 0.035, ICE, 0.45); }
  });
  s.paths = [-1.05, 1.05].flatMap((o) => { const p = offsetPath(run, o, 0.76); return [p, p]; });
}

const BUILDERS = { corridor, urban, mining, agriculture, disaster, pipeline };
const SEEDS = { corridor: 17, urban: 41, mining: 23, agriculture: 71, disaster: 7, pipeline: 59 };

// Ambient occlusion (height against its blurred surroundings) and soft sun visibility.
function light(H, top, sun) {
  const T = GRID * GRID, tmp = new Float32Array(T), blurred = new Float32Array(T);
  const blur = (src, R) => {
    const pass = (from, to, step, other) => {
      for (let l = 0; l < GRID; l++) {
        const o = l * other; let sum = 0;
        for (let i = -R; i <= R; i++) sum += from[o + clamp(i, 0, GRID - 1) * step];
        for (let i = 0; i < GRID; i++) { to[o + i * step] = sum / (2 * R + 1); sum += from[o + Math.min(GRID - 1, i + R + 1) * step] - from[o + Math.max(0, i - R) * step]; }
      }
    };
    pass(src, tmp, 1, GRID); pass(tmp, blurred, GRID, 1);
    return blurred;
  };
  const ao = new Float32Array(T).fill(1), vis = new Float32Array(T);
  for (const [R, k] of [[4, 0.20], [18, 0.055]]) { const b = blur(top, R); for (let i = 0; i < T; i++) ao[i] *= clamp(1 - (b[i] - H[i]) * k, 0.22, 1.12); }
  const l = Math.hypot(sun[0], sun[2]), dx = sun[0] / l, dz = sun[2] / l, slope = sun[1] / l;
  for (let j = 0; j < GRID; j++) for (let i = 0; i < GRID; i++) {
    const h = H[j * GRID + i]; let block = 0;
    for (let d = 1.5; d < 150 && block < 1; d *= 1.24) {
      const a = Math.round(i + dx * d), b = Math.round(j + dz * d);
      if (a < 0 || b < 0 || a >= GRID || b >= GRID) break;
      const w = d * CELL; block = Math.max(block, (top[b * GRID + a] - h - slope * w) / (0.35 + w * 0.07));
    }
    vis[j * GRID + i] = 1 - clamp(block, 0, 1);
  }
  return { ao, vis };
}

export function buildForm(id, count) {
  const s = stage(SEEDS[id]);
  BUILDERS[id](s);
  const top = s.top ? s.top.map((v, i) => Math.max(v, s.H[i])) : s.H;
  const { ao, vis } = light(s.H, top, CHAPTERS[id].sun);
  const field = new Float32Array(GRID * GRID * 4);
  for (let i = 0; i < GRID * GRID; i++) { field[i * 4] = s.H[i]; field[i * 4 + 1] = ao[i]; field[i * 4 + 2] = vis[i]; field[i * 4 + 3] = s.A[i]; }
  // Resample each path to a fixed number of evenly spaced points.
  const paths = new Float32Array(PATHS * PATH_LEN * 4);
  for (let r = 0; r < PATHS; r++) {
    const p = s.paths[r % s.paths.length], L = [0];
    for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1], p[i][2] - p[i - 1][2]));
    for (let i = 0, k = 0; i < PATH_LEN; i++) {
      const d = i / (PATH_LEN - 1) * L[L.length - 1];
      while (k < p.length - 2 && L[k + 1] < d) k++;
      const t = clamp((d - L[k]) / (L[k + 1] - L[k] || 1), 0, 1), o = (r * PATH_LEN + i) * 4;
      for (let c = 0; c < 3; c++) paths[o + c] = mix(p[k][c], p[k + 1][c], t);
      paths[o + 3] = L[L.length - 1];
    }
  }
  return { id, field, top: Float32Array.from(top), points: s.pts.finish(count), paths, ...s.mesh.done(), raw: s.pts.d.length / 8 };
}
