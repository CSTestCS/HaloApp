// Hard-surface panel engine.
// A panel is a 2D outline that is extruded with chamfered edges, finely
// tessellated, then bent onto a surface of revolution so it hugs a helmet,
// torso or pauldron. This gives crisp armor plates with real silhouettes
// (diagonal cuts, notches, inset vents) instead of simple bands.
import * as THREE from 'three';

const cache = new Map();

/** Make a radius-lookup function from a [radius, h] profile (ascending h). */
export function profileFn(prof) {
  return (h) => {
    if (h <= prof[0][1]) return prof[0][0];
    for (let i = 0; i < prof.length - 1; i++) {
      const [r0, y0] = prof[i], [r1, y1] = prof[i + 1];
      if (h >= y0 && h <= y1) return r0 + (r1 - r0) * ((h - y0) / (y1 - y0 || 1));
    }
    return prof[prof.length - 1][0];
  };
}

function densify(pts, maxEdge) {
  const out = [];
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length];
    const n = Math.max(1, Math.ceil(Math.hypot(x1 - x0, y1 - y0) / maxEdge));
    for (let k = 0; k < n; k++) out.push([x0 + ((x1 - x0) * k) / n, y0 + ((y1 - y0) * k) / n]);
  }
  return out;
}
function area(pts) { let a = 0; for (let i = 0; i < pts.length; i++) { const [x0, y0] = pts[i], [x1, y1] = pts[(i + 1) % pts.length]; a += x0 * y1 - x1 * y0; } return a / 2; }
function inset(pts, d) {
  const n = pts.length, out = [];
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n], p1 = pts[i], p2 = pts[(i + 1) % n];
    let ax = p1[0] - p0[0], ay = p1[1] - p0[1], bx = p2[0] - p1[0], by = p2[1] - p1[1];
    const la = Math.hypot(ax, ay) || 1, lb = Math.hypot(bx, by) || 1;
    const n1 = [-ay / la, ax / la], n2 = [-by / lb, bx / lb];
    let mx = n1[0] + n2[0], my = n1[1] + n2[1]; const ml = Math.hypot(mx, my) || 1; mx /= ml; my /= ml;
    const cos = Math.max(0.35, mx * n1[0] + my * n1[1]);
    out.push([p1[0] + (mx * d) / cos, p1[1] + (my * d) / cos]);
  }
  return out;
}
function inside(pts, x, y) {
  let c = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const [xi, yi] = pts[i], [xj, yj] = pts[j];
    if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
}
function segDist(x, y, a, b) {
  const dx = b[0] - a[0], dy = b[1] - a[1]; const l = dx * dx + dy * dy || 1;
  const t = Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / l));
  return Math.hypot(x - a[0] - t * dx, y - a[1] - t * dy);
}
function subTri(A, B, C, k, push) {
  // uniform barycentric subdivision into k*k triangles
  const P = (i, j) => { const a = 1 - (i + j) / k, b = i / k, c = j / k; return [A[0] * a + B[0] * b + C[0] * c, A[1] * a + B[1] * b + C[1] * c]; };
  for (let i = 0; i < k; i++) for (let j = 0; j < k - i; j++) {
    push(P(i, j), P(i + 1, j), P(i, j + 1));
    if (i + j < k - 1) push(P(i + 1, j), P(i + 1, j + 1), P(i, j + 1));
  }
}
function cap(loop, maxEdge, push) {
  const contour = loop.map(([x, y]) => new THREE.Vector2(x, y));
  const faces = THREE.ShapeUtils.triangulateShape(contour, []);
  for (const [a, b, c] of faces) {
    const A = loop[a], B = loop[b], C = loop[c];
    const L = Math.max(Math.hypot(A[0] - B[0], A[1] - B[1]), Math.hypot(B[0] - C[0], B[1] - C[1]), Math.hypot(C[0] - A[0], C[1] - A[1]));
    const k = Math.max(1, Math.min(24, Math.ceil(L / maxEdge)));
    const ccw = (B[0] - A[0]) * (C[1] - A[1]) - (B[1] - A[1]) * (C[0] - A[0]) > 0;
    if (ccw) subTri(A, B, C, k, push); else subTri(A, C, B, k, push);
  }
}

// returns { pos: Float32Array (u, v, z), kind: Uint8Array per vertex: 0 front, 1 back, 2 side }
function buildRaw(outline, depth, bevel, maxEdge) {
  let pts = outline.slice();
  if (area(pts) < 0) pts.reverse();
  pts = densify(pts, maxEdge);
  const top = bevel > 0 ? inset(pts, bevel) : pts;
  const zb = Math.max(0, depth - bevel);
  const P = [], K = [];
  const tri = (a, b, c, kind) => { P.push(...a, ...b, ...c); K.push(kind, kind, kind); };
  cap(top, maxEdge, (a, b, c) => tri([a[0], a[1], depth], [b[0], b[1], depth], [c[0], c[1], depth], 0));
  cap(pts, maxEdge, (a, b, c) => tri([a[0], a[1], 0], [c[0], c[1], 0], [b[0], b[1], 0], 1));
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    const a0 = [pts[i][0], pts[i][1], 0], b0 = [pts[j][0], pts[j][1], 0];
    const a1 = [pts[i][0], pts[i][1], zb], b1 = [pts[j][0], pts[j][1], zb];
    tri(a0, b0, b1, 2); tri(a0, b1, a1, 2);
    if (bevel > 0) {
      const a2 = [top[i][0], top[i][1], depth], b2 = [top[j][0], top[j][1], depth];
      tri(a1, b1, b2, 2); tri(a1, b2, a2, 2);
    }
  }
  return { pos: new Float32Array(P), kind: new Uint8Array(K) };
}

/**
 * outline: [[u, v], ...] in meters on the surface (u = arc length around the
 * axis, v = height along the axis). opts:
 *   r(v)     surface radius at height v (required)
 *   d        extra offset from the surface (default 0)
 *   depth    plate thickness, bevel: chamfer size
 *   phi0     angle where u = 0 sits (0 = front / +z for axis 'y')
 *   lift(u,v) extra outward offset per point (for peaks/flares)
 *   axis     'y' (helmets, torsos, pads) or 'z' (heads lying forward)
 *   key      cache key (required for caching; pass a unique string)
 */
export function panelGeometry(outline, o) {
  const key = o.key && `${o.key}|${outline.join(';')}|${o.d}|${o.depth}|${o.bevel}|${o.phi0}`;
  if (key && cache.has(key)) return cache.get(key);
  const depth = o.depth ?? 0.012, bevel = o.bevel ?? 0.004;
  const { pos, kind } = buildRaw(outline, depth, bevel, o.maxEdge ?? 0.012);
  const R = o.r, d = o.d || 0, phi0 = o.phi0 || 0, lift = o.lift;
  const nor = new Float32Array(pos.length);
  const map = (u, v, z, outp, i) => {
    const base = Math.max(0.02, R(v));
    const rr = base + d + z + (lift ? lift(u, v) : 0);
    const th = phi0 + u / base;
    if (o.axis === 'z') { outp[i] = rr * Math.sin(th); outp[i + 1] = rr * Math.cos(th); outp[i + 2] = v; }
    else { outp[i] = rr * Math.sin(th); outp[i + 1] = v; outp[i + 2] = rr * Math.cos(th); }
  };
  const src = pos.slice();
  const t1 = [0, 0, 0], t2 = [0, 0, 0], e = 0.0015;
  for (let i = 0; i < pos.length; i += 3) {
    const u = src[i], v = src[i + 1], z = src[i + 2];
    map(u, v, z, pos, i);
    const kd = kind[i / 3];
    if (kd !== 2) {
      // analytic normal of the offset surface: cross of the u and v tangents
      map(u + e, v, z, t1, 0); map(u, v + e, z, t2, 0);
      const ax = t1[0] - pos[i], ay = t1[1] - pos[i + 1], az = t1[2] - pos[i + 2];
      const bx = t2[0] - pos[i], by = t2[1] - pos[i + 1], bz = t2[2] - pos[i + 2];
      let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
      const l = Math.hypot(nx, ny, nz) || 1; const sg = kd === 0 ? 1 : -1;
      nor[i] = (sg * nx) / l; nor[i + 1] = (sg * ny) / l; nor[i + 2] = (sg * nz) / l;
    }
  }
  // flat normals for the side walls and chamfers
  for (let i = 0; i < pos.length; i += 9) {
    if (kind[i / 3] !== 2) continue;
    const ax = pos[i + 3] - pos[i], ay = pos[i + 4] - pos[i + 1], az = pos[i + 5] - pos[i + 2];
    const bx = pos[i + 6] - pos[i], by = pos[i + 7] - pos[i + 1], bz = pos[i + 8] - pos[i + 2];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx;
    const l = Math.hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l;
    for (let k = 0; k < 9; k += 3) { nor[i + k] = nx; nor[i + k + 1] = ny; nor[i + k + 2] = nz; }
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  out.setAttribute('uv', new THREE.BufferAttribute(new Float32Array((pos.length / 3) * 2), 2));
  if (key) cache.set(key, out);
  return out;
}

export function panel(outline, mat, o) {
  const m = new THREE.Mesh(panelGeometry(outline, o), mat);
  return m;
}

// ---------------------------------------------------------------- outline helpers
/** rectangle with chamfered corners: [u0,v0,u1,v1], c = chamfer (or [tl,tr,br,bl]) */
export function chamferRect(u0, v0, u1, v1, c = 0.006) {
  const [tl, tr, br, bl] = Array.isArray(c) ? c : [c, c, c, c];
  return [
    [u0 + bl, v0], [u1 - br, v0], [u1, v0 + br], [u1, v1 - tr], [u1 - tr, v1], [u0 + tl, v1], [u0, v1 - tl], [u0, v0 + bl],
  ];
}
export const mirrorU = (pts) => pts.map(([u, v]) => [-u, v]).reverse();
