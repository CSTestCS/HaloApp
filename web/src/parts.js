// Geometry helpers and shared materials for the procedural armor models.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const geoCache = new Map();
function cached(key, make) {
  let g = geoCache.get(key);
  if (!g) { g = make(); geoCache.set(key, g); }
  return g;
}

function mesh(geo, mat) {
  const m = new THREE.Mesh(geo, mat);
  m.castShadow = false; m.receiveShadow = false;
  return m;
}

export function place(o, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, s) {
  o.position.set(x, y, z);
  o.rotation.set(rx, ry, rz);
  if (s !== undefined) {
    if (Array.isArray(s)) o.scale.set(s[0], s[1], s[2]); else o.scale.setScalar(s);
  }
  return o;
}

export function group(parent, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
  const g = new THREE.Group();
  place(g, x, y, z, rx, ry, rz);
  if (parent) parent.add(g);
  return g;
}

export function rbox(w, h, d, r, mat) {
  r = Math.min(r, w / 2 - 0.001, h / 2 - 0.001, d / 2 - 0.001);
  return mesh(cached(`rb${w},${h},${d},${r}`, () => new RoundedBoxGeometry(w, h, d, 2, r)), mat);
}

export function box(w, h, d, mat) {
  return mesh(cached(`b${w},${h},${d}`, () => new THREE.BoxGeometry(w, h, d)), mat);
}

export function cap(r, len, mat) {
  return mesh(cached(`c${r},${len}`, () => new THREE.CapsuleGeometry(r, len, 4, 12)), mat);
}

export function sph(r, mat, ws = 20, hs = 14, phiS = 0, phiL = Math.PI * 2, thS = 0, thL = Math.PI) {
  return mesh(cached(`s${r},${ws},${hs},${phiS},${phiL},${thS},${thL}`,
    () => new THREE.SphereGeometry(r, ws, hs, phiS, phiL, thS, thL)), mat);
}

export function cyl(rt, rb, h, mat, seg = 16, open = false, thS = 0, thL = Math.PI * 2) {
  return mesh(cached(`y${rt},${rb},${h},${seg},${open},${thS},${thL}`,
    () => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open, thS, thL)), mat);
}

export function cone(r, h, mat, seg = 10) {
  return mesh(cached(`k${r},${h},${seg}`, () => new THREE.ConeGeometry(r, h, seg)), mat);
}

export function torus(r, tube, mat, arc = Math.PI * 2, rs = 8, ts = 24) {
  return mesh(cached(`t${r},${tube},${arc}`, () => new THREE.TorusGeometry(r, tube, rs, ts, arc)), mat);
}

/** Extruded polygon (points in XY), centered on Z with a chamfered edge. */
export function ext(pts, depth, mat, bevel = 0.008, curved = false) {
  const key = `e${pts.join('|')},${depth},${bevel},${curved}`;
  return mesh(cached(key, () => {
    const shape = new THREE.Shape();
    if (curved) {
      shape.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i += 2) {
        const c = pts[i], e = pts[i + 1] || pts[0];
        shape.quadraticCurveTo(c[0], c[1], e[0], e[1]);
      }
    } else {
      pts.forEach(([x, y], i) => (i ? shape.lineTo(x, y) : shape.moveTo(x, y)));
    }
    shape.closePath();
    const g = new THREE.ExtrudeGeometry(shape, {
      depth: Math.max(0.001, depth - bevel * 2), bevelEnabled: bevel > 0, bevelThickness: bevel,
      bevelSize: bevel, bevelSegments: 1, curveSegments: 8,
    });
    g.translate(0, 0, -(depth - bevel * 2) / 2);
    g.computeVertexNormals();
    return g;
  }), mat);
}

export function lathe(profile, mat, seg = 20, phiS = 0, phiL = Math.PI * 2) {
  return mesh(cached(`l${profile.join('|')},${seg},${phiS},${phiL}`,
    () => new THREE.LatheGeometry(profile.map(([x, y]) => new THREE.Vector2(x, y)), seg, phiS, phiL)), mat);
}

export function plane(w, h, mat) {
  return mesh(cached(`p${w},${h}`, () => new THREE.PlaneGeometry(w, h)), mat);
}

export function add(parent, child, x, y, z, rx, ry, rz, s) {
  place(child, x, y, z, rx, ry, rz, s);
  parent.add(child);
  return child;
}

/** Solid of revolution. profile: [[radius, y], ...] ascending y; ends are closed automatically. */
export function limb(profile, mat, seg = 18, phiS = 0, phiL = Math.PI * 2) {
  const key = `L${profile.join('|')},${seg},${phiS},${phiL}`;
  return mesh(cached(key, () => {
    const pts = profile.slice();
    if (pts[0][0] > 0) pts.unshift([0, pts[0][1]]);
    if (pts[pts.length - 1][0] > 0) pts.push([0, pts[pts.length - 1][1]]);
    return new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), seg, phiS, phiL);
  }), mat);
}

/**
 * Curved armor plate: a partial surface of revolution with thickness t and
 * chamfered rims. profile: outer surface [[r, y], ...] ascending y.
 * phi 0 faces +Z (front), +PI/2 faces +X (character's left).
 */
export function shell(profile, t, phiS, phiL, mat, seg = 20) {
  const key = `S${profile.join('|')},${t},${phiS},${phiL},${seg}`;
  return mesh(cached(key, () => {
    const n = profile.length;
    const [r0, y0] = profile[0];
    const [rn, yn] = profile[n - 1];
    const loop = [[Math.max(0, r0 - t), y0], [r0 - t * 0.25, y0], [r0, y0 + t * 0.6]];
    for (let i = 1; i < n - 1; i++) loop.push(profile[i]);
    loop.push([rn, yn - t * 0.6], [Math.max(0, rn - t * 0.25), yn], [Math.max(0, rn - t), yn - (rn < t * 2 ? t : 0)]);
    for (let i = n - 2; i >= 1; i--) loop.push([Math.max(0, profile[i][0] - t), profile[i][1] - (profile[i][0] < t * 2 ? t * 0.7 : 0)]);
    loop.push(loop[0].slice());
    const g = new THREE.LatheGeometry(loop.map(([x, y]) => new THREE.Vector2(x, y)), Math.max(3, Math.round(seg * phiL / (Math.PI * 2)) + 2), phiS, phiL);
    g.computeVertexNormals();
    return g;
  }), mat);
}

/** Rows of small bolts. */
export function bolts(parent, mat, list, r = 0.006) {
  for (const [x, y, z, rx = Math.PI / 2, ry = 0, rz = 0] of list) add(parent, cyl(r, r, 0.006, mat, 6), x, y, z, rx, ry, rz);
}

export function clear(g) {
  while (g.children.length) {
    const c = g.children[0];
    if (c.geometry && c.geometry.userData.baked) c.geometry.dispose();
    g.remove(c);
  }
}

const _inv = new THREE.Matrix4();
const _m = new THREE.Matrix4();
/**
 * Merge meshes under `root` into one mesh per material to save draw calls.
 * deep=false merges only direct children (used for animated bones).
 */
export function bake(root, deep = true) {
  root.updateMatrixWorld(true);
  _inv.copy(root.matrixWorld).invert();
  const byMat = new Map();
  const victims = [];
  const visit = (o) => {
    for (const c of o.children) {
      if (c.isMesh && !c.userData.keep) {
        victims.push(c);
        _m.multiplyMatrices(_inv, c.matrixWorld);
        let g = c.geometry.index ? c.geometry.toNonIndexed() : c.geometry.clone();
        const keepColor = !!(c.material && c.material.vertexColors);
        for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].concat(keepColor ? ['color'] : []).includes(name)) g.deleteAttribute(name);
        if (keepColor && g.attributes.color && g.attributes.color.normalized) {
          const src = g.attributes.color; const f = new Float32Array(src.count * 4);
          for (let i = 0; i < src.count; i++) { f[i * 4] = src.getX(i); f[i * 4 + 1] = src.getY(i); f[i * 4 + 2] = src.getZ(i); f[i * 4 + 3] = src.itemSize > 3 ? src.getW(i) : 1; }
          g.setAttribute('color', new THREE.BufferAttribute(f, 4));
        }
        if (!g.attributes.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
        g.clearGroups();
        g.applyMatrix4(_m);
        if (_m.determinant() < 0) {
          for (const name of ['position', 'normal', 'uv']) {
            const a = g.attributes[name]; const sz = a.itemSize; const arr = a.array;
            for (let i = 0; i < a.count; i += 3) for (let k = 0; k < sz; k++) {
              const t = arr[(i + 1) * sz + k]; arr[(i + 1) * sz + k] = arr[(i + 2) * sz + k]; arr[(i + 2) * sz + k] = t;
            }
          }
        }
        if (!byMat.has(c.material)) byMat.set(c.material, []);
        byMat.get(c.material).push(g);
      } else if (deep && c.isGroup && !c.userData.keep) {
        visit(c);
        victims.push(c);
      }
    }
  };
  visit(root);
  for (const v of victims) if (v.parent) v.parent.remove(v);
  for (const [mat, geos] of byMat) {
    const merged = mergeGeometries(geos, false);
    geos.forEach((g) => g.dispose());
    if (!merged) continue;
    merged.userData.baked = true;
    const m = new THREE.Mesh(merged, mat);
    root.add(m);
  }
  return root;
}

// ---------------------------------------------------------------- textures

function canvasTex(size, draw, repeat = 1) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  draw(c.getContext('2d'), size);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat, repeat);
  t.anisotropy = 2;
  return t;
}

function suitBump() {
  return canvasTex(128, (g, s) => {
    g.fillStyle = '#808080'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < s; y += 8) {
      g.fillStyle = '#b0b0b0'; g.fillRect(0, y, s, 3);
      g.fillStyle = '#505050'; g.fillRect(0, y + 4, s, 2);
    }
    for (let i = 0; i < 400; i++) {
      g.fillStyle = `rgba(${Math.random() > 0.5 ? 255 : 0},0,0,0.06)`;
      g.fillRect(Math.random() * s, Math.random() * s, 2, 2);
    }
  }, 6);
}

function scaleBump() {
  return canvasTex(128, (g, s) => {
    g.fillStyle = '#707070'; g.fillRect(0, 0, s, s);
    for (let y = 0; y < s + 8; y += 8) {
      for (let x = 0; x < s + 8; x += 8) {
        const ox = (y / 8) % 2 ? 4 : 0;
        const grad = g.createRadialGradient(x + ox, y, 0, x + ox, y, 6);
        grad.addColorStop(0, '#c8c8c8'); grad.addColorStop(1, '#404040');
        g.fillStyle = grad; g.beginPath(); g.arc(x + ox, y, 5, 0, Math.PI * 2); g.fill();
      }
    }
  }, 4);
}

function wearRough() {
  return canvasTex(256, (g, s) => {
    g.fillStyle = '#7a7a7a'; g.fillRect(0, 0, s, s);
    for (let i = 0; i < 900; i++) {
      const v = 90 + Math.random() * 120 | 0;
      g.fillStyle = `rgba(${v},${v},${v},0.35)`;
      const w = Math.random() * 10 + 1;
      g.fillRect(Math.random() * s, Math.random() * s, w, Math.random() * 2 + 0.5);
    }
  }, 2);
}

function carbonMap() {
  return canvasTex(64, (g, s) => {
    for (let y = 0; y < s; y += 8) {
      for (let x = 0; x < s; x += 8) {
        const odd = ((x + y) / 8) % 2;
        const grad = odd ? g.createLinearGradient(x, y, x + 8, y) : g.createLinearGradient(x, y, x, y + 8);
        grad.addColorStop(0, '#9a9a9a'); grad.addColorStop(0.5, '#ffffff'); grad.addColorStop(1, '#8a8a8a');
        g.fillStyle = grad; g.fillRect(x, y, 8, 8);
      }
    }
  }, 10);
}

// ---------------------------------------------------------------- materials

export function makeMaterials() {
  const wear = wearRough();
  const carbon = carbonMap();
  const m = {
    primary: new THREE.MeshStandardMaterial({ color: 0x5e6b4e, side: THREE.DoubleSide, metalness: 0.35, roughness: 0.55, roughnessMap: wear }),
    secondary: new THREE.MeshStandardMaterial({ color: 0x5e6b4e, side: THREE.DoubleSide, metalness: 0.35, roughness: 0.55, roughnessMap: wear }),
    suit: new THREE.MeshStandardMaterial({ color: 0x24272a, side: THREE.DoubleSide, metalness: 0.1, roughness: 0.85, bumpMap: suitBump(), bumpScale: 0.6 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x5d6268, side: THREE.DoubleSide, metalness: 0.85, roughness: 0.32 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x15171a, side: THREE.DoubleSide, metalness: 0.3, roughness: 0.6 }),
    visor: new THREE.MeshStandardMaterial({ color: 0xe0a43a, side: THREE.DoubleSide, metalness: 1.0, roughness: 0.06, envMapIntensity: 2.2, emissive: 0x000000 }),
    glow: new THREE.MeshBasicMaterial({ color: 0x4fc8ff, toneMapped: false }),
    padGlow: new THREE.MeshBasicMaterial({ color: 0x5fe3ff, toneMapped: false, transparent: true, opacity: 0.85 }),
    skin: new THREE.MeshStandardMaterial({ color: 0x4b4a46, side: THREE.DoubleSide, metalness: 0.05, roughness: 0.75, bumpMap: scaleBump(), bumpScale: 0.8 }),
    eye: new THREE.MeshBasicMaterial({ color: 0xffb347, toneMapped: false }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x2a1416, roughness: 0.5 }),
    mouth2: new THREE.MeshStandardMaterial({ color: 0x8a2a3a, roughness: 0.35 }),
    tooth: new THREE.MeshStandardMaterial({ color: 0xcfc6ae, roughness: 0.4 }),
    emblem: new THREE.MeshStandardMaterial({ transparent: true, metalness: 0.2, roughness: 0.6, polygonOffset: true, polygonOffsetFactor: -4 }),
    accentWhite: new THREE.MeshStandardMaterial({ color: 0xe4e4dc, roughness: 0.5 }),
    accentBlue: new THREE.MeshBasicMaterial({ color: 0x55c8ff, toneMapped: false }),
    blade: new THREE.MeshStandardMaterial({ color: 0xbfc6cc, metalness: 1, roughness: 0.15 }),
  };
  m._carbon = carbon;
  m._wear = wear;
  return m;
}

const patternCache = {};
function rnd(seed) { let x = seed; return () => { x = (x * 16807) % 2147483647; return x / 2147483647; }; }
const g2 = (v) => `rgb(${v},${v},${v})`;
const PATTERNS = {
  brushed(g, n, r) { g.fillStyle = g2(225); g.fillRect(0, 0, n, n); for (let i = 0; i < 500; i++) { g.fillStyle = g2(180 + r() * 75 | 0); g.fillRect(0, r() * n, n, 1); } },
  tiles(g, n) { g.fillStyle = g2(245); g.fillRect(0, 0, n, n); g.fillStyle = g2(120); for (let i = 0; i < n; i += 32) { g.fillRect(i, 0, 2, n); g.fillRect(0, i, n, 2); } },
  scratches(g, n, r) {
    g.fillStyle = g2(220); g.fillRect(0, 0, n, n);
    for (let i = 0; i < 160; i++) { g.strokeStyle = r() > 0.5 ? g2(255) : g2(110); g.lineWidth = r() * 1.5 + 0.5; g.beginPath(); const x = r() * n, y = r() * n; g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 60, y + (r() - 0.5) * 60); g.stroke(); }
    for (let i = 0; i < 20; i++) { g.fillStyle = 'rgba(40,30,20,0.35)'; g.beginPath(); g.arc(r() * n, r() * n, r() * 14 + 3, 0, 7); g.fill(); }
  },
  rust(g, n, r) { g.fillStyle = g2(210); g.fillRect(0, 0, n, n); for (let i = 0; i < 90; i++) { const c = ['rgba(140,70,30,0.5)', 'rgba(90,45,20,0.5)', 'rgba(170,95,45,0.4)'][i % 3]; g.fillStyle = c; g.beginPath(); g.arc(r() * n, r() * n, r() * 22 + 4, 0, 7); g.fill(); } },
  camo(g, n, r) { blobs(g, n, r, [g2(255), g2(170), g2(95), g2(60)], 26); },
  camo2(g, n, r) { blobs(g, n, r, ['rgb(255,250,235)', 'rgb(225,205,170)', 'rgb(190,165,125)'], 30); },
  arctic(g, n, r) { blobs(g, n, r, [g2(255), g2(225), g2(175)], 22); },
  urban(g, n, r) { g.fillStyle = g2(230); g.fillRect(0, 0, n, n); for (let i = 0; i < 70; i++) { g.fillStyle = [g2(150), g2(90), g2(255)][i % 3]; g.fillRect(r() * n, r() * n, r() * 50 + 10, r() * 30 + 8); } },
  digital(g, n, r) { const c = [g2(255), g2(185), g2(120), g2(70)]; for (let y = 0; y < n; y += 8) for (let x = 0; x < n; x += 8) { g.fillStyle = c[Math.min(3, (Math.sin(x * 0.05) + Math.cos(y * 0.07) + r() * 1.6 + 2) | 0)]; g.fillRect(x, y, 8, 8); } },
  tiger(g, n, r) { g.fillStyle = g2(240); g.fillRect(0, 0, n, n); g.fillStyle = g2(55); for (let i = 0; i < 18; i++) { const y = r() * n; g.beginPath(); g.moveTo(0, y); for (let x = 0; x <= n; x += 16) g.lineTo(x, y + Math.sin(x * 0.05 + i) * 10 + (r() - 0.5) * 6); for (let x = n; x >= 0; x -= 16) g.lineTo(x, y + 6 + Math.sin(x * 0.05 + i) * 6); g.fill(); } },
  hex(g, n) { g.fillStyle = g2(235); g.fillRect(0, 0, n, n); g.strokeStyle = g2(110); g.lineWidth = 2; const R = 14; for (let y = 0; y < n + R; y += R * 1.5) for (let x = 0; x < n + R; x += R * 1.732) { const cx = x + ((y / (R * 1.5)) % 2 ? R * 0.866 : 0); g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; g.lineTo(cx + Math.cos(a) * R, y + Math.sin(a) * R); } g.closePath(); g.stroke(); } },
  hazard(g, n) { g.fillStyle = g2(255); g.fillRect(0, 0, n, n); g.fillStyle = g2(40); for (let i = -n; i < n * 2; i += 48) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + 24, 0); g.lineTo(i + 24 - n, n); g.lineTo(i - n, n); g.fill(); } },
  circuit(g, n, r) { g.fillStyle = g2(150); g.fillRect(0, 0, n, n); g.strokeStyle = g2(255); g.fillStyle = g2(255); g.lineWidth = 2; for (let i = 0; i < 40; i++) { let x = (r() * 16 | 0) * 16, y = (r() * 16 | 0) * 16; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 4; k++) { if (r() > 0.5) x += (r() > 0.5 ? 1 : -1) * 32; else y += (r() > 0.5 ? 1 : -1) * 32; g.lineTo(x, y); } g.stroke(); g.beginPath(); g.arc(x, y, 3, 0, 7); g.fill(); } },
  scales(g, n) { g.fillStyle = g2(120); g.fillRect(0, 0, n, n); for (let y = -16; y < n + 16; y += 14) for (let x = -16; x < n + 16; x += 20) { const cx = x + ((y / 14) % 2 ? 10 : 0); const gr = g.createRadialGradient(cx, y - 4, 2, cx, y, 14); gr.addColorStop(0, g2(255)); gr.addColorStop(1, g2(140)); g.fillStyle = gr; g.beginPath(); g.arc(cx, y, 12, 0, Math.PI); g.fill(); } },
  damascus(g, n) { const img = g.createImageData(n, n); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const v = Math.sin((x + Math.sin(y * 0.06) * 30 + Math.sin(x * 0.03) * 20) * 0.25); const c = 170 + v * 80; const o = (y * n + x) * 4; img.data[o] = img.data[o + 1] = img.data[o + 2] = c; img.data[o + 3] = 255; } g.putImageData(img, 0, 0); },
  hammered(g, n, r) { g.fillStyle = g2(210); g.fillRect(0, 0, n, n); for (let i = 0; i < 160; i++) { const x = r() * n, y = r() * n, R = r() * 10 + 6; const gr = g.createRadialGradient(x - R * 0.3, y - R * 0.3, 1, x, y, R); gr.addColorStop(0, g2(255)); gr.addColorStop(1, 'rgba(120,120,120,0)'); g.fillStyle = gr; g.beginPath(); g.arc(x, y, R, 0, 7); g.fill(); } },
  cracks(g, n, r) { g.fillStyle = g2(90); g.fillRect(0, 0, n, n); g.strokeStyle = g2(30); g.lineWidth = 2; for (let i = 0; i < 30; i++) { let x = r() * n, y = r() * n; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); } },
};
function blobs(g, n, r, cols, size) {
  g.fillStyle = cols[0]; g.fillRect(0, 0, n, n);
  for (let c = 1; c < cols.length; c++) for (let i = 0; i < 26; i++) {
    g.fillStyle = cols[c]; const x = r() * n, y = r() * n;
    for (let k = 0; k < 4; k++) { g.beginPath(); g.ellipse(x + (r() - 0.5) * size, y + (r() - 0.5) * size, r() * size + 6, r() * size * 0.6 + 5, r() * 3, 0, 7); g.fill(); }
  }
}
function patternTex(name) {
  if (patternCache[name]) return patternCache[name];
  const t = canvasTex(256, (g, n) => PATTERNS[name](g, n, rnd(name.length * 7919 + 13)), 2);
  t.colorSpace = THREE.SRGBColorSpace;
  return (patternCache[name] = t);
}
let veins;
function veinTex() {
  if (veins) return veins;
  veins = canvasTex(256, (g, n) => {
    const r = rnd(99); g.fillStyle = '#000'; g.fillRect(0, 0, n, n); g.strokeStyle = '#fff'; g.lineWidth = 2;
    for (let i = 0; i < 30; i++) { let x = r() * n, y = r() * n; g.beginPath(); g.moveTo(x, y); for (let k = 0; k < 6; k++) { x += (r() - 0.5) * 40; y += (r() - 0.5) * 40; g.lineTo(x, y); } g.stroke(); }
  }, 2);
  return veins;
}

export function applyFinish(mats, finish) {
  for (const k of ['primary', 'secondary']) {
    const mat = mats[k];
    mat.metalness = finish.metal;
    mat.roughness = finish.rough;
    mat.map = finish.carbon ? mats._carbon : finish.pattern ? patternTex(finish.pattern) : null;
    mat.roughnessMap = finish.rough < 0.3 || finish.pattern ? null : mats._wear;
    mat.envMapIntensity = finish.id === 'chrome' ? 1.6 : 1.0;
    if (finish.pattern === 'cracks') { mat.emissive.set(0xff5a1a); mat.emissiveMap = veinTex(); mat.emissiveIntensity = 1.4; }
    else { mat.emissive.set(0x000000); mat.emissiveMap = null; }
    mat.needsUpdate = true;
  }
}
