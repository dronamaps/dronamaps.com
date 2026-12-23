// Small geometry kit: indexed triangle meshes with [position, normal, colour + emission] vertices.
export const STRIDE = 10;

export function meshKit() {
  const v = [], idx = [];
  const vert = (p, n, c, e) => (v.push(p[0], p[1], p[2], n[0], n[1], n[2], c[0], c[1], c[2], e), v.length / STRIDE - 1);
  const quad = (a, b, c, d, n, col, e) => {
    const i = vert(a, n, col, e); vert(b, n, col, e); vert(c, n, col, e); vert(d, n, col, e);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  };
  // A grid of points turned into a smooth surface; normals come from neighbouring points.
  function surface(nu, nv, at, col, e = 0, wrapV = true) {
    const base = v.length / STRIDE, P = [];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(at(i / nu, j / nv));
    const g = (i, j) => P[Math.min(nu, Math.max(0, i)) * (nv + 1) + (wrapV ? (j + nv) % nv : Math.min(nv, Math.max(0, j)))];
    for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) {
      const a = g(i - 1, j), b = g(i + 1, j), c = g(i, j - 1), d = g(i, j + 1);
      const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], w = [d[0] - c[0], d[1] - c[1], d[2] - c[2]];
      let n = [w[1] * u[2] - w[2] * u[1], w[2] * u[0] - w[0] * u[2], w[0] * u[1] - w[1] * u[0]];
      const l = Math.hypot(...n) || 1;
      n = n.map((x) => x / l);
      const k = i / nu;
      vert(P[i * (nv + 1) + j], n, typeof col === 'function' ? col(k, j / nv) : col, typeof e === 'function' ? e(k, j / nv) : e);
    }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) {
      const a = base + i * (nv + 1) + j, b = a + nv + 1;
      idx.push(a, b, a + 1, a + 1, b, b + 1);
    }
  }
  function box(cx, y0, y1, cz, sx, sz, col, rot = 0, e = 0) {
    const c = Math.cos(rot), s = Math.sin(rot);
    const at = (x, y, z) => [cx + x * c + z * s, y, cz - x * s + z * c];
    const n = (x, z) => [x * c + z * s, 0, -x * s + z * c];
    quad(at(-sx, y1, -sz), at(-sx, y1, sz), at(sx, y1, sz), at(sx, y1, -sz), [0, 1, 0], col, e);
    quad(at(-sx, y0, sz), at(sx, y0, sz), at(sx, y1, sz), at(-sx, y1, sz), n(0, 1), col, e);
    quad(at(sx, y0, -sz), at(-sx, y0, -sz), at(-sx, y1, -sz), at(sx, y1, -sz), n(0, -1), col, e);
    quad(at(sx, y0, sz), at(sx, y0, -sz), at(sx, y1, -sz), at(sx, y1, sz), n(1, 0), col, e);
    quad(at(-sx, y0, -sz), at(-sx, y0, sz), at(-sx, y1, sz), at(-sx, y1, -sz), n(-1, 0), col, e);
  }
  // Tube along a polyline; `r` may be a number or a function of t.
  function tube(pts, r, seg, col, e = 0) {
    const n = pts.length - 1;
    surface(n, seg, (u, w) => {
      const i = Math.round(u * n), a = pts[Math.max(0, i - 1)], b = pts[Math.min(n, i + 1)], p = pts[i];
      let t = [b[0] - a[0], b[1] - a[1], b[2] - a[2]];
      const l = Math.hypot(...t) || 1;
      t = t.map((x) => x / l);
      const ref = Math.abs(t[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0];
      let s = [t[1] * ref[2] - t[2] * ref[1], t[2] * ref[0] - t[0] * ref[2], t[0] * ref[1] - t[1] * ref[0]];
      const sl = Math.hypot(...s) || 1;
      s = s.map((x) => x / sl);
      const q = [s[1] * t[2] - s[2] * t[1], s[2] * t[0] - s[0] * t[2], s[0] * t[1] - s[1] * t[0]];
      const an = w * Math.PI * 2, R = typeof r === 'function' ? r(u) : r, ca = Math.cos(an) * R, sa = Math.sin(an) * R;
      return [p[0] + s[0] * ca + q[0] * sa, p[1] + s[1] * ca + q[1] * sa, p[2] + s[2] * ca + q[2] * sa];
    }, col, e);
  }
  // Surface of revolution around a vertical axis. profile: [[radius, y], ...]
  function lathe(cx, cz, profile, seg, col, e = 0) {
    for (let i = 0; i + 1 < profile.length; i++) {
      const [r0, y0] = profile[i], [r1, y1] = profile[i + 1], ny = r0 - r1, nr = y1 - y0, l = Math.hypot(ny, nr) || 1;
      const base = v.length / STRIDE;
      for (let j = 0; j <= seg; j++) {
        const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), n = [c * nr / l, ny / l, s * nr / l];
        vert([cx + c * r0, y0, cz + s * r0], n, col, e); vert([cx + c * r1, y1, cz + s * r1], n, col, e);
        if (j < seg) { const k = base + j * 2; idx.push(k, k + 1, k + 2, k + 2, k + 1, k + 3); }
      }
    }
  }
  // Flat road deck of given half width and thickness along points.
  function ribbon(pts, half, thick, col) {
    const L = pts.map((p, i) => {
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
      return [-(b[2] - a[2]) / l, (b[0] - a[0]) / l];
    });
    for (let i = 0; i + 1 < pts.length; i++) {
      const p = pts[i], q = pts[i + 1], [px, pz] = L[i], [qx, qz] = L[i + 1];
      const A = [p[0] - px * half, p[1], p[2] - pz * half], B = [p[0] + px * half, p[1], p[2] + pz * half];
      const C = [q[0] + qx * half, q[1], q[2] + qz * half], D = [q[0] - qx * half, q[1], q[2] - qz * half];
      const dn = (x) => [x[0], x[1] - thick, x[2]];
      quad(A, B, C, D, [0, 1, 0], col, 0);
      quad(dn(A), A, D, dn(D), [-px, 0, -pz], col, 0);
      quad(B, dn(B), dn(C), C, [px, 0, pz], col, 0);
    }
  }
  return {
    vert, quad, surface, box, tube, lathe, ribbon,
    done: () => ({ vertices: new Float32Array(v), indices: new Uint32Array(idx) }),
  };
}
