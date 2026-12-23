// WebGL2 renderer and simulation for the 3D world. DOM-free apart from the canvas; see mount.js
// for how it is attached to pages.
import { CHAPTERS, VIEWS } from './chapters.js';
import { GRID, HALF, PATHS, PATH_LEN } from './grid.js';
import { STRIDE } from './kit.js';
import { PROGRAMS } from './shaders.js';
import { buildDrone, MOTORS, ROTOR } from './drone.js';

const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const mix = (a, b, t) => a + (b - a) * t;
const ease = (t) => t * t * (3 - 2 * t);
const MORPH_SECONDS = 2.8, REVEAL_SECONDS = 3.6, DRONE_SCALE = 2.1, BEAM_SEGMENTS = 44, TRAIL = 9;

const mul = (a, b) => { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k]; return o; };
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm = (a) => { const l = Math.hypot(...a) || 1; return a.map((x) => x / l); };
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];

export function createWorld(canvas, { view: firstView, loadForm, small = false, still = false }) {
  const gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, powerPreference: 'high-performance', failIfMajorPerformanceCaveat: true });
  if (!gl) return null;
  const hdr = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float'));
  if (!hdr) return null;
  const maxPoint = Math.min(gl.getParameter(gl.ALIASED_POINT_SIZE_RANGE)[1], 90);
  const quality = small
    ? { ratio: 1.5, scale: 1, ground: 90000, points: 48000, samples: 0, reflection: 0.4, land: 200 }
    : { ratio: 1.5, scale: 1, ground: 230000, points: 90000, samples: 4, reflection: 0.5, land: 360 };
  const pointCount = quality.points;

  // ── GL helpers ────────────────────────────────────────────────────────────────────────────────
  const programs = {};
  for (const [name, [vs, fs]] of Object.entries(PROGRAMS)) {
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); }
    gl.linkProgram(p);
    programs[name] = { p };
  }
  for (const [name, entry] of Object.entries(programs)) {
    const { p } = entry;
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`${name}: ${gl.getProgramInfoLog(p)} ${gl.getAttachedShaders(p).map((s) => gl.getShaderInfoLog(s)).join(' ')}`);
    entry.uniforms = Array.from({ length: gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) }, (_, i) => {
      const { name: full, type } = gl.getActiveUniform(p, i);
      return { name: full.replace('[0]', ''), type, at: gl.getUniformLocation(p, full) };
    });
  }
  const U = {};   // values shared by every program this frame
  function use(name, extra = {}) {
    const { p, uniforms } = programs[name]; let unit = 0;
    gl.useProgram(p);
    for (const { name: n, type, at } of uniforms) {
      const v = n in extra ? extra[n] : U[n];
      if (type === gl.SAMPLER_2D) { gl.activeTexture(gl.TEXTURE0 + unit); gl.bindTexture(gl.TEXTURE_2D, v); gl.uniform1i(at, unit++); }
      else if (type === gl.FLOAT) gl.uniform1f(at, v);
      else if (type === gl.FLOAT_VEC2) gl.uniform2fv(at, v);
      else if (type === gl.FLOAT_VEC3) gl.uniform3fv(at, v);
      else if (type === gl.FLOAT_VEC4) gl.uniform4fv(at, v);
      else gl.uniformMatrix4fv(at, false, v);
    }
  }
  function texture(w, h, internal, format, type, data, filter = gl.LINEAR, wrap = gl.CLAMP_TO_EDGE) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filter);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, wrap);
    return t;
  }
  function target(w, h, depth) {
    const tex = texture(w, h, gl.RGBA16F, gl.RGBA, gl.HALF_FLOAT, null), fbo = gl.createFramebuffer(); let rb;
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    if (depth) { rb = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, rb); gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rb); }
    return { tex, fbo, w, h, free() { gl.deleteTexture(tex); gl.deleteFramebuffer(fbo); if (rb) gl.deleteRenderbuffer(rb); } };
  }
  function multisampled(w, h, samples) {
    const fbo = gl.createFramebuffer(), rbs = [gl.createRenderbuffer(), gl.createRenderbuffer()];
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    [[gl.RGBA16F, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]].forEach(([format, slot], i) => { gl.bindRenderbuffer(gl.RENDERBUFFER, rbs[i]); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, samples, format, w, h); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, slot, gl.RENDERBUFFER, rbs[i]); });
    return { fbo, w, h, ok: gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE, free() { rbs.forEach((r) => gl.deleteRenderbuffer(r)); gl.deleteFramebuffer(fbo); } };
  }
  // attributes: [location, size, offset]; all floats
  function vao(buffer, stride, attributes, indices) {
    const v = gl.createVertexArray(); gl.bindVertexArray(v); gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    for (const [loc, size, offset] of attributes) { gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, stride * 4, offset * 4); }
    if (indices) { gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, indices, gl.STATIC_DRAW); }
    gl.bindVertexArray(null);
    return v;
  }
  const buffer = (data, usage = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, usage); return b; };
  const solid = ({ vertices, indices }) => ({ vao: vao(buffer(vertices), STRIDE, [[0, 3, 0], [1, 3, 3], [2, 4, 6]], indices), n: indices.length });
  const empty = gl.createVertexArray();
  const fullscreen = () => { gl.bindVertexArray(empty); gl.drawArrays(gl.TRIANGLES, 0, 3); };

  // ── Static geometry ───────────────────────────────────────────────────────────────────────────
  function landMesh(n) {
    const v = new Float32Array((n + 1) ** 2 * 2), idx = new Uint32Array(n * n * 6);
    for (let j = 0, k = 0; j <= n; j++) for (let i = 0; i <= n; i++) { v[k++] = i / n * 2 - 1; v[k++] = j / n * 2 - 1; }
    for (let j = 0, k = 0; j < n; j++) for (let i = 0; i < n; i++) { const a = j * (n + 1) + i, b = a + n + 1; idx.set([a, b, a + 1, a + 1, b, b + 1], k); k += 6; }
    return { vao: vao(buffer(v), 2, [[0, 2, 0]], idx), n: idx.length };
  }
  const land = landMesh(quality.land), landFar = landMesh(140);
  const waterVao = vao(buffer(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1])), 2, [[0, 2, 0]]);
  const drone = solid(buildDrone());
  let seed = 9; const rand = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
  const fill = (n, f) => { const a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = f(i); return a; };
  const groundVao = (() => {
    const n = quality.ground, d = new Float32Array(n * 5);
    // Denser towards the middle of the world, where cameras look
    for (let i = 0; i < n; i++) { const c = () => { const u = rand() * 2 - 1; return Math.sign(u) * Math.abs(u) ** 1.25 * 0.97; }; d.set([c(), c(), rand(), rand() ** 1.7, rand()], i * 5); }
    return vao(buffer(d), 5, [[0, 4, 0], [1, 1, 4]]);
  })();
  const flowCount = (small ? 420 : 900) * TRAIL;
  const flowVao = (() => { const d = new Float32Array(flowCount * 5); for (let i = 0; i < flowCount; i += TRAIL) { const c = [rand(), rand(), rand(), rand()]; for (let t = 0; t < TRAIL; t++) d.set([...c, t], (i + t) * 5); } return vao(buffer(d), 5, [[0, 4, 0], [1, 1, 4]]); })();
  const moteCount = small ? 260 : 700, moteVao = vao(buffer(fill(moteCount * 4, rand)), 4, [[0, 4, 0]]);
  const rainCount = small ? 1500 : 3600, rainVao = (() => { const d = new Float32Array(rainCount * 8); for (let i = 0; i < rainCount; i++) { const c = [rand(), rand(), rand(), rand()]; d.set(c, i * 8); d.set(c, i * 8 + 4); } return vao(buffer(d), 4, [[0, 4, 0]]); })();
  const glowData = new Float32Array((BEAM_SEGMENTS * 3 + 24) * 6), glowBuffer = buffer(glowData, gl.DYNAMIC_DRAW), glowVao = vao(glowBuffer, 6, [[0, 3, 0], [1, 3, 3]]);

  // Tiling noise: value in R, gradient in G and B.
  const noise = (() => {
    const n = 256, h = new Float32Array(n * n);
    for (let o = 0, f = 8, a = 0.5; o < 5; o++, f *= 2, a *= 0.52) {
      const g = fill(f * f, rand);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x / n * f, v = y / n * f, i = Math.floor(u), j = Math.floor(v), s = ease(u - i), t = ease(v - j), q = (a1, b1) => g[(b1 % f) * f + a1 % f]; h[y * n + x] += a * mix(mix(q(i, j), q(i + 1, j), s), mix(q(i, j + 1), q(i + 1, j + 1), s), t); }
    }
    const d = new Uint8Array(n * n * 4);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const at = (a, b) => h[((b + n) % n) * n + (a + n) % n], k = (y * n + x) * 4; d[k] = clamp(at(x, y) * 262, 0, 255); d[k + 1] = clamp(128 + (at(x + 1, y) - at(x - 1, y)) * 900, 0, 255); d[k + 2] = clamp(128 + (at(x, y + 1) - at(x, y - 1)) * 900, 0, 255); d[k + 3] = 255; }
    const t = texture(n, n, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, d, gl.LINEAR, gl.REPEAT);
    gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    return t;
  })();

  // ── Landscapes ────────────────────────────────────────────────────────────────────────────────
  const forms = new Map();
  async function ensure(id) {
    if (!forms.has(id)) forms.set(id, loadForm(id, pointCount).then(async (f) => {
      // Upload in slices, one per frame, so a landscape arriving mid-scroll doesn't cause a hitch
      const breathe = () => new Promise((r) => { setTimeout(r, 20); });
      const form = { id, top: f.top, path: f.paths.slice(0, PATH_LEN * 4) }, rows = 64;
      if (disposed) return null;
      form.land = texture(GRID, GRID, gl.RGBA16F, gl.RGBA, gl.FLOAT, null);
      for (let y = 0; y < GRID; y += rows) {
        gl.bindTexture(gl.TEXTURE_2D, form.land);
        gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, y, GRID, rows, gl.RGBA, gl.FLOAT, f.field, y * GRID * 4);
        if (A) await breathe();
        if (disposed) return null;
      }
      form.points = buffer(f.points);
      if (A) await breathe();
      if (disposed) return null;
      form.paths = texture(PATH_LEN, PATHS, gl.RGBA32F, gl.RGBA, gl.FLOAT, f.paths, gl.NEAREST);
      form.mesh = solid(f);
      return form;
    }));
    return forms.get(id);
  }
  let A = null, B = null, pairVao = null, morph = 0, morphing = false, morphRate = 1, wanted = null, reveal = still ? 1 : 0;
  function pair(a, b) {
    A = a; B = b;
    if (pairVao) gl.deleteVertexArray(pairVao);
    pairVao = gl.createVertexArray(); gl.bindVertexArray(pairVao);
    [[a, 0], [b, 2]].forEach(([f, loc]) => { gl.bindBuffer(gl.ARRAY_BUFFER, f.points); for (const k of [0, 1]) { gl.enableVertexAttribArray(loc + k); gl.vertexAttribPointer(loc + k, 4, gl.FLOAT, false, 32, k * 16); } });
    gl.bindVertexArray(null);
  }
  const topAt = (f, x, z) => { const i = clamp(Math.round((x + HALF) / (2 * HALF) * GRID - 0.5), 0, GRID - 1), j = clamp(Math.round((z + HALF) / (2 * HALF) * GRID - 0.5), 0, GRID - 1); return f.top[j * GRID + i]; };
  const surfaceAt = (x, z) => (Math.abs(x) > HALF || Math.abs(z) > HALF ? U.uLevel : Math.max(U.uLevel, mix(topAt(A, x, z), topAt(B, x, z), ease(morph))));

  async function go(id) {
    wanted = id;
    const next = await ensure(id);
    if (disposed || wanted !== id || !next) return;
    if (!A) { pair(next, next); dirty(); return; }
    if (morphing) { morphRate = 2.6; return; }           // finish the current one quickly, then continue
    if (B.id === id) return;
    if (still) { pair(next, next); clearPaint = true; dirty(); return; }
    pair(B, next); morph = 0; morphing = true; morphRate = 1; focus = [camera.tx, camera.tz]; dirty();
  }

  // ── Camera, drone and interaction state ───────────────────────────────────────────────────────
  const KEYS = ['tx', 'ty', 'tz', 'dist', 'yaw', 'pitch', 'fov', 'sx', 'sy'];
  let view = VIEWS[firstView] || VIEWS.home, disposed = false, focus = [0, 0], clearPaint = true, narrow = small;
  const goal = () => { const v = narrow && view.m ? { ...view, ...view.m } : view; return { tx: v.target[0], ty: v.target[1], tz: v.target[2], dist: v.dist, yaw: v.yaw, pitch: v.pitch, fov: v.fov, sx: v.shift[0], sy: v.shift[1] }; };
  let lead = goal(), camera = goal();
  const orbit = { yaw: 0, pitch: 0, toYaw: 0, toPitch: 0, hoverX: 0, hoverY: 0 };
  const pointer = { x: 0, y: 0, active: false, last: -1e9, hit: null, strength: 0 };
  const craft = { p: [10, 24, 26], v: [0, 0, 0], a: [0, 0, 0], heading: Math.PI, speed: 0, route: 0.3, way: 1, prev: null, half: 7 };
  const pulses = [0, 1, 2].map(() => ({ x: 0, z: 0, t: -99 }));
  let time = 0, paused = false, pulseIndex = 0, labels = [];
  let basis = { eye: [0, 20, 80], right: [1, 0, 0], up: [0, 1, 0], fwd: [0, 0, -1], tx: 1, ty: 1 };

  function ray(x, y) {
    const { right, up, fwd, tx, ty } = basis, a = (x - camera.sx) * tx, b = (y - camera.sy) * ty;
    return norm(fwd.map((f, i) => f + right[i] * a + up[i] * b));
  }
  function pick(x, y) {
    if (!A) return null;
    const d = ray(x, y), e = basis.eye;
    for (let t = 2, step = 0.6; t < 260; t += step, step *= 1.012) {
      const p = [e[0] + d[0] * t, e[1] + d[1] * t, e[2] + d[2] * t];
      const ground = surfaceAt(p[0], p[2]);
      if (p[1] <= ground) return Math.max(Math.abs(p[0]), Math.abs(p[2])) < HALF * 0.92 ? [p[0], ground, p[2]] : null;
    }
    return null;
  }
  function autopilot(dt) {
    // Fly up and down the landscape's main path
    const [from, to] = view.follow ? [0.12, 0.88] : view.route || [0.26, 0.6];
    craft.route += craft.way * dt * (view.follow ? 0.020 : 0.034);
    if (craft.route > to) craft.way = -1; else if (craft.route < from) craft.way = 1;
    const k = Math.round(clamp(craft.route, 0, 1) * (PATH_LEN - 1)) * 4, P = B.path, s = Math.sin(time * 0.33) * (view.follow ? 1.5 : 6);
    return [P[k] + s, P[k + 2] + Math.cos(time * 0.27) * 3];
  }
  function simulate(dt) {
    time += dt;
    if (reveal < 1) reveal = Math.min(1, reveal + dt / REVEAL_SECONDS);
    if (morphing) {
      morph = Math.min(1, morph + dt * morphRate / MORPH_SECONDS);
      if (morph >= 1) { const f = B; pair(f, f); morph = 0; morphing = false; if (wanted !== f.id) go(wanted); }
    }
    const flying = pointer.hit && !view.follow && time - pointer.last < 4.5;
    const [gx, gz] = flying ? [pointer.hit[0], pointer.hit[2]] : autopilot(dt);
    const ahead = Math.max(surfaceAt(gx, gz), surfaceAt(craft.p[0], craft.p[2]), surfaceAt(craft.p[0] + craft.v[0] * 0.5, craft.p[2] + craft.v[2] * 0.5));
    const want = [clamp(gx, -86, 86), ahead + (view.follow ? 7.5 : 9.5) + Math.sin(time * 0.9) * 0.35, clamp(gz, -86, 86)];
    for (let i = 0; i < 3; i++) {
      const pull = clamp(want[i] - craft.p[i], -16, 16) * (i === 1 ? 3.2 : 2.6) - craft.v[i] * (i === 1 ? 3.0 : 2.2);
      craft.a[i] = mix(craft.a[i], clamp(pull, -34, 34), 1 - Math.exp(-dt * 9));
      craft.v[i] += craft.a[i] * dt; craft.p[i] += craft.v[i] * dt;
    }
    craft.speed = Math.hypot(craft.v[0], craft.v[2]);
    if (craft.speed > 0.8) { let d = Math.atan2(craft.v[0], craft.v[2]) - craft.heading; d = Math.atan2(Math.sin(d), Math.cos(d)); craft.heading += d * (1 - Math.exp(-dt * Math.min(2.6, craft.speed * 0.5))); }
    pointer.strength = mix(pointer.strength, pointer.hit && time - pointer.last < 3 ? 1 : 0, 1 - Math.exp(-dt * 7));
    for (const l of labels) { const near = Math.hypot(l.x - craft.p[0], l.z - craft.p[2]) < 13 || (pointer.hit && pointer.strength > 0.5 && Math.hypot(l.x - pointer.hit[0], l.z - pointer.hit[2]) < 9); l.heat = near ? Math.min(1, l.heat + dt * 3) : Math.max(0, l.heat - dt / 7); }
  }
  function moveCamera(dt) {
    const g = goal(), k = still ? 1 : 1 - Math.exp(-dt * 3.4); let moving = 0;
    for (const n of KEYS) { lead[n] = mix(lead[n], g[n], k); const next = mix(camera[n], lead[n], k); moving += Math.abs(next - camera[n]); camera[n] = next; }
    const q = still ? 1 : 1 - Math.exp(-dt * 5);
    for (const [a, b] of [['yaw', 'toYaw'], ['pitch', 'toPitch']]) { const next = mix(orbit[a], orbit[b], q); moving += Math.abs(next - orbit[a]); orbit[a] = next; }
    const hx = pointer.active && !still ? pointer.x : 0, hy = pointer.active && !still ? pointer.y : 0;
    orbit.hoverX = mix(orbit.hoverX, hx, q * 0.5); orbit.hoverY = mix(orbit.hoverY, hy, q * 0.5); moving += Math.abs(orbit.hoverX - hx) + Math.abs(orbit.hoverY - hy);
    const drift = still ? 0 : 1, w = view.follow ? 2.2 : 1;
    const yaw = camera.yaw + orbit.yaw + orbit.hoverX * 0.10 * w + Math.sin(time * 0.11) * 0.055 * drift * w;
    const pitch = clamp(camera.pitch + orbit.pitch - orbit.hoverY * 0.045 + Math.sin(time * 0.083 + 1) * 0.012 * drift, 0.05, 1.35);
    const T = view.follow ? craft.p.map((v, i) => v + [0, -0.25, 0][i]) : [camera.tx, camera.ty, camera.tz], base = view.follow ? craft.heading : 0;
    // The opening move: start high and far, settle into the frame
    const open = still ? 0 : (1 - ease(clamp(reveal * 1.05, 0, 1))) ** 1.5, D = camera.dist * (1 + open * 0.45), P = pitch + open * 0.22;
    const eye = [T[0] + D * Math.sin(yaw + base + open * 0.35) * Math.cos(P), T[1] + D * Math.sin(P), T[2] + D * Math.cos(yaw + base + open * 0.35) * Math.cos(P)];
    if (A) eye[1] = Math.max(eye[1], surfaceAt(eye[0], eye[2]) + (view.follow ? 1.2 : 3));
    const fwd = norm(T.map((v, i) => v - eye[i])), right = norm(cross(fwd, [0, 1, 0])), up = cross(right, fwd);
    const ty = Math.tan(camera.fov * Math.PI / 360), tx = ty * canvas.width / canvas.height;
    basis = { eye, right, up, fwd, tx, ty };
    const near = 0.4, far = 1400;
    const proj = new Float32Array([1 / tx, 0, 0, 0, 0, 1 / ty, 0, 0, -camera.sx, -camera.sy, (far + near) / (near - far), -1, 0, 0, 2 * far * near / (near - far), 0]);
    const look = new Float32Array([right[0], up[0], -fwd[0], 0, right[1], up[1], -fwd[1], 0, right[2], up[2], -fwd[2], 0, -dot(right, eye), -dot(up, eye), dot(fwd, eye), 1]);
    U.uVP = mul(proj, look); U.uEye = eye; U.uRight = right; U.uUp = up; U.uFwd = fwd; U.uLens = [tx, ty, camera.sx, camera.sy];
    U.uFocusD = D; U.uAper = view.follow ? 0.055 : 0.10;
    return moving > 0.0015;
  }

  // ── Frame ─────────────────────────────────────────────────────────────────────────────────────
  let rt = null, frame = 0, last = 0, visible = true, onframe = null, settle = 0, slow = 0, timed = 0, spent = 0;
  const paint = target(512, 512);
  function resize() {
    const ratio = Math.min(devicePixelRatio || 1, quality.ratio) * quality.scale;
    let w = Math.max(2, Math.round(canvas.clientWidth * ratio)), h = Math.max(2, Math.round(canvas.clientHeight * ratio));
    const cap = small ? 1.3e6 : 3.4e6, over = Math.sqrt(w * h / cap); if (over > 1) { w = Math.round(w / over); h = Math.round(h / over); }
    if (rt && rt.w === w && rt.h === h && rt.samples === quality.samples) return;
    if (rt) { rt.scene.free(); rt.refl.free(); rt.ms?.free(); rt.bloom.forEach((b) => b.free()); }
    canvas.width = w; canvas.height = h; narrow = canvas.clientWidth < 760;
    rt = { w, h, samples: quality.samples, scene: target(w, h, !quality.samples), refl: target(Math.ceil(w * quality.reflection), Math.ceil(h * quality.reflection), true), bloom: [], ms: null };
    if (quality.samples) { rt.ms = multisampled(w, h, Math.min(quality.samples, gl.getParameter(gl.MAX_SAMPLES))); if (!rt.ms.ok) { rt.ms.free(); quality.samples = 0; rt.w = 0; resize(); return; } }
    for (let i = 0, a = w, b = h; i < 6 && Math.min(a, b) > 12; i++) { a = Math.ceil(a / 2); b = Math.ceil(b / 2); rt.bloom.push(target(a, b)); }
  }
  const bind = (t) => { gl.bindFramebuffer(gl.FRAMEBUFFER, t ? t.fbo : null); gl.viewport(0, 0, t ? t.w : canvas.width, t ? t.h : canvas.height); };
  const additive = () => { gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ONE); gl.depthMask(false); };
  const opaque = () => { gl.disable(gl.BLEND); gl.depthMask(true); };

  function atmosphere() {
    const a = CHAPTERS[A.id], b = CHAPTERS[B.id], m = ease(clamp(morph * 1.15, 0, 1)), v3 = (k) => a[k].map((x, i) => mix(x, b[k][i], m)), f = (k) => mix(a[k], b[k], m);
    U.uSun = norm(v3('sun')); U.uSunCol = v3('sunCol'); U.uZenith = v3('zenith'); U.uHorizon = v3('horizon'); U.uWater = v3('water');
    U.uRamp = a.ramp.flatMap((c, i) => c.map((x, j) => mix(x, b.ramp[i][j], m))); U.uRock = a.rock.flatMap((c, i) => c.map((x, j) => mix(x, b.rock[i][j], m)));
    U.uFog = f('fog') * (narrow ? 0.78 : 1) * (view.follow ? 1.15 : 1); U.uMist = f('mist'); U.uContour = f('contour'); U.uFlood = f('flood'); U.uTint = f('tint'); U.uFlowI = f('flowGain'); U.uStars = f('stars'); U.uRain = f('rain'); U.uExpo = f('expo');
    U.uLevel = U.uFlood * (2.9 - 2.5 * Math.cos(time * 0.30));
    U.uFlow = (morph < 0.5 ? a : b).flow.flat(); U.uPaths = (morph < 0.5 ? A : B).paths; U.uFlowA = morphing ? Math.abs(1 - 2 * morph) : 1; U.uFlowT = time;
    U.uLandA = A.land; U.uLandB = B.land; U.uMorph = morph; U.uReveal = reveal; U.uFocus = focus; U.uTime = time; U.uNoise = noise; U.uPaint = paint.tex; U.uBase = still ? 0.7 : 0.13;
    U.uPulse = pulses.flatMap((p) => { const age = time - p.t; return [p.x, p.z, age, age < 4 ? Math.exp(-age * 1.15) : 0]; });
    U.uProbe = pointer.hit ? [pointer.hit[0], pointer.hit[2], pointer.strength, 0] : [0, 0, 0, 0];
  }
  function placeDrone() {
    const { p, a, heading, v } = craft, tiltF = clamp((a[0] * Math.sin(heading) + a[2] * Math.cos(heading)) * 0.016 + craft.speed * 0.010, -0.5, 0.5), tiltS = clamp((a[0] * Math.cos(heading) - a[2] * Math.sin(heading)) * 0.018, -0.5, 0.5);
    const f0 = [Math.sin(heading), 0, Math.cos(heading)], s0 = [Math.cos(heading), 0, -Math.sin(heading)];
    const up = norm([f0[0] * tiltF + s0[0] * tiltS, 1, f0[2] * tiltF + s0[2] * tiltS]), side = norm(cross(up, f0)), fw = cross(side, up), S = DRONE_SCALE;
    const rise = (1 - ease(clamp(reveal * 1.6 - 0.35, 0, 1))) * 40, y = p[1] + rise;
    U.uModel = new Float32Array([...side.map((x) => x * S), 0, ...up.map((x) => x * S), 0, ...fw.map((x) => x * S), 0, p[0], y, p[2], 1]);
    const world = (q) => [0, 1, 2].map((i) => [p[0], y, p[2]][i] + S * (side[i] * q[0] + up[i] * q[1] + fw[i] * q[2]));
    const alt = y - surfaceAt(p[0], p[2]); craft.half = mix(craft.half, clamp(alt * 0.72, 4, 9), 0.08);
    const on = clamp((reveal - 0.55) * 3, 0, 1) * (rise < 1 ? 1 : 0);
    U.uDrone = [p[0], y, p[2], on]; U.uBeam = [f0[0], f0[2], craft.half, 0]; U.uHub = MOTORS.flat();
    // Laser curtain: a fan from the LiDAR puck to the ground
    const o = world([0, -0.24, -0.02]); let k = 0; const put = (q, a1, b1, c1) => { glowData.set([...q, a1, b1, c1], k); k += 6; };
    const hit = (u) => { const s = (u * 2 - 1) * craft.half, x = p[0] - f0[2] * s, z = p[2] + f0[0] * s; return [x, surfaceAt(x, z) + 0.05, z]; };
    let prev = hit(0);
    for (let i = 1; i <= BEAM_SEGMENTS; i++) { const next = hit(i / BEAM_SEGMENTS), m = (i - 0.5) / BEAM_SEGMENTS; put(o, m, 0, 0); put(prev, (i - 1) / BEAM_SEGMENTS, 1, 0); put(next, i / BEAM_SEGMENTS, 1, 0); prev = next; }
    MOTORS.forEach(([x, h, z], i) => { const c = [[-1, -1], [1, -1], [1, 1], [-1, 1]], sgn = i === 0 || i === 3 ? 1 : 2; for (const j of [0, 1, 2, 0, 2, 3]) put(world([x + c[j][0] * ROTOR, h + 0.06, z + c[j][1] * ROTOR]), c[j][0], c[j][1], sgn); });
    gl.bindBuffer(gl.ARRAY_BUFFER, glowBuffer); gl.bufferSubData(gl.ARRAY_BUFFER, 0, glowData);
    U.uAmt = on;
    const at = [p[0], p[2]], from = craft.prev || at; craft.prev = at;
    bind(paint); gl.disable(gl.DEPTH_TEST);
    if (clearPaint) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); clearPaint = false; }
    gl.enable(gl.BLEND); gl.blendEquation(gl.FUNC_ADD);
    const keep = morphing ? 0.965 : 0.99885; gl.blendColor(keep, keep, keep, keep); gl.blendFunc(gl.ZERO, gl.CONSTANT_COLOR); use('fade'); fullscreen();
    const w = pulses[(pulseIndex + 2) % 3], age = time - w.t;
    gl.blendEquation(gl.MAX); gl.blendFunc(gl.ONE, gl.ONE);
    use('stroke', { uSeg: [...from, ...at], uAmt: on, uRing: age < 1.6 ? [w.x, w.z, age * 34, Math.exp(-age * 0.8)] : [0, 0, 0, 0] }); fullscreen();
    gl.blendEquation(gl.FUNC_ADD); opaque();
  }
  function scene(mirror) {
    const h = mirror ? rt.refl.h : rt.h, part = mirror ? 0.35 : 1, mir = mirror ? [-1, 2 * U.uLevel] : [1, 0];
    U.uMir = mir; U.uProj = h / (2 * basis.ty); U.uMaxPx = Math.min(maxPoint, h * 0.075); U.uGain = mirror ? 1.7 : 1;
    gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); opaque(); gl.clear(gl.DEPTH_BUFFER_BIT);
    const L = mirror ? landFar : land; use('land'); gl.bindVertexArray(L.vao); gl.drawElements(gl.TRIANGLES, L.n, gl.UNSIGNED_INT, 0);
    const I = new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
    const body = (f, grow) => { if (grow <= 0.01) return; use('solid', { uModel: I, uSpin: 0, uGrow: grow, uGloss: 0.8, uBoost: 0.12 }); gl.bindVertexArray(f.mesh.vao); gl.drawElements(gl.TRIANGLES, f.mesh.n, gl.UNSIGNED_INT, 0); };
    const up = clamp(reveal * 1.6 - 0.6, 0, 1);
    if (morphing) { body(A, 1 - clamp(morph * 2.4, 0, 1)); body(B, clamp(morph * 2.4 - 1.4, 0, 1)); } else body(B, up);
    use('solid', { uSpin: 31, uGrow: 1, uGloss: 1.7, uBoost: view.follow ? 0.75 : 1.5 }); gl.bindVertexArray(drone.vao); gl.drawElements(gl.TRIANGLES, drone.n, gl.UNSIGNED_INT, 0);
    if (!mirror) { use('water', { uRefl: rt.refl.tex, uPx: [1 / rt.w, 1 / rt.h] }); gl.bindVertexArray(waterVao); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
    use('sky', { uMirror: mirror ? -1 : 1 }); fullscreen();
    additive();
    use('ground'); gl.bindVertexArray(groundVao); gl.drawArrays(gl.POINTS, 0, Math.floor(quality.ground * part));
    use('point'); gl.bindVertexArray(pairVao); gl.drawArrays(gl.POINTS, 0, Math.floor(quality.points * (mirror ? 0.6 : 1)));
    use('flow'); gl.bindVertexArray(flowVao); gl.drawArrays(gl.POINTS, 0, flowCount);
    if (!mirror) {
      use('mote'); gl.bindVertexArray(moteVao); gl.drawArrays(gl.POINTS, 0, moteCount);
      if (U.uRain > 0.01) { use('rain'); gl.bindVertexArray(rainVao); gl.drawArrays(gl.LINES, 0, rainCount * 2); }
    }
    use('glow'); gl.bindVertexArray(glowVao); gl.drawArrays(gl.TRIANGLES, 0, BEAM_SEGMENTS * 3 + 24);
    opaque();
  }
  function render() {
    placeDrone();
    bind(rt.refl); scene(true);
    bind(rt.ms || rt.scene); scene(false);
    if (rt.ms) { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, rt.ms.fbo); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, rt.scene.fbo); gl.blitFramebuffer(0, 0, rt.w, rt.h, 0, 0, rt.w, rt.h, gl.COLOR_BUFFER_BIT, gl.NEAREST); }
    gl.disable(gl.DEPTH_TEST);
    rt.bloom.forEach((b, i) => { const s = i ? rt.bloom[i - 1] : rt.scene; bind(b); use('down', { uTex: s.tex, uPx: [1 / s.w, 1 / s.h], uKnee: i ? 0 : 0.55 }); fullscreen(); });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = rt.bloom.length - 1; i > 0; i--) { const s = rt.bloom[i], d = rt.bloom[i - 1]; bind(d); use('up', { uTex: s.tex, uPx: [1 / s.w, 1 / s.h], uAmt: 0.92 }); fullscreen(); }
    opaque(); bind(null); use('final', { uTex: rt.scene.tex, uBloom: rt.bloom[0].tex, uFade: still ? 1 : clamp(reveal * 5, 0, 1) }); fullscreen();
  }
  function adapt(ms) {
    // Step quality down (never up) when frames are consistently slow.
    if (ms > 200) return;
    spent += ms; if (++timed < 40) return;
    const mean = spent / timed; timed = spent = 0;
    slow = mean > 24 ? slow + 1 : 0;
    if (slow < 2) return;
    slow = 0;
    if (quality.samples) quality.samples = 0;
    else if (quality.scale > 0.6) quality.scale -= 0.15;
    else if (quality.ground > 50000) { quality.ground = Math.floor(quality.ground * 0.6); quality.points = Math.floor(quality.points * 0.75); }
    else return;
    resize();
  }
  function tick(now) {
    frame = 0;
    if (disposed || !visible || document.hidden || !A || gl.isContextLost()) return;
    const raw = last ? now - last : 16; last = now;
    const dt = Math.min(raw, 50) / 1000, live = !paused && !still;
    resize();
    if (live) simulate(dt); else if (still) { const k = Math.round(0.42 * (PATH_LEN - 1)) * 4; craft.p = [B.path[k] + 3, topAt(B, B.path[k] + 3, B.path[k + 2]) + 11, B.path[k + 2]]; }
    else pointer.strength = pointer.hit && pointer.active ? 1 : 0;
    atmosphere();
    const moving = moveCamera(dt);
    render();
    if (live) adapt(raw);
    onframe?.(api);
    if (live || moving) schedule(); else if (settle > 0) { settle--; schedule(); }
  }
  function schedule() { if (!frame && !disposed) frame = requestAnimationFrame(tick); }
  function dirty() { settle = 3; schedule(); }
  U.uLevel = 0; U.uSpin = 0;

  const api = {
    // Move the camera to a named view, morphing the land if the view belongs to another chapter.
    setView(name) { const v = VIEWS[name]; if (!v || v === view) return; view = v; orbit.toYaw = orbit.toPitch = 0; go(v.chapter); dirty(); },
    start: () => go(view.chapter),
    preload: (id) => ensure(id),
    setLabels(list) { labels = list.map(([text, x, z, up]) => ({ text, x, z, up, heat: 0 })); },
    get labels() {
      return labels.map((l) => {
        const y = B ? topAt(B, l.x, l.z) + l.up : 0, m = U.uVP, w = m[3] * l.x + m[7] * y + m[11] * l.z + m[15];
        return { text: l.text, x: ((m[0] * l.x + m[4] * y + m[8] * l.z + m[12]) / w * 0.5 + 0.5) * canvas.clientWidth, y: (0.5 - (m[1] * l.x + m[5] * y + m[9] * l.z + m[13]) / w * 0.5) * canvas.clientHeight, a: w > 0 && !morphing && reveal === 1 ? (still ? 1 : l.heat) : 0 };
      });
    },
    get chapter() { return view.chapter; }, get follow() { return !!view.follow; }, get quality() { return { ...quality, w: canvas.width, h: canvas.height }; },
    get probe() { return pointer.hit && pointer.strength > 0.3 ? { x: pointer.x, y: pointer.y, elevation: pointer.hit[1] } : null; },
    hover(x, y) { pointer.x = x; pointer.y = y; pointer.active = true; pointer.last = time; pointer.hit = pick(x, y); dirty(); },
    leave() { pointer.active = false; dirty(); },
    orbitBy(yaw, pitch) { orbit.toYaw = clamp(orbit.toYaw + yaw, -1.5, 1.5); orbit.toPitch = clamp(orbit.toPitch + pitch, -0.5, 0.8); dirty(); },
    orbitHome() { orbit.toYaw = orbit.toPitch = 0; dirty(); },
    // Send a LiDAR ping out from a point on the ground.
    ping(x, y) { const h = pick(x, y); if (!h || still || paused) return false; Object.assign(pulses[pulseIndex], { x: h[0], z: h[2], t: time }); pulseIndex = (pulseIndex + 1) % 3; pointer.hit = h; pointer.last = time; return true; },
    pause(v) { paused = v; last = 0; dirty(); },
    show(v) { visible = v; last = 0; if (v) dirty(); },
    onFrame(f) { onframe = f; },
    redraw: dirty,
    dispose() { disposed = true; cancelAnimationFrame(frame); gl.getExtension('WEBGL_lose_context')?.loseContext(); },
  };
  // Run the simulation ahead so screenshots don't have to wait for it.
  if (import.meta.env.DEV) api.advance = (seconds) => {
    if (!A) return false;
    for (let t = 0; t < seconds; t += 1 / 30) { simulate(1 / 30); atmosphere(); moveCamera(1 / 30); placeDrone(); }
    dirty();
    return !morphing;
  };
  return api;
}
