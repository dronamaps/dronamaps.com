// The survey drone, modelled in code. +z is forward, +y is up; motors sit at MOTORS.
import { meshKit } from './kit.js';

export const MOTORS = [[1.32, 0.30, 1.12], [-1.32, 0.30, 1.12], [1.32, 0.30, -1.12], [-1.32, 0.30, -1.12]];
export const ROTOR = 0.98;

const SHELL = [0.036, 0.040, 0.050], DARK = [0.014, 0.015, 0.018], TRIM = [0.020, 0.110, 0.420], METAL = [0.085, 0.090, 0.105];

export function buildDrone() {
  const m = meshKit();
  const mix = (a, b, t) => a + (b - a) * t;
  // Superellipse cross-sections lofted along z: [z, half width, half height, centre y]
  const loft = (S, seg, power, col, e = 0) => m.surface(S.length * 6, seg, (u, w) => {
    const f = u * (S.length - 1), i = Math.min(S.length - 2, Math.floor(f)), t = f - i, k = t * t * (3 - 2 * t);
    const [z, hw, hh, cy] = S[i].map((v, c) => mix(v, S[i + 1][c], c ? k : t));
    const a = w * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
    return [Math.sign(c) * Math.abs(c) ** power * hw, cy + Math.sign(s) * Math.abs(s) ** power * hh, z];
  }, col, e);
  // Fuselage: a rounded body, blunter at the nose than at the tail
  m.surface(44, 36, (u, w) => {
    const q = -Math.cos(u * Math.PI), p = q > 0 ? 3.2 : 2.1, fat = Math.max(0, 1 - Math.abs(q) ** p) ** 0.5;
    const a = w * Math.PI * 2, c = Math.cos(a), k = Math.sin(a);
    return [Math.sign(c) * Math.abs(c) ** 0.72 * 0.42 * fat, 0.10 - 0.07 * Math.max(0, q) ** 2 + Math.sign(k) * Math.abs(k) ** 0.72 * 0.215 * fat, 0.03 + q * 1.08];
  }, (u, w) => (w > 0.17 && w < 0.33 && u > 0.26 && u < 0.72 ? TRIM : SHELL));
  // Canopy and battery deck
  loft([[-0.62, 0.02, 0.02, 0.26], [-0.55, 0.20, 0.07, 0.27], [0.10, 0.24, 0.10, 0.27], [0.52, 0.15, 0.07, 0.22], [0.64, 0.02, 0.02, 0.18]], 28, 0.7, DARK);
  // Status strip, faintly lit
  for (const x of [-1, 1]) m.tube(Array.from({ length: 13 }, (_, i) => { const t = i / 12; return [x * (0.405 - 0.10 * (2 * t - 0.9) ** 2), 0.085, mix(-0.55, 0.66, t)]; }), 0.011, 6, [0.2, 0.6, 1.0], 3.2);
  MOTORS.forEach(([x, y, z], i) => {
    const sx = Math.sign(x), sz = Math.sign(z);
    m.tube(Array.from({ length: 15 }, (_, k) => { const t = k / 14; return [mix(sx * 0.26, x, t), 0.10 + 0.10 * t * t + 0.03 * Math.sin(t * 3.14), mix(sz * 0.42, z, t)]; }), (t) => mix(0.105, 0.052, t), 14, SHELL);
    m.lathe(x, z, [[0.01, y - 0.24], [0.115, y - 0.22], [0.135, y - 0.14], [0.135, y - 0.10]], 26, DARK);
    m.lathe(x, z, [[0.142, y - 0.10], [0.142, y - 0.015], [0.10, y + 0.01], [0.045, y + 0.02], [0.045, y + 0.06], [0.01, y + 0.075]], 26, METAL);
    // Navigation lights: green to starboard, red to port, white strobe lines aft
    m.lathe(x, z, [[0.137, y - 0.165], [0.139, y - 0.145]], 26, sz > 0 ? (sx > 0 ? [0.1, 1.0, 0.45] : [1.0, 0.10, 0.08]) : [0.75, 0.88, 1.0], 2.6);
    // Rotor blades, two per motor; the shader spins them (emission < 0 marks a blade)
    for (const s of [0, Math.PI]) m.surface(12, 8, (u, w) => {
      const r = mix(0.05, ROTOR, u), chord = 0.075 * (0.55 + 1.6 * u * (1 - u) + 0.35 * (1 - u)) * (u > 0.96 ? 0.5 : 1), a = w * Math.PI * 2;
      const px = Math.cos(a) * chord, py = Math.sin(a) * 0.010 + Math.cos(a) * 0.026 * (1 - 0.6 * u);
      return [x + Math.cos(s) * r - Math.sin(s) * px, y + 0.055 + py, z + Math.sin(s) * r + Math.cos(s) * px];
    }, DARK, -1 - i);
  });
  // Landing skids
  for (const x of [-1, 1]) {
    for (const z of [-0.36, 0.40]) m.tube([[x * 0.28, -0.04, z], [x * 0.42, -0.26, z * 1.05], [x * 0.50, -0.50, z * 1.1]], 0.024, 8, DARK);
    m.tube([[x * 0.50, -0.46, -0.72], [x * 0.50, -0.51, -0.62], [x * 0.50, -0.51, 0.62], [x * 0.50, -0.45, 0.76]], 0.030, 8, DARK);
  }
  // LiDAR puck with a glowing scan ring, then the camera gimbal at the nose
  m.lathe(0, -0.02, [[0.19, -0.10], [0.205, -0.14], [0.205, -0.20]], 36, METAL);
  m.lathe(0, -0.02, [[0.196, -0.20], [0.196, -0.265]], 36, [0.15, 0.62, 1.0], 2.6);
  m.lathe(0, -0.02, [[0.205, -0.265], [0.205, -0.33], [0.17, -0.36], [0.01, -0.365]], 36, DARK);
  const ball = (cx, cy, cz, r, col, e = 0) => m.surface(16, 20, (u, w) => { const a = u * Math.PI, b = w * Math.PI * 2; return [cx + Math.sin(a) * Math.cos(b) * r, cy + Math.cos(a) * r, cz + Math.sin(a) * Math.sin(b) * r]; }, col, e);
  m.tube([[-0.19, -0.04, 0.78], [-0.19, -0.19, 0.84]], 0.03, 8, METAL); m.tube([[0.19, -0.04, 0.78], [0.19, -0.19, 0.84]], 0.03, 8, METAL);
  ball(0, -0.19, 0.84, 0.150, SHELL);
  m.tube([[0, -0.205, 0.95], [0, -0.215, 1.02]], 0.085, 22, DARK);
  ball(0, -0.212, 0.985, 0.062, [0.05, 0.16, 0.36], 0.35);
  // GNSS mast
  m.lathe(0, -0.72, [[0.018, 0.2], [0.018, 0.50], [0.085, 0.52], [0.085, 0.56], [0.01, 0.585]], 18, METAL);
  return m.done();
}
