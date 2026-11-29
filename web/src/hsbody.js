// Hard-surface Spartan chests and pauldrons built from bent, chamfered panels.
import { add, group, ext, rbox, cyl, sph, shell, torus, limb } from './parts.js';
import { panel, profileFn, chamferRect } from './panel.js';
import { addModel, hasModel } from './models.js';

const D = Math.PI / 180;
const TORSO = [[0.125, -0.09], [0.13, -0.02], [0.118, 0.08], [0.122, 0.16], [0.138, 0.26], [0.15, 0.34], [0.148, 0.4], [0.13, 0.45], [0.09, 0.49], [0.055, 0.51]];
const RT = profileFn(TORSO);
const mirror = (pts) => pts.map(([u, v]) => [-u, v]).reverse();
const flipU = (pts) => pts.map(([u, v]) => [-u, v]);

// side-profile prism (z, y) extruded across x: used for shoulder yokes and blocks
function prism(parent, prof, width, mat, x, bevel = 0.008) { return add(parent, ext(prof, width, mat, bevel), x, 0, 0, 0, -Math.PI / 2, 0); }

function chest(g, M, o, id) {
  if (hasModel('chest_' + id)) { addModel(g, 'chest_' + id, M); return; }
  const k = o.k || 1;
  const root = add(g, group(null), 0, 0, 0, 0, 0, 0, [1.32 * k, 1, 0.86 * k]);
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: RT, key: `${id}:${opt.k || ''}`, depth: 0.02, bevel: 0.005, maxEdge: 0.034, d: 0.008, ...opt }));
  // under-armor: a full fitted shell so gaps read as dark seams
  add(root, shell([[0.128, 0.0], [0.122, 0.12], [0.14, 0.26], [0.152, 0.34], [0.15, 0.4], [0.132, 0.45], [0.095, 0.49]].map(([r, y]) => [r + 0.004, y]), 0.02, 0, Math.PI * 2, M.dark, 40));

  // ---- front plate
  const F = o.front || 'flat';
  if (F === 'flat') P([[-0.15, 0.2], [0.15, 0.2], [0.17, 0.26], [0.165, 0.43], [0.09, 0.455], [0.05, 0.425], [-0.05, 0.425], [-0.09, 0.455], [-0.165, 0.43], [-0.17, 0.26]], M.primary, { k: 'front', depth: 0.03 });
  if (F === 'v') P([[-0.17, 0.455], [-0.085, 0.455], [0, 0.31], [0.085, 0.455], [0.17, 0.455], [0.16, 0.25], [0.06, 0.13], [-0.06, 0.13], [-0.16, 0.25]], M.primary, { k: 'frontV', depth: 0.034 });
  if (F === 'split') for (const s of [1, -1]) {
    const pec = [[0.008, 0.25], [0.15, 0.24], [0.17, 0.3], [0.165, 0.43], [0.09, 0.455], [0.05, 0.425], [0.008, 0.425]];
    P(s > 0 ? pec : mirror(pec), M.primary, { k: 'pec' + s, depth: 0.032 });
  }
  if (F === 'chunky') for (const s of [1, -1]) {
    const a = [[0.006, 0.33], [0.12, 0.32], [0.17, 0.37], [0.15, 0.45], [0.06, 0.455], [0.006, 0.42]];
    const b = [[0.006, 0.2], [0.11, 0.2], [0.16, 0.24], [0.16, 0.31], [0.12, 0.315], [0.006, 0.32]];
    P(s > 0 ? a : mirror(a), M.primary, { k: 'chA' + s, depth: 0.04 });
    P(s > 0 ? b : mirror(b), M.primary, { k: 'chB' + s, depth: 0.036 });
  }
  if (o.pecs) for (const s of [1, -1]) {
    const l = [[0.03, 0.33], [0.13, 0.33], [0.145, 0.4], [0.03, 0.41]];
    P(s > 0 ? l : mirror(l), M.secondary, { k: 'pecL' + s, depth: 0.012, d: 0.038 });
  }
  if (o.centerPlate) P([[-0.05, 0.3], [0.05, 0.3], [0.06, 0.36], [0.03, 0.39], [-0.03, 0.39], [-0.06, 0.36]], M.secondary, { k: 'cplate', depth: 0.014, d: 0.04 });
  if (o.lowerPlate) P([[-0.06, 0.13], [0.06, 0.13], [0.07, 0.2], [0.04, 0.23], [-0.04, 0.23], [-0.07, 0.2]], M.secondary, { k: 'lplate', depth: 0.02, d: 0.034 });

  // ---- abdomen
  const rows = o.abs ?? 3;
  for (let i = 0; i < rows; i++) {
    const v0 = 0.03 + i * 0.05, w = 0.1 - i * 0.004;
    P(chamferRect(-w, v0, w, v0 + 0.042, 0.01), i % 2 ? M.secondary : M.primary, { k: 'abs' + i + w, depth: 0.018, d: 0.006 });
  }
  if (o.absTab) P([[-0.035, 0.0], [0.035, 0.0], [0.035, 0.12], [-0.035, 0.12]], M.primary, { k: 'abtab', depth: 0.022, d: 0.02 });

  // ---- sides, back
  for (const s of [1, -1]) P(chamferRect(-0.05, 0.12, 0.05, 0.3, 0.012), M.primary, { k: 'side', depth: 0.02, phi0: s * Math.PI / 2 });
  P([[-0.14, 0.17], [0.14, 0.17], [0.16, 0.3], [0.15, 0.44], [0.06, 0.47], [-0.06, 0.47], [-0.15, 0.44], [-0.16, 0.3]], M.primary, { k: 'back', depth: 0.028, phi0: Math.PI });
  P(chamferRect(-0.07, 0.3, 0.07, 0.4, 0.012), M.primary, { k: 'backplate', depth: 0.016, d: 0.034, phi0: Math.PI });
  P(chamferRect(-0.035, 0.37, 0.035, 0.385, 0.003), M.dark, { k: 'backslot', depth: 0.004, d: 0.05, phi0: Math.PI, bevel: 0.0015 });

  // ---- shoulder yokes (raised towers over the collarbones)
  if (o.yokes) {
    const h = o.yokeH ?? 0.07;
    for (const s of [1, -1]) {
      const prof = [[0.15, 0.4], [0.12, 0.47 + h * 0.4], [0.06, 0.47 + h], [-0.1, 0.47 + h], [-0.16, 0.44], [-0.16, 0.38], [0.15, 0.34]];
      prism(root, prof, 0.075, M.primary, s * 0.125);
      if (o.yokeSlots !== false) for (const z of [0.0, -0.07]) add(root, rbox(0.04, 0.008, 0.035, 0.003, M.dark), s * 0.125, 0.47 + h + 0.003, z);
      add(root, rbox(0.05, 0.02, 0.008, 0.003, M.dark), s * 0.125, 0.43, 0.165);
    }
  }
  // ---- vents, lights, straps, details
  if (o.vents) for (const s of [1, -1]) {
    const vb = [[0.105, 0.26], [0.16, 0.27], [0.16, 0.33], [0.105, 0.32]];
    P(s > 0 ? vb : mirror(vb), M.dark, { k: 'vent' + s, depth: 0.006, d: 0.036, bevel: 0.002 });
    for (let i = 0; i < 3; i++) {
      const sl = [[0.11, 0.268 + i * 0.016], [0.155, 0.278 + i * 0.016], [0.155, 0.284 + i * 0.016], [0.11, 0.274 + i * 0.016]];
      P(s > 0 ? sl : mirror(sl), M.metal, { k: `vsl${s}${i}`, depth: 0.006, d: 0.04, bevel: 0.0015 });
    }
  }
  if (o.lights) for (const s of [1, -1]) {
    P(chamferRect(-0.012, 0.18, 0.012, 0.24, 0.004), M.dark, { k: 'lighth', depth: 0.012, d: 0.024, phi0: s * 1.15 });
    P(chamferRect(-0.005, 0.19, 0.005, 0.23, 0.002), M.accentWhite, { k: 'light', depth: 0.006, d: 0.034, phi0: s * 1.15, bevel: 0.0015 });
  }
  if (o.chestLight) P(chamferRect(-0.02, 0.165, 0.02, 0.174, 0.003), M.accentWhite, { k: 'clight', depth: 0.006, d: 0.05, bevel: 0.0015 });
  if (o.strap) {
    P([[-0.018, 0.12], [0.018, 0.12], [0.018, 0.46], [-0.018, 0.46]], M.dark, { k: 'strap', depth: 0.008, d: 0.04, bevel: 0.002 });
    for (const v of [0.18, 0.27, 0.36, 0.43]) P(chamferRect(-0.028, v, 0.028, v + 0.022, 0.004), M.metal, { k: 'buckle', depth: 0.008, d: 0.046, bevel: 0.002 });
    for (const s of [1, -1]) P([[0.075, 0.25], [0.088, 0.25], [0.088, 0.46], [0.075, 0.46]].map(([u, v]) => [u * s, v]), M.dark, { k: 'pstrap' + s, depth: 0.006, d: 0.04, bevel: 0.002 });
  }
  if (o.sling) {
    P([[-0.16, 0.2], [-0.1, 0.2], [0.17, 0.43], [0.12, 0.47]], M.primary, { k: 'sling', depth: 0.018, d: 0.04 });
    for (let i = 0; i < 3; i++) { const t = 0.22 + i * 0.25; const u = -0.13 + t * 0.28, v = 0.21 + t * 0.24; P(chamferRect(u - 0.014, v - 0.012, u + 0.014, v + 0.012, 0.004), M.dark, { k: 'slingb' + i, depth: 0.006, d: 0.058, bevel: 0.002 }); }
  }
  if (o.module) {
    P(chamferRect(-0.08, 0.1, 0.08, 0.16, 0.01), M.dark, { k: 'module', depth: 0.03, d: 0.02 });
    for (let i = 0; i < 4; i++) P(chamferRect(-0.066 + i * 0.036, 0.115, -0.04 + i * 0.036, 0.145, 0.004), M.metal, { k: 'modk' + i, depth: 0.008, d: 0.05, bevel: 0.002 });
  }
  if (o.dots) for (const [u, v] of [[-0.015, 0.36], [0.015, 0.36], [0, 0.335]]) P(chamferRect(u - 0.005, v - 0.005, u + 0.005, v + 0.005, 0.002), M.dark, { k: 'dot', depth: 0.004, d: 0.054, bevel: 0.0015 });
  if (o.clips) for (const s of [1, -1]) {
    P(chamferRect(-0.016, 0.22, 0.016, 0.36, 0.005), M.dark, { k: 'clipS', depth: 0.012, d: 0.03, phi0: s * 1.25 });
    P(chamferRect(-0.02, 0.29, 0.02, 0.32, 0.005), M.metal, { k: 'clipB', depth: 0.012, d: 0.04, phi0: s * 1.25 });
  }
  g.userData.emblem = o.emblem || [-0.09 * 1.32 * k, 0.37, 0.15 * k, -0.38];
}

const CHEST_RECIPES = {
  bastionplate: { front: 'flat', yokes: true, vents: true, lowerPlate: true, abs: 2, k: 1.03 },
  rockslide: { front: 'chunky', abs: 3, absTab: true, k: 1.06, emblem: [-0.1, 0.39, 0.165, -0.38] },
  carrier: { front: 'flat', yokes: true, yokeH: 0.05, strap: true, abs: 2 },
  sensorrig: { front: 'split', yokes: true, module: true, abs: 1, pecs: true },
  wedge: { front: 'v', yokes: true, yokeH: 0.09, lights: true, chestLight: true, abs: 1, emblem: [-0.12, 0.41, 0.14, -0.45] },
  desertcarrier: { front: 'flat', pecs: true, centerPlate: true, dots: true, clips: true, abs: 2, k: 1.03 },
  bracerplate: { front: 'split', yokes: true, yokeH: 0.04, yokeSlots: false, vents: true, abs: 3, k: 1.03 },
  shadowplate: { front: 'flat', sling: true, centerPlate: true, abs: 2, k: 1.02 },
};
export const HS_CHESTS = Object.fromEntries(Object.entries(CHEST_RECIPES).map(([id, o]) => [id, (g, M) => chest(g, M, o, id)]));

// ---------------------------------------------------------------- pauldrons
// built in a pad frame: +x outward, +y up, +z forward (mirrored for the right arm)
const PADP = [[0.118, -0.1], [0.124, -0.04], [0.116, 0.02], [0.094, 0.07], [0.058, 0.1], [0.0, 0.112]];
const RP = profileFn(PADP);
function cbox(parent, w, h, dep, c, mat, x, y, z, rx = 0, ry = 0, rz = 0) {
  // chamfered block: profile in the y-z plane extruded across x
  return add(parent, ext([[-dep / 2 + c, -h / 2], [dep / 2 - c, -h / 2], [dep / 2, -h / 2 + c], [dep / 2, h / 2 - c], [dep / 2 - c, h / 2], [-dep / 2 + c, h / 2], [-dep / 2, h / 2 - c], [-dep / 2, -h / 2 + c]], w, mat, Math.min(0.008, c * 0.6)), x, y, z, rx, -Math.PI / 2 + ry, rz);
}
function pad(g, M, o, id) {
  const root = add(g, group(null), 0.07, 0.035, 0, 0, 0, -0.3, o.scale || 1.15);
  if (hasModel('pad_' + id)) { addModel(root, 'pad_' + id, M); return; }
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: RP, key: `pad:${id}:${opt.k || ''}`, depth: 0.018, bevel: 0.005, maxEdge: 0.026, phi0: Math.PI / 2, d: 0.004, ...opt }));
  if (o.dome !== false) add(root, limb(PADP, M.primary, 32, 0, Math.PI), 0, 0, 0, 0, 0, 0, [1, 1, 1.08]);
  o.build(root, M, P);
}

const PAD_RECIPES = {
  ribbed: { build(r, M, P) {
    P([[-0.12, -0.09], [0.12, -0.09], [0.13, 0.02], [0.08, 0.075], [-0.08, 0.075], [-0.13, 0.02]], M.primary, { k: 'face', depth: 0.026 });
    P([[-0.07, 0.07], [0.07, 0.07], [0.05, 0.11], [-0.05, 0.11]], M.primary, { k: 'cap', depth: 0.02, d: 0.01 });
    for (const v of [-0.01, -0.04]) P(chamferRect(-0.045, v, 0.045, v + 0.014, 0.004), M.dark, { k: 'slot' + v, depth: 0.006, d: 0.028, bevel: 0.002 });
    P(chamferRect(-0.03, -0.085, 0.03, -0.07, 0.003), M.dark, { k: 'lslot', depth: 0.006, d: 0.028, bevel: 0.002 });
  } },
  tiered: { build(r, M, P) {
    P([[-0.13, -0.095], [0.13, -0.095], [0.13, 0.0], [0.1, 0.05], [-0.1, 0.05], [-0.13, 0.0]], M.primary, { k: 'face', depth: 0.022 });
    P([[-0.08, 0.05], [0.08, 0.05], [0.06, 0.085], [-0.06, 0.085]], M.primary, { k: 't1', depth: 0.022, d: 0.012 });
    P([[-0.05, 0.08], [0.05, 0.08], [0.035, 0.105], [-0.035, 0.105]], M.primary, { k: 't2', depth: 0.022, d: 0.022 });
    P(chamferRect(-0.04, -0.075, 0.04, -0.062, 0.003), M.dark, { k: 'slot', depth: 0.006, d: 0.024, bevel: 0.002 });
  } },
  inset: { build(r, M, P) {
    P([[-0.14, -0.1], [0.14, -0.1], [0.15, 0.03], [0.1, 0.08], [-0.1, 0.08], [-0.15, 0.03]], M.primary, { k: 'face', depth: 0.03 });
    P(chamferRect(-0.07, -0.06, 0.07, 0.04, 0.012), M.primary, { k: 'frame', depth: 0.012, d: 0.032 });
    P(chamferRect(-0.05, -0.045, 0.05, 0.025, 0.008), M.secondary, { k: 'panel', depth: 0.008, d: 0.03 });
  } },
  device: { build(r, M, P) {
    P([[-0.12, -0.09], [0.12, -0.09], [0.13, 0.02], [0.08, 0.075], [-0.08, 0.075], [-0.13, 0.02]], M.primary, { k: 'face', depth: 0.026 });
    cbox(r, 0.04, 0.12, 0.08, 0.01, M.dark, 0.16, -0.01, 0.0);
    add(r, rbox(0.006, 0.012, 0.03, 0.002, M.accentWhite), 0.182, 0.035, 0.0);
    add(r, rbox(0.006, 0.006, 0.05, 0.002, M.metal), 0.182, -0.05, 0.0);
    for (const v of [0.0, -0.03]) P(chamferRect(0.06, v, 0.11, v + 0.012, 0.004), M.dark, { k: 'dslot' + v, depth: 0.006, d: 0.028, bevel: 0.002 });
  } },
  beacon: { build(r, M, P) {
    P([[-0.13, -0.1], [0.13, -0.1], [0.14, 0.03], [0.09, 0.08], [-0.09, 0.08], [-0.14, 0.03]], M.primary, { k: 'face', depth: 0.03 });
    P([[-0.05, 0.075], [0.05, 0.075], [0.04, 0.11], [-0.04, 0.11]], M.primary, { k: 'cap', depth: 0.02, d: 0.012 });
    P(chamferRect(-0.06, -0.01, -0.01, 0.05, 0.008), M.dark, { k: 'window', depth: 0.006, d: 0.03, bevel: 0.002 });
    P(chamferRect(0.07, -0.09, 0.1, -0.08, 0.002), M.accentWhite, { k: 'lamp', depth: 0.006, d: 0.03, bevel: 0.0015 });
    P(chamferRect(-0.06, -0.09, 0.05, -0.08, 0.002), M.dark, { k: 'lslot', depth: 0.006, d: 0.03, bevel: 0.0015 });
  } },
  peaked: { build(r, M, P) {
    // tall pointed pad: a raised spine rises to a peak over the shoulder
    P([[-0.13, -0.1], [0.13, -0.1], [0.13, -0.02], [0.03, 0.06], [-0.03, 0.06], [-0.13, -0.02]], M.primary, { k: 'skirt', depth: 0.024 });
    P([[-0.045, -0.06], [0.045, -0.06], [0.03, 0.105], [-0.03, 0.105]], M.primary, { k: 'spine', depth: 0.05, d: 0.006, lift: (u, v) => Math.max(0, v) * 0.35 });
    for (const [u, v] of [[-0.018, 0.0], [0.018, 0.0], [-0.018, 0.025], [0.018, 0.025]]) P(chamferRect(u - 0.006, v - 0.006, u + 0.006, v + 0.006, 0.002), M.dark, { k: 'dot', depth: 0.004, d: 0.058, bevel: 0.0015, lift: (uu, vv) => Math.max(0, vv) * 0.35 });
    P(chamferRect(-0.04, -0.09, 0.04, -0.07, 0.004), M.dark, { k: 'vent', depth: 0.006, d: 0.026, bevel: 0.002 });
    for (let i = 0; i < 3; i++) P(chamferRect(-0.034, -0.087 + i * 0.006, 0.034, -0.084 + i * 0.006, 0.001), M.metal, { k: 'vs' + i, depth: 0.004, d: 0.03, bevel: 0.001 });
  } },
  antenna: { dome: false, build(r, M, P) {
    add(r, shell([[0.13, -0.1], [0.136, -0.03], [0.12, 0.04], [0.07, 0.09], [0.0, 0.1]], 0.024, -10 * D, 200 * D, M.primary, 7), 0, 0, 0, 0, 0, 0, [1, 1, 1.1]);
    cbox(r, 0.03, 0.08, 0.05, 0.008, M.metal, 0.135, -0.02, 0.0);
    add(r, rbox(0.008, 0.06, 0.028, 0.003, M.dark), 0.152, -0.02, 0.0);
    for (const z of [-0.055, 0.055]) { cbox(r, 0.03, 0.03, 0.03, 0.006, M.dark, 0.02, 0.105, z); add(r, cyl(0.005, 0.004, 0.16, M.metal, 8), 0.02, 0.2, z, z * 2.2, 0, 0); }
    cbox(r, 0.05, 0.02, 0.1, 0.006, M.primary, 0.08, -0.095, 0.0);
  } },
  handle: { build(r, M, P) {
    P([[-0.13, -0.1], [0.13, -0.1], [0.13, -0.03], [-0.13, -0.03]], M.primary, { k: 'band', depth: 0.026 });
    for (const u of [-0.06, 0.06]) P([[u - 0.032, -0.02], [u + 0.032, -0.02], [u + 0.04, 0.02], [u + 0.02, 0.05], [u - 0.02, 0.05], [u - 0.04, 0.02]], M.dark, { k: 'hex' + u, depth: 0.012, d: 0.012 });
    add(r, torus(0.03, 0.008, M.dark, Math.PI, 6, 16), 0, 0.12, 0, 0, Math.PI / 2, 0);
    for (const z of [-0.03, 0.03]) add(r, rbox(0.02, 0.02, 0.016, 0.004, M.dark), 0, 0.112, z);
  } },
  crimsonfacet: { dome: false, build(r, M, P) {
    add(r, shell([[0.13, -0.1], [0.136, -0.03], [0.112, 0.04], [0.06, 0.09], [0.0, 0.1]], 0.024, -10 * D, 200 * D, M.primary, 6), 0, 0, 0, 0, 0, 0, [1, 1, 1.1]);
    cbox(r, 0.1, 0.03, 0.09, 0.008, M.metal, 0.0, 0.1, 0.0);
    cbox(r, 0.03, 0.08, 0.05, 0.008, M.primary, 0.13, 0.0, 0.0);
    cbox(r, 0.012, 0.03, 0.03, 0.004, M.metal, 0.148, -0.02, 0.0);
    cbox(r, 0.04, 0.03, 0.12, 0.008, M.metal, 0.09, -0.09, 0.0);
  } },
};
export const HS_SHOULDERS = Object.fromEntries(Object.entries(PAD_RECIPES).map(([id, o]) => [id, (g, M) => pad(g, M, o, id)]));
