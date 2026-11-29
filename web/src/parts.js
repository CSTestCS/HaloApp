// Geometry helpers and shared materials for the procedural armor models.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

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

export function clear(g) {
  // geometries are cached and shared; only detach
  while (g.children.length) g.remove(g.children[0]);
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
    primary: new THREE.MeshStandardMaterial({ color: 0x5e6b4e, metalness: 0.35, roughness: 0.55, roughnessMap: wear }),
    secondary: new THREE.MeshStandardMaterial({ color: 0x5e6b4e, metalness: 0.35, roughness: 0.55, roughnessMap: wear }),
    suit: new THREE.MeshStandardMaterial({ color: 0x24272a, metalness: 0.1, roughness: 0.85, bumpMap: suitBump(), bumpScale: 0.6 }),
    metal: new THREE.MeshStandardMaterial({ color: 0x5d6268, metalness: 0.85, roughness: 0.32 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x15171a, metalness: 0.3, roughness: 0.6 }),
    visor: new THREE.MeshStandardMaterial({ color: 0xe0a43a, metalness: 1.0, roughness: 0.06, envMapIntensity: 2.2, emissive: 0x000000 }),
    glow: new THREE.MeshBasicMaterial({ color: 0x4fc8ff, toneMapped: false }),
    padGlow: new THREE.MeshBasicMaterial({ color: 0x5fe3ff, toneMapped: false, transparent: true, opacity: 0.85 }),
    skin: new THREE.MeshStandardMaterial({ color: 0x4b4a46, metalness: 0.05, roughness: 0.75, bumpMap: scaleBump(), bumpScale: 0.8 }),
    eye: new THREE.MeshBasicMaterial({ color: 0xffb347, toneMapped: false }),
    mouth: new THREE.MeshStandardMaterial({ color: 0x2a1416, roughness: 0.5 }),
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

export function applyFinish(mats, finish) {
  for (const k of ['primary', 'secondary']) {
    const mat = mats[k];
    mat.metalness = finish.metal;
    mat.roughness = finish.rough;
    mat.map = finish.carbon ? mats._carbon : null;
    mat.roughnessMap = finish.id === 'chrome' || finish.id === 'polished' ? null : mats._wear;
    mat.envMapIntensity = finish.id === 'chrome' ? 1.6 : 1.0;
    mat.needsUpdate = true;
  }
}
