// Procedural armored super-soldier ("Spartan" in the menus). Original design.
// A human body in a ribbed undersuit with curved armor plates wrapped over it.
import { SPARTAN_HELMETS } from './helmets.js';
import { HS_HELMETS } from './hshelm.js';
import { HS_CHESTS, HS_SHOULDERS } from './hsbody.js';
import { addModel, hasModel } from './models.js';
import { rbox, box, cap, sph, cyl, cone, torus, ext, plane, add, group, clear, limb, shell, bolts, bake } from './parts.js';

const D = Math.PI / 180;
const TSX = 1.32, TSZ = 0.86; // torso cross-section (wide, shallow)

// body profiles: [radius, y] ascending y
const TORSO = [[0.125, -0.09], [0.13, -0.02], [0.118, 0.08], [0.122, 0.16], [0.138, 0.26], [0.15, 0.34], [0.148, 0.4], [0.13, 0.45], [0.09, 0.49], [0.055, 0.51]];
const THIGH = [[0.055, -0.44], [0.062, -0.39], [0.074, -0.28], [0.084, -0.15], [0.088, -0.06], [0.08, 0.0], [0.06, 0.03]];
const SHIN = [[0.038, -0.43], [0.042, -0.37], [0.058, -0.24], [0.066, -0.14], [0.06, -0.05], [0.052, 0.0]];
const UPPER = [[0.044, -0.29], [0.05, -0.23], [0.058, -0.13], [0.062, -0.06], [0.062, 0.0]];
const FORE = [[0.034, -0.26], [0.038, -0.22], [0.05, -0.12], [0.052, -0.05], [0.046, 0.0]];

/** radius of a profile at height y (linear interpolation, clamped) */
function rAt(prof, y) {
  if (y <= prof[0][1]) return prof[0][0];
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, y0] = prof[i], [r1, y1] = prof[i + 1];
    if (y >= y0 && y <= y1) return r0 + (r1 - r0) * ((y - y0) / (y1 - y0 || 1));
  }
  return prof[prof.length - 1][0];
}
/** a strip of a profile between y0 and y1, pushed outward by d (hugs the surface) */
function band(prof, y0, y1, d, steps = 5) {
  const out = [];
  for (let i = 0; i <= steps; i++) { const y = y0 + ((y1 - y0) * i) / steps; out.push([rAt(prof, y) + d, y]); }
  return out;
}

// ---------------------------------------------------------------- body rig
// Blender-built body segment for a bone (mirrored for the right side); false if not available
function seg(g, id, M, s = 1) {
  if (!hasModel(id)) return false;
  const m = addModel(g, id, M);
  if (s < 0) m.scale.x = -1;
  return true;
}

export function buildSpartan(M) {
  const root = group(null);
  const rig = { root, fingers: {}, thumbs: {} };
  const pelvis = rig.pelvis = group(root, 0, 1.0, 0);
  const PS = [1.25, 1, 0.92];

  // pelvis, belt, codpiece, rear plate, hip plates
  if (!seg(pelvis, 'sp_pelvis', M)) {
    add(pelvis, limb([[0.1, -0.12], [0.135, -0.06], [0.14, 0.0], [0.13, 0.07]], M.suit, 22), 0, 0, 0, 0, 0, 0, PS);
    add(pelvis, shell([[0.143, 0.0], [0.146, 0.055]], 0.018, 0, Math.PI * 2, M.secondary, 30), 0, 0, 0, 0, 0, 0, PS);
    add(pelvis, rbox(0.07, 0.045, 0.02, 0.008, M.metal), 0, 0.028, 0.133);
    add(pelvis, rbox(0.04, 0.02, 0.01, 0.004, M.dark), 0, 0.028, 0.145);
    add(pelvis, shell([[0.06, -0.13], [0.11, -0.085], [0.14, -0.025], [0.146, 0.0]], 0.016, -28 * D, 56 * D, M.primary, 24), 0, 0, 0.004, 0, 0, 0, [1.25, 1, 0.95]);
    add(pelvis, shell([[0.12, -0.12], [0.142, -0.05], [0.146, 0.0]], 0.016, 125 * D, 110 * D, M.primary, 24), 0, 0, 0, 0, 0, 0, [1.25, 1, 0.95]);
    for (const s of [1, -1]) {
      add(pelvis, shell([[0.158, -0.15], [0.162, -0.07], [0.156, -0.005]], 0.014, (s > 0 ? 62 : -118) * D, 56 * D, M.secondary, 24), 0, 0, 0, 0, 0, 0, PS);
      bolts(pelvis, M.metal, [[s * 0.2, -0.03, 0.0, 0, 0, Math.PI / 2]]);
    }
  }

  // legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.095, -0.05, 0, -0.02, 0, s * 0.025);
    if (!seg(hip, 'sp_thigh', M, s)) {
      add(hip, limb(THIGH, M.suit), 0, 0, 0, 0, 0, 0, [1, 1, 1.05]);
      add(hip, shell([[0.07, -0.38], [0.089, -0.27], [0.1, -0.15], [0.103, -0.06]], 0.017, -80 * D, 150 * D, M.primary), 0, 0, 0, 0, 0, 0, [1, 1, 1.08]);
      add(hip, shell([[0.08, -0.3], [0.095, -0.18], [0.098, -0.08]], 0.013, (s > 0 ? 55 : -125) * D, 70 * D, M.secondary), 0, 0, 0);
      add(hip, shell(band(THIGH, -0.3, -0.29, 0.016, 1), 0.006, -70 * D, 140 * D, M.dark), 0, 0, 0, 0, 0, 0, [1, 1, 1.08]);
    }

    const knee = group(hip, 0, -0.43, 0, 0.05);
    if (!seg(knee, 'sp_shin', M, s)) {
      add(knee, sph(0.055, M.suit, 14, 10), 0, 0, 0);
      add(knee, limb(SHIN, M.suit), 0, 0, 0);
      add(knee, shell([[0.054, -0.38], [0.065, -0.3], [0.079, -0.2], [0.083, -0.12], [0.075, -0.05]], 0.017, -112 * D, 220 * D, M.primary), 0, 0, 0);
      add(knee, shell([[0.064, -0.26], [0.072, -0.16], [0.066, -0.08]], 0.012, 140 * D, 80 * D, M.secondary), 0, 0, 0);
      add(knee, rbox(0.012, 0.16, 0.012, 0.004, M.secondary), 0, -0.2, 0.08, 0.05);
    }
    rig['knee' + side] = group(knee);

    const ankle = group(knee, 0, -0.43, 0, -0.03);
    rig['hipJ' + side] = hip; rig['kneeJ' + side] = knee; rig['ankleJ' + side] = ankle;
    if (!seg(ankle, 'sp_boot', M, s)) {
      add(ankle, torus(0.044, 0.012, M.dark, Math.PI * 2, 6, 18), 0, 0.01, 0, Math.PI / 2);
      add(ankle, ext([[-0.065, 0.05], [-0.07, -0.02], [-0.06, -0.068], [0.16, -0.068], [0.19, -0.05], [0.185, -0.025], [0.11, 0.0], [0.06, 0.03], [0.05, 0.075], [-0.055, 0.085]], 0.1, M.primary, 0.012), 0, 0, 0, 0, -Math.PI / 2, 0);
      add(ankle, rbox(0.108, 0.024, 0.275, 0.008, M.dark), 0, -0.074, 0.06);
      add(ankle, rbox(0.098, 0.03, 0.075, 0.012, M.secondary), 0, -0.045, 0.145, 0.22);
      add(ankle, rbox(0.104, 0.014, 0.1, 0.005, M.dark), 0, -0.02, 0.07, 0.35);
      for (const t of [1, -1]) add(ankle, cyl(0.02, 0.02, 0.012, M.metal, 10), t * 0.055, 0.0, -0.005, 0, 0, Math.PI / 2);
    }
    rig['hip' + side] = hip;
    if (s < 0) rig.utility = group(hip);
  }

  // torso
  const torso = rig.torso = group(pelvis, 0, 0.06, 0);
  if (!seg(torso, 'sp_torso', M)) {
    add(torso, limb(TORSO, M.suit, 26), 0, 0, 0, 0, 0, 0, [TSX, 1, TSZ]);
  }
  rig.chest = group(torso);
  const neck = rig.neck = group(torso, 0, 0.47, 0.005);
  add(neck, limb([[0.058, 0.0], [0.054, 0.08], [0.05, 0.14]], M.suit, 14));
  add(neck, torus(0.056, 0.01, M.dark, Math.PI * 2, 6, 18), 0, 0.03, 0, Math.PI / 2);
  const head = rig.head = group(neck, 0, 0.18, 0.012);
  add(head, sph(0.1, M.suit, 14, 10), 0, -0.01, 0);
  rig.helmet = group(head);

  // arms
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const sh = group(torso, s * 0.215, 0.44, -0.01, 0, 0, s * 0.1);
    add(sh, sph(0.074, M.suit, 16, 12), 0, 0, 0, 0, 0, 0, [1, 0.95, 1.05]);
    rig['shoulder' + side] = group(sh, 0, 0, 0, 0, 0, s * -0.02);
    if (s < 0) rig['shoulder' + side].scale.x = -1;
    if (!seg(sh, 'sp_upper', M, s)) {
      add(sh, limb(UPPER, M.suit), 0, 0, 0);
      add(sh, shell([[0.056, -0.24], [0.066, -0.15], [0.072, -0.08], [0.071, -0.04]], 0.015, s * 90 * D - 95 * D, 190 * D, M.primary), 0, 0, 0);
    }
    const elbow = group(sh, 0, -0.29, 0, -0.22, 0, s * -0.04);
    if (!seg(elbow, 'sp_fore', M, s)) {
      add(elbow, sph(0.046, M.suit, 12, 10), 0, 0, 0);
      add(elbow, sph(0.042, M.secondary, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.005, -0.03, -Math.PI / 2, 0, 0, [1, 0.7, 1.15]);
      add(elbow, limb(FORE, M.suit), 0, 0, 0);
    }
    rig['wrist' + side] = group(elbow);
    if (s < 0) rig['wrist' + side].scale.x = -1;
    const hand = group(elbow, 0, -0.262, 0.005, 0.06);
    Object.assign(rig, { ['_h' + side]: buildHand(hand, M, s, true) });
    rig.fingers[side] = rig['_h' + side].fingers; rig.thumbs[side] = rig['_h' + side].thumb;
    rig['hand' + side] = hand;
    rig['elbow' + side] = elbow;
    rig['arm' + side] = sh;
  }


  // merge static meshes on every bone to keep draw calls low
  const groups = [];
  root.traverse((o) => { if (o.isGroup) groups.push(o); });
  groups.forEach((g) => bake(g, false));
  return { root, rig };
}

function buildHand(h, M, s, fist = false) {
  add(h, rbox(0.032, 0.085, 0.082, 0.013, M.dark), 0, -0.04, 0);
  add(h, rbox(0.012, 0.058, 0.068, 0.005, M.primary), s * 0.018, -0.035, 0);
  const fingers = [];
  for (let i = 0; i < 4; i++) {
    const z = 0.03 - i * 0.02;
    const f = group(h, s * 0.002, -0.082, z, 0, 0, -s * (fist ? 1.45 : 0.25 + i * 0.05));
    add(f, cap(0.0095, 0.024, M.dark), 0, -0.02, 0);
    add(f, rbox(0.008, 0.018, 0.014, 0.003, M.primary), s * 0.009, -0.02, 0);
    const f2 = group(f, 0, -0.042, 0, 0, 0, -s * (fist ? 1.5 : 0.6));
    add(f2, cap(0.0085, 0.02, M.dark), 0, -0.017, 0);
    fingers.push({ f, f2 });
  }
  const t = group(h, -s * 0.006, -0.03, 0.042, fist ? 0.9 : 0.55, 0, -s * (fist ? 0.9 : 0.35));
  add(t, cap(0.011, 0.026, M.dark), 0, -0.024, 0);
  return { fingers, thumb: t };
}

// ---------------------------------------------------------------- helmets
const HP = [[0.085, -0.13], [0.115, -0.09], [0.128, -0.03], [0.133, 0.03], [0.127, 0.09], [0.105, 0.145], [0.065, 0.175], [0.0, 0.186]];
const HZ = 1.12;
const onDome = (g, mesh, sz = HZ, sx = 1) => add(g, mesh, 0, 0, -0.005, 0, 0, 0, [sx, 1, sz]);
function visorCap(g, M, w = 2.1, thS = 1.27, thL = 0.55, y = 0.012, sc = [1.04, 1.0, 1.2], z = -0.004) {
  add(g, sph(0.128, M.visor, 28, 10, Math.PI / 2 - w / 2, w, thS, thL), 0, y, z, 0, 0, 0, sc);
}
function cheeks(g, M, mat) {
  for (const s of [1, -1]) add(g, ext([[0, 0.045], [0.07, 0.03], [0.065, -0.06], [0.0, -0.075]], 0.02, mat, 0.006), s * 0.105, -0.05, 0.07, 0, s * 0.95, 0);
}
const JAW = [[0.098, -0.142], [0.125, -0.105], [0.138, -0.065], [0.141, -0.035]];

function earPods(g, M, y = -0.01) {
  for (const s of [1, -1]) {
    add(g, cyl(0.04, 0.046, 0.03, M.secondary, 18), s * 0.13, y, -0.01, 0, 0, Math.PI / 2);
    add(g, cyl(0.025, 0.025, 0.036, M.dark, 14), s * 0.132, y, -0.01, 0, 0, Math.PI / 2);
  }
}

const HELMETS = {
  vanguard(g, M) {
    onDome(g, limb(HP, M.primary, 28));
    visorCap(g, M);
    onDome(g, shell(band(HP, 0.07, 0.11, 0.008), 0.014, -72 * D, 144 * D, M.primary, 30));
    onDome(g, shell(JAW, 0.02, -60 * D, 120 * D, M.primary, 24), 1.14);
    cheeks(g, M, M.primary);
    for (let i = 0; i < 3; i++) add(g, rbox(0.05 - i * 0.008, 0.006, 0.012, 0.002, M.dark), 0, -0.078 - i * 0.015, 0.149 - i * 0.004, -0.4);
    add(g, rbox(0.012, 0.075, 0.012, 0.004, M.secondary), 0, -0.088, 0.152, -0.45);
    earPods(g, M);
    add(g, shell([[0.112, -0.155], [0.124, -0.1], [0.13, -0.05]], 0.014, 120 * D, 120 * D, M.primary), 0, 0, -0.005, 0, 0, 0, [1, 1, HZ]);
    onDome(g, shell(band(HP, 0.1, 0.178, 0.004), 0.008, -7 * D, 14 * D, M.secondary, 8));
  },
  rook(g, M) {
    const RP = [[0.092, -0.135], [0.125, -0.08], [0.137, 0.0], [0.132, 0.09], [0.102, 0.152], [0.0, 0.182]];
    add(g, limb(RP, M.primary, 8, Math.PI / 8), 0, 0, -0.005, 0, 0, 0, [1, 1, 1.12]);
    add(g, rbox(0.175, 0.055, 0.02, 0.008, M.dark), 0, 0.022, 0.135);
    add(g, rbox(0.155, 0.026, 0.02, 0.008, M.visor), 0, 0.024, 0.142);
    add(g, ext([[-0.1, 0.0], [0.1, 0.0], [0.07, -0.1], [0.0, -0.12], [-0.07, -0.1]], 0.04, M.primary, 0.008), 0, -0.02, 0.122, 0.12);
    for (let i = 0; i < 3; i++) add(g, rbox(0.004, 0.045, 0.01, 0.002, M.dark), (i - 1) * 0.022, -0.075, 0.145, 0.12);
    add(g, rbox(0.03, 0.022, 0.3, 0.008, M.secondary), 0, 0.172, -0.025, 0.12);
    for (const s of [1, -1]) {
      for (let i = 0; i < 3; i++) add(g, rbox(0.01, 0.006, 0.05, 0.002, M.dark), s * 0.137, -0.04 - i * 0.016, 0.03);
      add(g, cyl(0.03, 0.03, 0.02, M.secondary, 8), s * 0.138, 0.01, -0.03, 0, 0, Math.PI / 2);
    }
    add(g, cyl(0.005, 0.004, 0.24, M.metal, 6), 0.15, 0.14, -0.09, -0.3);
  },
  nomad(g, M) {
    onDome(g, limb(HP, M.primary, 28), 1.1);
    onDome(g, shell(band(HP, -0.07, 0.07, 0.006), 0.012, -56 * D, 112 * D, M.dark, 24), 1.1);
    for (const s of [1, -1]) {
      add(g, cyl(0.033, 0.038, 0.035, M.secondary, 20), s * 0.047, 0.018, 0.148, Math.PI / 2);
      add(g, cyl(0.026, 0.026, 0.012, M.visor, 20), s * 0.047, 0.018, 0.167, Math.PI / 2);
      add(g, torus(0.034, 0.004, M.metal, Math.PI * 2, 4, 20), s * 0.047, 0.018, 0.166);
    }
    onDome(g, shell([[0.095, -0.145], [0.12, -0.11], [0.132, -0.075], [0.134, -0.06]], 0.018, -45 * D, 90 * D, M.primary), 1.12);
    for (let i = 0; i < 4; i++) add(g, rbox(0.006, 0.03, 0.01, 0.002, M.dark), (i - 1.5) * 0.014, -0.098, 0.142, -0.35);
    add(g, ext([[0, 0], [0.24, 0.0], [0.22, 0.035], [0.02, 0.05]], 0.022, M.secondary, 0.006), 0, 0.165, 0.09, 0.12, Math.PI / 2);
    add(g, rbox(0.035, 0.045, 0.11, 0.012, M.metal), -0.145, 0.03, 0.04);
    add(g, cyl(0.011, 0.011, 0.04, M.visor, 10), -0.145, 0.03, 0.1, Math.PI / 2);
    earPods(g, M, -0.03);
  },
  kestrel(g, M) {
    const KP = [[0.08, -0.13], [0.112, -0.09], [0.126, -0.03], [0.13, 0.03], [0.122, 0.09], [0.1, 0.14], [0.06, 0.17], [0, 0.178]];
    add(g, limb(KP, M.primary, 28), 0, 0, -0.02, 0, 0, 0, [0.98, 1, 1.22]);
    visorCap(g, M, 1.7, 1.33, 0.42, 0.012, [1.0, 1.0, 1.3], -0.02);
    add(g, shell(band(KP, 0.048, 0.07, 0.016), 0.012, -66 * D, 132 * D, M.secondary, 28), 0, 0, -0.02, 0, 0, 0, [0.98, 1, 1.22]);
    add(g, ext([[-0.085, 0.04], [0.085, 0.04], [0.045, -0.06], [0.0, -0.1], [-0.045, -0.06]], 0.07, M.primary, 0.01), 0, -0.06, 0.115, -0.15);
    add(g, rbox(0.05, 0.008, 0.01, 0.003, M.dark), 0, -0.07, 0.152, -0.2);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0], [0.15, 0.05], [0.19, 0.035], [0.06, -0.025]], 0.014, M.secondary, 0.004), s * 0.11, 0.075, -0.13, 0, Math.PI / 2 - s * 0.22, 0);
      add(g, cyl(0.03, 0.034, 0.024, M.dark, 14), s * 0.125, -0.02, -0.02, 0, 0, Math.PI / 2);
    }
  },
  bulwark(g, M) {
    const BP = [[0.1, -0.142], [0.135, -0.1], [0.146, -0.02], [0.146, 0.06], [0.132, 0.13], [0.09, 0.17], [0, 0.182]];
    add(g, limb(BP, M.primary, 10, Math.PI / 10), 0, 0, -0.005, 0, 0, 0, [1.05, 1, 1.1]);
    add(g, rbox(0.2, 0.12, 0.05, 0.02, M.secondary), 0, 0.01, 0.135);
    add(g, rbox(0.13, 0.036, 0.02, 0.008, M.dark), 0, 0.03, 0.158);
    add(g, rbox(0.11, 0.022, 0.016, 0.006, M.visor), 0, 0.03, 0.165);
    add(g, rbox(0.17, 0.08, 0.06, 0.02, M.primary), 0, -0.09, 0.12, 0.25);
    for (const s of [1, -1]) {
      add(g, cyl(0.026, 0.03, 0.06, M.metal, 14), s * 0.05, -0.1, 0.158, Math.PI / 2 + 0.25);
      add(g, cyl(0.018, 0.018, 0.064, M.dark, 10), s * 0.05, -0.1, 0.16, Math.PI / 2 + 0.25);
      add(g, rbox(0.03, 0.17, 0.2, 0.01, M.secondary), s * 0.152, -0.01, -0.01);
    }
    add(g, shell(band(BP, 0.11, 0.18, 0.012), 0.016, 0, Math.PI * 2, M.secondary, 10), 0, 0, -0.005, 0, Math.PI / 10, 0, [1.05, 1, 1.1]);
    bolts(g, M.metal, [[-0.08, 0.06, 0.162], [0.08, 0.06, 0.162], [-0.08, -0.04, 0.162], [0.08, -0.04, 0.162]], 0.007);
  },
  harrier(g, M) {
    onDome(g, limb(HP, M.primary, 28));
    visorCap(g, M, 2.3, 1.3, 0.5);
    onDome(g, shell(band(HP, 0.065, 0.11, 0.014), 0.02, -70 * D, 140 * D, M.secondary, 30));
    add(g, ext([[0, 0], [0.24, 0], [0.31, 0.085], [0.08, 0.05]], 0.016, M.secondary, 0.005), 0, 0.165, 0.12, 0, Math.PI / 2);
    for (const s of [1, -1]) add(g, ext([[0, 0.05], [0.085, 0.035], [0.075, -0.07], [0, -0.055]], 0.022, M.primary, 0.006), s * 0.095, -0.06, 0.09, 0, s * 0.62, 0);
    add(g, ext([[-0.07, 0.02], [0.07, 0.02], [0.025, -0.075], [-0.025, -0.075]], 0.06, M.primary, 0.01), 0, -0.07, 0.122, 0.15);
    add(g, rbox(0.03, 0.006, 0.012, 0.002, M.dark), 0, -0.1, 0.152, 0.15);
    earPods(g, M);
  },
};

// ---------------------------------------------------------------- chest (anchor = torso space)
function tshell(g, mat, prof, t, phiS, phiL, k = 1) {
  return add(g, shell(prof, t, phiS, phiL, mat, 30), 0, 0, 0, 0, 0, 0, [TSX * k, 1, TSZ * k]);
}

function baseChest(g, M, k = 1, opts = {}) {
  const FRONT = [[0.146, 0.19], [0.165, 0.27], [0.177, 0.33], [0.175, 0.39], [0.158, 0.44], [0.128, 0.478]];
  tshell(g, M.primary, FRONT, 0.024, -95 * D, 190 * D, k);
  tshell(g, M.dark, [[0.167, 0.272], [0.168, 0.278]], 0.004, -70 * D, 140 * D, k);
  add(g, rbox(0.012, 0.2, 0.014, 0.005, M.secondary), 0, 0.34, 0.155 * k, 0.05);
  tshell(g, M.primary, [[0.14, 0.18], [0.155, 0.27], [0.165, 0.35], [0.16, 0.42], [0.14, 0.46]], 0.022, 95 * D, 170 * D, k);
  for (let i = 0; i < 3; i++) {
    const y0 = 0.04 + i * 0.052;
    tshell(g, M.secondary, band(TORSO, y0, y0 + 0.044, 0.012, 2), 0.012, -58 * D, 116 * D);
  }
  for (const s of [1, -1]) tshell(g, M.secondary, band(TORSO, 0.11, 0.24, 0.01, 3), 0.012, (s > 0 ? 62 : -118) * D, 56 * D);
  add(g, torus(0.068, 0.018, M.secondary, Math.PI * 2, 8, 24), 0, 0.472, 0, Math.PI / 2, 0, 0, [1.3, 1.05, 1]);
  pack(g, M, k, opts.pack || 'std');
  g.userData.emblem = [-0.085, 0.365, 0.144 * k, -0.36];
}

function pack(g, M, k, type) {
  const z = -0.172 * k;
  if (type === 'none') { add(g, rbox(0.2, 0.2, 0.04, 0.015, M.secondary), 0, 0.32, z + 0.01); return; }
  if (type === 'tank') {
    for (const x of [-0.065, 0.065]) {
      add(g, cyl(0.048, 0.048, 0.3, M.metal, 16), x, 0.3, z - 0.04);
      add(g, sph(0.048, M.metal, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), x, 0.45, z - 0.04);
      add(g, cyl(0.05, 0.05, 0.02, M.dark, 16), x, 0.22, z - 0.04);
    }
    add(g, cyl(0.008, 0.008, 0.16, M.dark, 6), 0, 0.47, z - 0.03, 0, 0, Math.PI / 2);
    return;
  }
  if (type === 'jet') {
    add(g, rbox(0.26, 0.24, 0.09, 0.03, M.secondary), 0, 0.33, z - 0.01);
    for (const x of [-0.09, 0.09]) {
      add(g, cyl(0.035, 0.045, 0.16, M.metal, 14), x, 0.2, z - 0.06);
      add(g, cyl(0.03, 0.03, 0.012, M.accentBlue, 14), x, 0.118, z - 0.06);
      add(g, rbox(0.012, 0.12, 0.07, 0.004, M.primary), x * 1.55, 0.3, z - 0.04);
    }
    return;
  }
  if (type === 'cells') {
    add(g, rbox(0.26, 0.26, 0.05, 0.015, M.dark), 0, 0.32, z);
    for (const x of [-0.08, 0, 0.08]) {
      add(g, rbox(0.06, 0.22, 0.05, 0.012, M.secondary), x, 0.32, z - 0.04);
      add(g, rbox(0.012, 0.16, 0.006, 0.003, M.accentBlue), x, 0.32, z - 0.067);
    }
    return;
  }
  add(g, rbox(0.24, 0.25, 0.075, 0.025, M.primary), 0, 0.32, z);
  add(g, rbox(0.2, 0.06, 0.02, 0.008, M.secondary), 0, 0.42, z - 0.038);
  for (let i = 0; i < 3; i++) add(g, rbox(0.15, 0.01, 0.014, 0.004, M.dark), 0, 0.33 - i * 0.025, z - 0.039);
  for (const s of [1, -1]) {
    add(g, cyl(0.024, 0.028, 0.05, M.metal, 12), s * 0.075, 0.18, z - 0.003);
    add(g, cyl(0.018, 0.018, 0.012, M.dark, 12), s * 0.075, 0.154, z - 0.003);
  }
  bolts(g, M.metal, [[-0.1, 0.4, z - 0.038], [0.1, 0.4, z - 0.038], [-0.1, 0.22, z - 0.038], [0.1, 0.22, z - 0.038]], 0.006);
  if (type === 'radio') {
    add(g, rbox(0.14, 0.16, 0.06, 0.015, M.secondary), 0.04, 0.3, z - 0.07);
    add(g, cyl(0.004, 0.003, 0.6, M.metal, 5), 0.09, 0.66, z - 0.08, -0.12);
    add(g, sph(0.01, M.accentBlue, 8, 6), 0.09, 0.96, z - 0.115);
  } else if (type === 'roll') {
    add(g, cyl(0.05, 0.05, 0.3, M.dark, 16), 0, 0.47, z - 0.03, 0, 0, Math.PI / 2);
    for (const x of [-0.08, 0.08]) add(g, torus(0.052, 0.006, M.metal, Math.PI * 2, 4, 16), x, 0.47, z - 0.03, 0, Math.PI / 2, 0);
  } else if (type === 'drone') {
    add(g, cyl(0.08, 0.08, 0.025, M.secondary, 20), 0, 0.42, z - 0.06, Math.PI / 2 - 0.4);
    add(g, cyl(0.03, 0.03, 0.03, M.accentBlue, 14), 0, 0.42, z - 0.07, Math.PI / 2 - 0.4);
  }
}

const CHESTS = {
  standard(g, M) { baseChest(g, M); },
  assault(g, M) {
    baseChest(g, M);
    tshell(g, M.dark, band(TORSO, 0.175, 0.2, 0.024, 2), 0.01, -80 * D, 160 * D);
    for (const [x, ry] of [[-0.1, -0.5], [0, 0], [0.1, 0.5]]) {
      add(g, rbox(0.075, 0.075, 0.045, 0.014, M.secondary), x, 0.15, 0.135 - Math.abs(x) * 0.25, 0, ry);
      add(g, rbox(0.078, 0.02, 0.05, 0.006, M.dark), x, 0.185, 0.137 - Math.abs(x) * 0.25, 0, ry);
    }
  },
  vest(g, M) {
    baseChest(g, M);
    for (let i = 0; i < 4; i++) {
      const y = 0.4 - i * 0.05;
      tshell(g, M.secondary, [[0.168 - i * 0.003, y - 0.036], [0.172, y]], 0.012, -70 * D, 140 * D);
    }
    g.userData.emblem = [-0.08, 0.455, 0.115, -0.36];
  },
  breacher(g, M) {
    baseChest(g, M);
    const sc = add(g, group(null), 0, 0.3, 0, 0, 0, 0, [TSX, 1, TSZ]);
    const band2 = add(sc, group(null), 0, 0, 0, 0, 0, 0.7);
    add(band2, torus(0.19, 0.016, M.dark, Math.PI * 2, 6, 40), 0, 0, 0, Math.PI / 2);
    for (let i = -3; i <= 3; i++) {
      const a = i * 0.22;
      add(band2, cyl(0.015, 0.015, 0.05, M.metal, 8), Math.sin(a) * 0.2, 0, Math.cos(a) * 0.2);
      add(band2, cyl(0.016, 0.016, 0.012, M.secondary, 8), Math.sin(a) * 0.2, 0.028, Math.cos(a) * 0.2);
    }
    for (const x of [0.06, 0.13]) add(g, cyl(0.032, 0.032, 0.13, M.secondary, 14), x, 0.3, -0.225);
  },
  comms(g, M) {
    baseChest(g, M);
    add(g, rbox(0.28, 0.3, 0.12, 0.03, M.secondary), 0, 0.3, -0.23);
    add(g, rbox(0.22, 0.04, 0.02, 0.008, M.dark), 0, 0.36, -0.295);
    for (let i = 0; i < 4; i++) add(g, rbox(0.004, 0.08, 0.014, 0.002, M.dark), -0.06 + i * 0.04, 0.25, -0.293);
    add(g, cyl(0.022, 0.028, 0.06, M.metal, 10), 0.1, 0.48, -0.23);
    add(g, cyl(0.004, 0.003, 0.7, M.metal, 5), 0.1, 0.83, -0.25, -0.1);
    add(g, sph(0.011, M.accentBlue, 8, 6), 0.1, 1.18, -0.285);
    add(g, sph(0.008, M.accentBlue, 8, 6), -0.1, 0.42, -0.292);
  },
  heavy(g, M) {
    baseChest(g, M, 1.08);
    add(g, shell([[0.085, 0.44], [0.098, 0.5], [0.104, 0.54]], 0.018, 0, Math.PI * 2, M.secondary, 26), 0, 0, 0, 0, 0, 0, [1.3, 1, 1.05]);
    for (const s of [1, -1]) {
      tshell(g, M.secondary, [[0.172, 0.3], [0.18, 0.35], [0.178, 0.41]], 0.02, (s > 0 ? 8 : -88) * D, 80 * D, 1.08);
    }
    tshell(g, M.primary, band(TORSO, 0.05, 0.2, 0.03, 3), 0.02, -55 * D, 110 * D);
    g.userData.emblem = [-0.09, 0.37, 0.158, -0.36];
  },
};

// ---------------------------------------------------------------- shoulders (built for the left side; right is mirrored)
const PAD = [[0.1, -0.075], [0.108, -0.03], [0.1, 0.02], [0.078, 0.058], [0.045, 0.08], [0.0, 0.088]];
function pad(g, M, mat = M.primary, x = 0.035, y = 0.04, rz = -0.32, sc = 1.12, arc = 220, seg = 26) {
  add(g, shell(PAD, 0.016, (90 - arc / 2) * D, arc * D, mat, seg), x, y, 0, 0, 0, rz, [sc, sc, sc * 1.15]);
  add(g, shell([[0.104 * sc, -0.082 * sc], [0.11 * sc, -0.06 * sc]], 0.01, (90 - arc / 2) * D, arc * D, M.secondary, 26), x, y, 0, 0, 0, rz, [1, 1, 1.15]);
}
const SHOULDERS = {
  standard(g, M) { pad(g, M); bolts(g, M.metal, [[0.09, 0.07, 0.06, 0, 0, -0.32 + Math.PI / 2], [0.09, 0.07, -0.06, 0, 0, -0.32 + Math.PI / 2]], 0.006); },
  layered(g, M) {
    pad(g, M, M.primary, 0.035, 0.04, -0.32, 1.12);
    pad(g, M, M.secondary, 0.07, -0.025, -0.55, 1.04, 200);
    pad(g, M, M.primary, 0.095, -0.085, -0.75, 0.94, 180);
  },
  blade(g, M) {
    pad(g, M);
    add(g, ext([[-0.11, 0], [0.11, 0], [0.05, 0.085], [-0.09, 0.05]], 0.018, M.secondary, 0.005), 0.055, 0.115, 0, 0, Math.PI / 2, -0.32);
  },
  bruiser(g, M) {
    pad(g, M, M.primary, 0.045, 0.045, -0.3, 1.32);
    add(g, rbox(0.03, 0.12, 0.2, 0.012, M.secondary), 0.15, -0.01, 0, 0, 0, -0.3);
    add(g, rbox(0.05, 0.03, 0.22, 0.01, M.primary), 0.12, 0.1, 0, 0, 0, -0.65);
  },
  guardian(g, M) {
    pad(g, M, M.primary, 0.035, 0.04, -0.32, 1.18);
    add(g, shell([[0.075, 0.0], [0.08, 0.06], [0.078, 0.12]], 0.016, 215 * D, 110 * D, M.secondary), 0.02, 0.03, 0, 0, 0, -0.1);
    add(g, rbox(0.03, 0.2, 0.05, 0.008, M.dark), 0.115, -0.08, 0.0, 0, 0, -0.32);
    add(g, rbox(0.035, 0.03, 0.06, 0.008, M.metal), 0.12, -0.05, 0.0, 0, 0, -0.32);
  },
};

// ---------------------------------------------------------------- wrists (left; mirrored for right). Forearm runs y 0 → -0.26
const GAUNT = [[0.047, -0.25], [0.052, -0.22], [0.065, -0.12], [0.067, -0.06], [0.062, -0.035]];
function gauntlet(g, M) {
  add(g, shell(GAUNT, 0.014, -60 * D, 300 * D, M.primary, 24));
  add(g, shell(band(GAUNT, -0.155, -0.145, 0.004, 1), 0.006, -40 * D, 260 * D, M.dark, 24));
  add(g, torus(0.042, 0.009, M.dark, Math.PI * 2, 6, 18), 0, -0.24, 0, Math.PI / 2);
}
const WRISTS = {
  standard(g, M) { gauntlet(g, M); },
  tactical(g, M) {
    gauntlet(g, M);
    add(g, rbox(0.014, 0.08, 0.06, 0.006, M.dark), 0.062, -0.12, 0.0);
    add(g, plane(0.066, 0.048, M.padGlow), 0.07, -0.12, 0.0, 0, Math.PI / 2, Math.PI / 2);
  },
  cuffed(g, M) {
    gauntlet(g, M);
    add(g, shell([[0.05, -0.255], [0.068, -0.21], [0.071, -0.18]], 0.012, 0, Math.PI * 2, M.secondary, 24));
  },
  blade(g, M) {
    gauntlet(g, M);
    add(g, rbox(0.03, 0.14, 0.04, 0.01, M.metal), 0.064, -0.13, 0.0);
    add(g, ext([[0, 0], [0.016, 0], [0.006, -0.3]], 0.006, M.blade, 0.002), 0.072, -0.18, 0.008, 0, Math.PI / 2);
  },
};

// utility: right thigh (hip space), outer side is -x
const UTILITY = {
  pouch(g, M) {
    add(g, shell(band(THIGH, -0.2, -0.185, 0.008, 1), 0.006, 0, Math.PI * 2, M.dark));
    add(g, rbox(0.05, 0.09, 0.1, 0.016, M.secondary), -0.112, -0.14, 0.0);
    add(g, rbox(0.054, 0.03, 0.104, 0.008, M.dark), -0.114, -0.1, 0.0);
  },
  holster(g, M) {
    add(g, shell(band(THIGH, -0.26, -0.245, 0.008, 1), 0.006, 0, Math.PI * 2, M.dark));
    add(g, rbox(0.045, 0.19, 0.1, 0.014, M.dark), -0.118, -0.17, 0.0);
    add(g, rbox(0.04, 0.1, 0.045, 0.01, M.metal), -0.118, -0.04, -0.025, -0.25);
    add(g, rbox(0.04, 0.035, 0.11, 0.01, M.metal), -0.118, -0.075, 0.025);
  },
  knife(g, M) {
    add(g, rbox(0.032, 0.21, 0.045, 0.012, M.dark), -0.105, -0.2, 0.075, 0.12, 0, 0.2);
    add(g, cyl(0.015, 0.015, 0.08, M.metal, 8), -0.093, -0.06, 0.06, 0.12, 0, 0.2);
  },
  canister(g, M) {
    for (const z of [-0.035, 0.04]) {
      add(g, cyl(0.028, 0.028, 0.12, M.secondary, 12), -0.12, -0.13, z);
      add(g, cyl(0.02, 0.02, 0.02, M.accentBlue, 10), -0.12, -0.06, z);
    }
  },
  medkit(g, M) {
    add(g, rbox(0.06, 0.11, 0.12, 0.02, M.accentWhite), -0.115, -0.14, 0.01);
    add(g, box(0.004, 0.05, 0.016, M.accentBlue), -0.146, -0.14, 0.01);
    add(g, box(0.004, 0.016, 0.05, M.accentBlue), -0.146, -0.14, 0.01);
  },
};

// knees: knee joint space, +z forward
function kneeCap(g, M, r = 0.048) {
  add(g, sph(r, M.secondary, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.005, 0.038, Math.PI / 2, 0, 0, [1.05, 0.6, 1.2]);
}
const KNEES = {
  standard(g, M) { kneeCap(g, M); },
  guard(g, M) {
    kneeCap(g, M, 0.056);
    add(g, shell([[0.064, -0.13], [0.07, -0.06], [0.064, 0.0]], 0.014, -55 * D, 110 * D, M.secondary));
  },
  greaves(g, M) {
    kneeCap(g, M, 0.052);
    add(g, shell([[0.058, -0.36], [0.08, -0.2], [0.084, -0.12], [0.076, -0.04]], 0.014, -95 * D, 190 * D, M.secondary));
    add(g, rbox(0.01, 0.2, 0.012, 0.004, M.dark), 0, -0.21, 0.085);
  },
  armored(g, M) {
    kneeCap(g, M, 0.062);
    add(g, shell([[0.06, -0.36], [0.083, -0.2], [0.088, -0.12], [0.08, -0.04]], 0.016, -100 * D, 200 * D, M.primary));
    add(g, shell([[0.07, 0.03], [0.085, 0.1], [0.09, 0.15]], 0.016, -70 * D, 140 * D, M.secondary));
    bolts(g, M.metal, [[0.03, -0.1, 0.083], [-0.03, -0.1, 0.083]], 0.006);
  },
};

// ================================================================ generated variants
// Each extra item is a recipe that combines the building blocks below.
export const PRICES = [400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1400, 1600, 1800, 2000, 2200, 2500, 2800, 3200, 3600, 4000, 5000];

// ---- helmets
function hv(o) { const sx = o.sx || 1, sy = o.sy || 1, sz = o.sz || HZ; return { sx, sy, sz, fz: o.dome === 'box' ? 0.152 : 0.133 * sz - 0.005 }; }
const H_VISOR = {
  wrap: (g, M, o, v) => visorCap(g, M, 2.1, 1.27, 0.55, 0.012, [1.04 * v.sx, v.sy, 1.2 * v.sz / HZ]),
  wide: (g, M, o, v) => visorCap(g, M, 2.6, 1.22, 0.62, 0.012, [1.04 * v.sx, v.sy, 1.2 * v.sz / HZ]),
  narrow: (g, M, o, v) => visorCap(g, M, 1.5, 1.34, 0.3, 0.012, [1.04 * v.sx, v.sy, 1.2 * v.sz / HZ]),
  band: (g, M, o, v) => visorCap(g, M, 4.4, 1.34, 0.3, 0.012, [1.04 * v.sx, v.sy, 1.2 * v.sz / HZ]),
  slit: (g, M, o, v) => {
    add(g, rbox(0.18, 0.05, 0.02, 0.008, M.dark), 0, 0.022, v.fz - 0.004);
    add(g, rbox(0.155, 0.024, 0.02, 0.008, M.visor), 0, 0.024, v.fz + 0.002);
  },
  twin: (g, M, o, v) => {
    for (const s of [1, -1]) {
      add(g, cyl(0.033, 0.038, 0.035, M.secondary, 20), s * 0.047, 0.018, v.fz + 0.005, Math.PI / 2);
      add(g, cyl(0.026, 0.026, 0.012, M.visor, 20), s * 0.047, 0.018, v.fz + 0.024, Math.PI / 2);
    }
  },
  tee: (g, M, o, v) => {
    H_VISOR.slit(g, M, o, v);
    add(g, rbox(0.05, 0.1, 0.016, 0.006, M.dark), 0, -0.025, v.fz - 0.004);
    add(g, rbox(0.03, 0.085, 0.02, 0.008, M.visor), 0, -0.025, v.fz + 0.002);
  },
  cross: (g, M, o, v) => {
    H_VISOR.slit(g, M, o, v);
    add(g, rbox(0.026, 0.15, 0.02, 0.008, M.visor), 0, 0.02, v.fz + 0.003);
  },
  mono: (g, M, o, v) => {
    add(g, cyl(0.046, 0.052, 0.03, M.secondary, 22), 0, 0.02, v.fz + 0.004, Math.PI / 2);
    add(g, cyl(0.037, 0.037, 0.012, M.visor, 22), 0, 0.02, v.fz + 0.02, Math.PI / 2);
    add(g, torus(0.047, 0.005, M.metal, Math.PI * 2, 4, 22), 0, 0.02, v.fz + 0.02);
  },
  tri: (g, M, o, v) => {
    for (const [x, y] of [[0, 0.05], [0.042, 0.0], [-0.042, 0.0]]) {
      add(g, cyl(0.024, 0.028, 0.03, M.secondary, 16), x, y, v.fz + 0.004, Math.PI / 2);
      add(g, cyl(0.018, 0.018, 0.012, M.visor, 16), x, y, v.fz + 0.02, Math.PI / 2);
    }
  },
};
const H_JAW = {
  none() {},
  guard: (g, M) => onDome(g, shell(JAW, 0.02, -60 * D, 120 * D, M.primary, 24), 1.14),
  beak: (g, M, o, v) => add(g, ext([[-0.085, 0.04], [0.085, 0.04], [0.045, -0.06], [0.0, -0.1], [-0.045, -0.06]], 0.07, M.primary, 0.01), 0, -0.06, v.fz - 0.03, -0.15),
  breather: (g, M, o, v) => {
    add(g, rbox(0.17, 0.08, 0.06, 0.02, M.primary), 0, -0.09, v.fz - 0.025, 0.25);
    for (const s of [1, -1]) {
      add(g, cyl(0.026, 0.03, 0.06, M.metal, 14), s * 0.05, -0.1, v.fz + 0.013, Math.PI / 2 + 0.25);
      add(g, cyl(0.018, 0.018, 0.064, M.dark, 10), s * 0.05, -0.1, v.fz + 0.015, Math.PI / 2 + 0.25);
    }
  },
  flat: (g, M, o, v) => add(g, ext([[-0.1, 0.0], [0.1, 0.0], [0.07, -0.1], [0.0, -0.12], [-0.07, -0.1]], 0.04, M.primary, 0.008), 0, -0.02, v.fz - 0.02, 0.12),
  mask: (g, M, o, v) => {
    H_JAW.guard(g, M);
    for (let i = 0; i < 5; i++) add(g, rbox(0.006, 0.032, 0.01, 0.002, M.dark), (i - 2) * 0.013, -0.095, v.fz + 0.003, -0.35);
  },
  snout: (g, M, o, v) => {
    H_JAW.guard(g, M);
    add(g, cyl(0.03, 0.036, 0.06, M.metal, 14), 0, -0.088, v.fz + 0.02, Math.PI / 2 + 0.3);
    add(g, cyl(0.022, 0.022, 0.012, M.dark, 12), 0, -0.098, v.fz + 0.05, Math.PI / 2 + 0.3);
  },
};
const H_ADD = {
  crest: (g, M, o, v) => add(g, ext([[0, 0], [0.24, 0], [0.31, 0.085], [0.08, 0.05]], 0.016, M.secondary, 0.005), 0, 0.165 * v.sy, 0.12, 0, Math.PI / 2),
  plume: (g, M, o, v) => add(g, ext([[0, 0], [0.3, 0], [0.36, 0.2], [0.12, 0.1]], 0.012, M.secondary, 0.004), 0, 0.16 * v.sy, 0.08, 0, Math.PI / 2),
  mohawk: (g, M, o, v) => add(g, rbox(0.03, 0.024, 0.28, 0.008, M.secondary), 0, 0.178 * v.sy, -0.02, 0.12),
  fins: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.15, 0.05], [0.19, 0.035], [0.06, -0.025]], 0.014, M.secondary, 0.004), s * 0.11, 0.075, -0.13, 0, Math.PI / 2 - s * 0.22, 0); },
  wings: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.13, 0.05], [0.17, 0.13], [0.04, 0.03]], 0.012, M.secondary, 0.004), s * 0.125, 0.04, 0.0, 0, Math.PI / 2, s * 0.2); },
  antenna: (g, M) => { add(g, cyl(0.005, 0.004, 0.24, M.metal, 6), 0.15, 0.14, -0.09, -0.3); add(g, cyl(0.02, 0.02, 0.03, M.dark, 10), 0.145, 0.03, -0.07, 0, 0, Math.PI / 2); },
  ears: (g, M) => earPods(g, M),
  horns: (g, M) => { for (const s of [1, -1]) add(g, cone(0.022, 0.12, M.secondary, 10), s * 0.1, 0.13, 0.02, -0.5, 0, -s * 0.55); },
  brow: (g, M) => onDome(g, shell(band(HP, 0.065, 0.11, 0.014), 0.02, -70 * D, 140 * D, M.secondary, 30)),
  cheeks: (g, M) => cheeks(g, M, M.secondary),
  lamp: (g, M) => { add(g, rbox(0.03, 0.03, 0.06, 0.008, M.metal), 0.135, 0.05, 0.04); add(g, sph(0.013, M.accentBlue, 10, 8), 0.135, 0.05, 0.072); },
  range: (g, M) => { add(g, rbox(0.035, 0.045, 0.11, 0.012, M.metal), -0.145, 0.03, 0.04); add(g, cyl(0.011, 0.011, 0.04, M.visor, 10), -0.145, 0.03, 0.1, Math.PI / 2); },
  neck: (g, M) => add(g, shell([[0.112, -0.155], [0.124, -0.1], [0.13, -0.05]], 0.014, 120 * D, 120 * D, M.secondary), 0, 0, -0.005, 0, 0, 0, [1, 1, HZ]),
  vents: (g, M) => { for (const s of [1, -1]) for (let i = 0; i < 3; i++) add(g, rbox(0.01, 0.006, 0.05, 0.002, M.dark), s * 0.135, -0.04 - i * 0.016, 0.02); },
  spikes: (g, M, o, v) => { for (const z of [-0.07, -0.01, 0.05]) add(g, cone(0.014, 0.07, M.secondary, 6), 0, 0.17 * v.sy + 0.02, z, 0.25); },
  sidepods: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.03, 0.17, 0.2, 0.01, M.secondary), s * 0.152, -0.01, -0.01); },
  topplate: (g, M) => onDome(g, shell(band(HP, 0.11, 0.18, 0.012), 0.016, 0, Math.PI * 2, M.secondary, 24)),
  stripe: (g, M) => onDome(g, shell(band(HP, 0.1, 0.178, 0.004), 0.008, -7 * D, 14 * D, M.secondary, 8)),
};
function helmetFrom(o) {
  return (g, M) => {
    const v = hv(o);
    if (o.dome === 'box') add(g, rbox(0.28 * v.sx, 0.3 * v.sy, 0.3, 0.075, M.primary), 0, 0.02, -0.005);
    else add(g, limb(HP, M.primary, o.facets || 28, o.facets ? Math.PI / o.facets : 0), 0, 0, -0.005, 0, 0, 0, [v.sx, v.sy, v.sz]);
    H_VISOR[o.visor || 'wrap'](g, M, o, v);
    H_JAW[o.jaw || 'guard'](g, M, o, v);
    for (const a of o.add || []) H_ADD[a](g, M, o, v);
  };
}
const HELMET_RECIPES = [
  ['paladin', 'Paladin', 'Ceremonial guard helm with a raised crest.', { visor: 'wrap', jaw: 'guard', add: ['brow', 'ears', 'crest'] }],
  ['lancer', 'Lancer', 'Elongated interceptor helm with a pointed faceplate.', { sz: 1.24, visor: 'narrow', jaw: 'beak', add: ['fins', 'stripe'] }],
  ['corsair', 'Corsair', 'Boarding helm with a slit visor and filtered mask.', { visor: 'slit', jaw: 'mask', add: ['mohawk', 'vents'] }],
  ['ranger', 'Ranger', 'Long-patrol helm with rangefinder and lamp.', { sx: 1.03, visor: 'wide', jaw: 'guard', add: ['range', 'ears', 'lamp'] }],
  ['reaper', 'Reaper', 'Hexagonal assault helm with a T-visor and spikes.', { facets: 6, visor: 'tee', jaw: 'flat', add: ['spikes', 'neck'] }],
  ['hoplite', 'Hoplite', 'Line-infantry helm with a tall plume and cheek guards.', { visor: 'tee', jaw: 'guard', add: ['plume', 'cheeks'] }],
  ['centurion', 'Centurion', 'Officer helm with brow ridge and side plating.', { visor: 'wide', jaw: 'mask', add: ['plume', 'brow', 'sidepods'] }],
  ['gladius', 'Gladius', 'Octagonal duelist helm with a mohawk ridge.', { facets: 8, visor: 'slit', jaw: 'beak', add: ['mohawk', 'cheeks'] }],
  ['basilisk', 'Basilisk', 'Long helm with a single optic and spined crown.', { sz: 1.22, visor: 'mono', jaw: 'snout', add: ['spikes', 'fins'] }],
  ['cyclops', 'Cyclops', 'Boxy siege helm with one huge optic.', { dome: 'box', visor: 'mono', jaw: 'breather', add: ['topplate', 'lamp'] }],
  ['trident', 'Trident', 'Tri-optic sensor helm with horn-mounted relays.', { visor: 'tri', jaw: 'guard', add: ['antenna', 'horns'] }],
  ['valkyrie', 'Valkyrie', 'Winged honor-guard helm.', { visor: 'narrow', jaw: 'beak', add: ['wings', 'stripe', 'ears'] }],
  ['ironclad', 'Ironclad', 'Armored-box helm for heavy breaching teams.', { dome: 'box', visor: 'slit', jaw: 'breather', add: ['sidepods', 'topplate', 'vents'] }],
  ['outrider', 'Outrider', 'Twin-lens recon helm with comms mast.', { visor: 'twin', jaw: 'mask', add: ['antenna', 'neck'] }],
  ['vigil', 'Vigil', 'Panoramic-band watch helm.', { facets: 8, visor: 'band', jaw: 'flat', add: ['lamp', 'brow'] }],
  ['frostbite', 'Frostbite', 'Cold-world helm with a sealed rebreather.', { sy: 1.05, visor: 'wide', jaw: 'snout', add: ['ears', 'vents', 'neck'] }],
  ['sabre', 'Sabre', 'Sleek strike helm with a swept crest.', { sz: 1.2, visor: 'wrap', jaw: 'beak', add: ['crest', 'cheeks'] }],
  ['kodiak', 'Kodiak', 'Broad, heavy helm for big frames.', { sx: 1.1, sy: 0.96, visor: 'slit', jaw: 'breather', add: ['ears', 'topplate'] }],
  ['marauder', 'Marauder', 'Horned raider helm with a vented mask.', { facets: 6, visor: 'wrap', jaw: 'mask', add: ['horns', 'spikes'] }],
  ['templar', 'Templar', 'Cross-visor crusader helm.', { dome: 'box', visor: 'cross', jaw: 'flat', add: ['stripe', 'cheeks', 'brow'] }],
];

// ---- chest
const C_ADD = {
  pouches2: (g, M) => C_ADD._pouches(g, M, 2), pouches3: (g, M) => C_ADD._pouches(g, M, 3),
  _pouches(g, M, n) {
    for (let i = 0; i < n; i++) {
      const x = (i - (n - 1) / 2) * 0.1;
      add(g, rbox(0.075, 0.075, 0.045, 0.014, M.secondary), x, 0.15, 0.135 - Math.abs(x) * 0.25, 0, x * 5);
      add(g, rbox(0.078, 0.02, 0.05, 0.006, M.dark), x, 0.185, 0.137 - Math.abs(x) * 0.25, 0, x * 5);
    }
  },
  slats3: (g, M) => { for (let i = 0; i < 3; i++) { const y = 0.4 - i * 0.05; tshell(g, M.secondary, [[0.172 - i * 0.003, y - 0.036], [0.176, y]], 0.012, -70 * D, 140 * D); } },
  slats4: (g, M) => { for (let i = 0; i < 4; i++) { const y = 0.42 - i * 0.05; tshell(g, M.secondary, [[0.172 - i * 0.003, y - 0.036], [0.176, y]], 0.012, -70 * D, 140 * D); } },
  band: (g, M) => {
    const sc = add(g, group(null), 0, 0.3, 0, 0, 0, 0, [TSX, 1, TSZ]);
    const b = add(sc, group(null), 0, 0, 0, 0, 0, 0.7);
    add(b, torus(0.195, 0.016, M.dark, Math.PI * 2, 6, 40), 0, 0, 0, Math.PI / 2);
    for (let i = -3; i <= 3; i++) { const a = i * 0.22; add(b, cyl(0.015, 0.015, 0.05, M.metal, 8), Math.sin(a) * 0.205, 0, Math.cos(a) * 0.205); }
  },
  gorget: (g, M) => add(g, shell([[0.085, 0.44], [0.098, 0.5], [0.104, 0.54]], 0.018, 0, Math.PI * 2, M.secondary, 26), 0, 0, 0, 0, 0, 0, [1.3, 1, 1.05]),
  pecs: (g, M) => { for (const s of [1, -1]) tshell(g, M.secondary, [[0.18, 0.3], [0.188, 0.35], [0.186, 0.41]], 0.02, (s > 0 ? 8 : -88) * D, 80 * D); },
  straps: (g, M) => { for (const s of [1, -1]) tshell(g, M.dark, band(TORSO, 0.12, 0.47, 0.034, 6), 0.008, (s * 28 - 6) * D, 12 * D); },
  lights: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.012, 0.05, 0.01, 0.004, M.accentBlue), s * 0.2, 0.33, 0.06, 0, s * 0.9, 0); },
  grenades: (g, M) => { for (let i = 0; i < 3; i++) add(g, sph(0.022, M.metal, 10, 8), 0.075 + i * 0.008, 0.38 - i * 0.06, 0.15 - i * 0.004); },
  holo: (g, M) => { add(g, rbox(0.06, 0.045, 0.012, 0.005, M.dark), 0.09, 0.4, 0.15, 0, 0.35, 0); add(g, plane(0.05, 0.035, M.padGlow), 0.093, 0.4, 0.158, 0, 0.35, 0); },
  plate: (g, M) => add(g, ext([[-0.05, 0.05], [0.05, 0.05], [0.06, -0.03], [0, -0.08], [-0.06, -0.03]], 0.02, M.secondary, 0.006), 0, 0.3, 0.158, 0.05),
  sidebags: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.05, 0.08, 0.09, 0.015, M.secondary), s * 0.18, 0.12, 0.02, 0, 0, 0); },
  knife: (g, M) => { add(g, rbox(0.03, 0.17, 0.02, 0.008, M.dark), 0.11, 0.32, 0.15, 0, 0.35, 0.35); add(g, cyl(0.012, 0.012, 0.07, M.metal, 8), 0.14, 0.43, 0.14, 0, 0.35, 0.35); },
  med: (g, M) => { add(g, rbox(0.06, 0.05, 0.03, 0.01, M.accentWhite), 0.1, 0.43, 0.13, 0, 0.35, 0); add(g, box(0.034, 0.01, 0.004, M.accentBlue), 0.103, 0.43, 0.147, 0, 0.35, 0); add(g, box(0.01, 0.034, 0.004, M.accentBlue), 0.103, 0.43, 0.147, 0, 0.35, 0); },
};
function chestFrom(o) {
  return (g, M) => {
    baseChest(g, M, o.k || 1, { pack: o.pack });
    for (const a of o.add || []) C_ADD[a](g, M);
  };
}
const CHEST_RECIPES = [
  ['ranger', 'Ranger', 'Long-range kit with bedroll and webbing.', { pack: 'roll', add: ['straps', 'pouches2'] }],
  ['grenadier', 'Grenadier', 'Chest-slung grenades and ammo pouches.', { add: ['straps', 'grenades', 'pouches3'] }],
  ['sapper', 'Sapper', 'Twin pressurized tanks and a charge bandolier.', { pack: 'tank', add: ['band', 'sidebags'] }],
  ['pilot', 'Pilot', 'Low-profile flight vest with status lights.', { pack: 'none', add: ['gorget', 'lights', 'holo'] }],
  ['medic', 'Field Medic', 'Medical webbing and side kits.', { add: ['straps', 'med', 'sidebags'] }],
  ['recon', 'Recon', 'Long-range radio pack and chest knife.', { pack: 'radio', add: ['straps', 'knife'] }],
  ['siege', 'Siege', 'Reinforced plate with raised gorget.', { k: 1.1, add: ['pecs', 'gorget', 'plate'] }],
  ['para', 'Paratrooper', 'Jump-jet harness for orbital drops.', { pack: 'jet', add: ['straps'] }],
  ['demo', 'Demolitions', 'Power-cell rack and breaching charges.', { pack: 'cells', add: ['band', 'pouches3'] }],
  ['marksman', 'Marksman', 'Light vest with chest knife and mag pouches.', { add: ['knife', 'pouches2', 'lights'] }],
  ['tanker', 'Tanker', 'Crew armor with side bags and sternum plate.', { k: 1.06, add: ['plate', 'sidebags', 'gorget'] }],
  ['engineer', 'Engineer', 'Pressure tanks and a holo-display.', { pack: 'tank', add: ['holo', 'pouches2', 'sidebags'] }],
  ['commando', 'Commando', 'Bedroll, bandolier, blade, grenades.', { pack: 'roll', add: ['band', 'knife', 'grenades'] }],
  ['rampart', 'Rampart', 'Slatted heavy plate built to soak fire.', { k: 1.12, add: ['pecs', 'slats3', 'gorget'] }],
  ['tactician', 'Tactician', 'Command radio, holo-display, plate insignia.', { pack: 'radio', add: ['holo', 'lights', 'plate'] }],
  ['specops', 'Spec Ops', 'Stripped-down webbing for quiet work.', { pack: 'none', add: ['straps', 'knife', 'pouches3'] }],
  ['gunner', 'Heavy Gunner', 'Power cells and a full ammo bandolier.', { k: 1.08, pack: 'cells', add: ['band', 'pecs', 'sidebags'] }],
  ['infiltrator', 'Infiltrator', 'Minimal plate with signal lights.', { pack: 'none', add: ['lights', 'plate'] }],
  ['jumpmaster', 'Jumpmaster', 'Jump-jets, gorget and drop display.', { pack: 'jet', add: ['gorget', 'holo', 'lights'] }],
  ['fortress', 'Fortress', 'Maximum plating and a support drone.', { k: 1.1, pack: 'drone', add: ['pecs', 'slats4', 'gorget', 'sidebags'] }],
];

// ---- shoulders (left; mirrored)
const S_ADD = {
  layers: (g, M) => { pad(g, M, M.secondary, 0.07, -0.025, -0.55, 1.04, 200); pad(g, M, M.primary, 0.095, -0.085, -0.75, 0.94, 180); },
  layer1: (g, M) => pad(g, M, M.secondary, 0.07, -0.03, -0.6, 1.0, 200),
  fin: (g, M) => add(g, ext([[-0.11, 0], [0.11, 0], [0.05, 0.085], [-0.09, 0.05]], 0.018, M.secondary, 0.005), 0.055, 0.115, 0, 0, Math.PI / 2, -0.32),
  spikes: (g, M) => { for (const z of [-0.06, 0, 0.06]) add(g, cone(0.016, 0.08, M.secondary, 6), 0.08, 0.13, z, 0, 0, -0.5); },
  block: (g, M) => { add(g, rbox(0.03, 0.12, 0.2, 0.012, M.secondary), 0.15, -0.01, 0, 0, 0, -0.3); add(g, rbox(0.05, 0.03, 0.22, 0.01, M.primary), 0.12, 0.1, 0, 0, 0, -0.65); },
  ring: (g, M) => add(g, shell([[0.075, 0.0], [0.08, 0.06], [0.078, 0.12]], 0.016, 215 * D, 110 * D, M.secondary), 0.02, 0.03, 0, 0, 0, -0.1),
  strap: (g, M) => { add(g, rbox(0.03, 0.2, 0.05, 0.008, M.dark), 0.115, -0.08, 0.0, 0, 0, -0.32); add(g, rbox(0.035, 0.03, 0.06, 0.008, M.metal), 0.12, -0.05, 0.0, 0, 0, -0.32); },
  lamp: (g, M) => { add(g, rbox(0.04, 0.035, 0.05, 0.01, M.metal), 0.1, 0.06, 0.1, 0, 0, -0.3); add(g, sph(0.014, M.accentBlue, 10, 8), 0.1, 0.06, 0.128); },
  shield: (g, M) => add(g, ext([[-0.1, 0.07], [0.1, 0.07], [0.09, -0.12], [0, -0.17], [-0.09, -0.12]], 0.016, M.secondary, 0.005), 0.16, -0.05, 0, 0, Math.PI / 2, 0.3),
  studs: (g, M) => bolts(g, M.metal, [[0.1, 0.07, 0.08, 0, 0, -0.35 + Math.PI / 2], [0.1, 0.07, -0.08, 0, 0, -0.35 + Math.PI / 2], [0.12, 0.03, 0.0, 0, 0, -0.35 + Math.PI / 2]], 0.007),
  canister: (g, M) => { add(g, cyl(0.022, 0.022, 0.1, M.metal, 12), 0.04, 0.12, -0.06, Math.PI / 2); add(g, cyl(0.016, 0.016, 0.012, M.accentBlue, 10), 0.04, 0.12, -0.0); },
  antenna: (g, M) => add(g, cyl(0.004, 0.003, 0.3, M.metal, 5), 0.06, 0.25, -0.05, -0.15, 0, -0.2),
  trim: (g, M) => add(g, torus(0.118, 0.008, M.secondary, Math.PI * 1.2, 5, 22), 0.035, 0.035, 0, Math.PI / 2, -0.32, 0, [1, 1.15, 1]),
};
function shoulderFrom(o) {
  return (g, M) => {
    pad(g, M, o.alt ? M.secondary : M.primary, 0.035, 0.04, o.rz || -0.32, o.sc || 1.12, o.arc || 220, o.seg || 26);
    for (const a of o.add || []) S_ADD[a](g, M);
  };
}
const SHOULDER_RECIPES = [
  ['aegis', 'Aegis', 'Pauldron with an outer deflector plate.', { add: ['shield', 'studs'] }],
  ['rampart', 'Rampart', 'Heavy stacked plates and a riot shield.', { sc: 1.2, add: ['layers', 'shield'] }],
  ['spur', 'Spur', 'Studded pad with three short spikes.', { add: ['spikes', 'studs'] }],
  ['hawk', 'Hawk', 'Faceted pad with a tall fin.', { seg: 6, add: ['fin'] }],
  ['mantle', 'Mantle', 'Wide-coverage pad with collar ring.', { sc: 1.2, arc: 260, add: ['ring', 'trim'] }],
  ['carapace', 'Carapace', 'Layered shell plating.', { add: ['layer1', 'trim', 'studs'] }],
  ['spike', 'Impaler', 'Spiked fin for close-quarters fighting.', { seg: 8, add: ['spikes', 'fin'] }],
  ['commsmount', 'Comms Mount', 'Pad with mast antenna and signal lamp.', { add: ['antenna', 'lamp'] }],
  ['halberd', 'Halberd', 'Angular pad with strap and blade fin.', { seg: 6, sc: 1.18, add: ['fin', 'strap'] }],
  ['ironside', 'Ironside', 'Blocky impact armor.', { sc: 1.25, add: ['block', 'studs'] }],
  ['warder', 'Warder', 'Collar guard with outer shield.', { add: ['ring', 'shield'] }],
  ['ridge', 'Ridge', 'Ridged trim and a coolant canister.', { alt: true, add: ['trim', 'canister'] }],
  ['cleaver', 'Cleaver', 'Wide flat pad with heavy fin.', { sc: 1.22, rz: -0.45, add: ['fin', 'block'] }],
  ['mortar', 'Mortar', 'Pad-mounted canister and layering.', { add: ['canister', 'layer1'] }],
  ['pathlight', 'Pathlight', 'Scout pad with search lamp.', { sc: 1.0, add: ['lamp', 'strap'] }],
  ['titan', 'Titan', 'Massive tiered pauldron.', { sc: 1.3, add: ['layers', 'block', 'studs'] }],
  ['crusader', 'Crusader', 'Shield-faced pad with collar ring.', { seg: 8, add: ['shield', 'ring', 'trim'] }],
  ['brigand', 'Brigand', 'Spiked raider pad with strap.', { alt: true, add: ['spikes', 'strap'] }],
  ['sentry', 'Watchman', 'Antenna, lamp and studs for perimeter duty.', { add: ['antenna', 'lamp', 'studs'] }],
  ['monolith', 'Monolith', 'Slab-sided faceted pauldron.', { seg: 4, sc: 1.25, add: ['block', 'trim'] }],
];

// ---- wrists (left; mirrored)
const W_ADD = {
  screen: (g, M) => { add(g, rbox(0.014, 0.08, 0.06, 0.006, M.dark), 0.066, -0.12, 0.0); add(g, plane(0.066, 0.048, M.padGlow), 0.074, -0.12, 0.0, 0, Math.PI / 2, Math.PI / 2); },
  blade: (g, M) => { add(g, rbox(0.03, 0.14, 0.04, 0.01, M.metal), 0.068, -0.13, 0.0); add(g, ext([[0, 0], [0.016, 0], [0.006, -0.3]], 0.006, M.blade, 0.002), 0.076, -0.18, 0.008, 0, Math.PI / 2); },
  twinblade: (g, M) => { W_ADD.blade(g, M); add(g, ext([[0, 0], [0.014, 0], [0.005, -0.26]], 0.006, M.blade, 0.002), 0.076, -0.17, -0.016, 0, Math.PI / 2); },
  cuff: (g, M) => add(g, shell([[0.054, -0.255], [0.072, -0.21], [0.075, -0.18]], 0.012, 0, Math.PI * 2, M.secondary, 24)),
  spikes: (g, M) => { for (const y of [-0.06, -0.12, -0.18]) add(g, cone(0.012, 0.05, M.secondary, 6), 0.075, y, 0, 0, 0, -Math.PI / 2); },
  ridges: (g, M) => { for (const y of [-0.08, -0.12, -0.16]) add(g, shell(band(GAUNT, y - 0.006, y + 0.006, 0.004, 1), 0.006, -40 * D, 260 * D, M.dark, 24)); },
  launcher: (g, M) => { add(g, cyl(0.016, 0.016, 0.16, M.metal, 10), 0.06, -0.12, 0.045); add(g, cyl(0.011, 0.011, 0.01, M.accentBlue, 10), 0.06, -0.205, 0.045); },
  disc: (g, M) => { add(g, cyl(0.045, 0.045, 0.006, M.accentBlue, 24), 0.074, -0.13, 0, 0, 0, Math.PI / 2); add(g, torus(0.046, 0.006, M.metal, Math.PI * 2, 4, 24), 0.075, -0.13, 0, 0, Math.PI / 2, 0); },
  cable: (g, M) => add(g, torus(0.05, 0.006, M.dark, Math.PI * 1.1, 4, 18), 0.03, -0.12, -0.04, 0, Math.PI / 2, 0),
  studs: (g, M) => bolts(g, M.metal, [[0.067, -0.06, 0.02, 0, 0, Math.PI / 2], [0.067, -0.06, -0.02, 0, 0, Math.PI / 2], [0.067, -0.18, 0.02, 0, 0, Math.PI / 2], [0.067, -0.18, -0.02, 0, 0, Math.PI / 2]], 0.006),
  lamp: (g, M) => { add(g, rbox(0.02, 0.03, 0.04, 0.006, M.metal), 0.0, -0.2, 0.062); add(g, sph(0.01, M.accentBlue, 8, 6), 0.0, -0.215, 0.075); },
  plate: (g, M) => add(g, ext([[-0.03, 0.06], [0.03, 0.06], [0.035, -0.08], [0, -0.1], [-0.035, -0.08]], 0.014, M.secondary, 0.004), 0.072, -0.12, 0, 0, Math.PI / 2, 0),
  claws: (g, M) => { for (const z of [-0.025, 0, 0.025]) add(g, ext([[0, 0], [0.01, 0], [0.004, -0.09]], 0.005, M.blade, 0.002), 0.045, -0.24, z, 0, Math.PI / 2); },
  rings: (g, M) => { for (const y of [-0.05, -0.2]) add(g, shell([[0.07, y - 0.012], [0.071, y + 0.012]], 0.01, 0, Math.PI * 2, M.secondary, 24)); },
};
function wristFrom(o) { return (g, M) => { gauntlet(g, M); for (const a of o.add || []) W_ADD[a](g, M); }; }
const WRIST_RECIPES = [
  ['brawler', 'Brawler', 'Studded knuckle-duster gauntlet.', { add: ['studs', 'rings'] }],
  ['datalink', 'Datalink', 'Wrist computer with data cable.', { add: ['screen', 'cable'] }],
  ['grapple', 'Grapple', 'Forearm grapple launcher.', { add: ['launcher', 'ridges'] }],
  ['spiked', 'Spiked', 'Spiked outer plating.', { add: ['spikes', 'cuff'] }],
  ['siegebreaker', 'Siegebreaker', 'Armored plate and reinforced cuff.', { add: ['plate', 'cuff', 'studs'] }],
  ['arc', 'Arc Emitter', 'Projected energy buckler.', { add: ['disc', 'ridges'] }],
  ['fieldkit', 'Field Kit', 'Display, lamp and cable for field repairs.', { add: ['screen', 'lamp', 'cable'] }],
  ['ironfist', 'Ironfist', 'Heavy rings and studs.', { add: ['rings', 'studs', 'plate'] }],
  ['claw', 'Talon Claw', 'Three short punch blades.', { add: ['claws', 'ridges'] }],
  ['bracer', 'Bracer', 'Classic ridged bracer.', { add: ['ridges', 'cuff'] }],
  ['launcher', 'Launcher', 'Wrist launcher with targeting display.', { add: ['launcher', 'screen'] }],
  ['shield', 'Shield Emitter', 'Buckler emitter with studded housing.', { add: ['disc', 'studs', 'cuff'] }],
  ['engineer', 'Engineer', 'Tool lamp, cable and outer plate.', { add: ['lamp', 'cable', 'plate'] }],
  ['riot', 'Riot', 'Outer plate, rings and spikes.', { add: ['plate', 'rings', 'spikes'] }],
  ['fencer', 'Fencer', 'Single deployed blade with a ridged guard.', { add: ['blade', 'ridges'] }],
  ['scoutband', 'Scout Band', 'Compact display and lamp.', { add: ['screen', 'lamp'] }],
  ['heavycuff', 'Heavy Cuff', 'Oversized armored cuff with rings.', { add: ['cuff', 'rings', 'studs'] }],
  ['twinblade', 'Twin Blade', 'Paired forearm blades.', { add: ['twinblade', 'cuff'] }],
  ['commander', 'Commander', 'Command display and buckler emitter.', { add: ['screen', 'disc'] }],
  ['phalanx', 'Phalanx', 'Spiked plate with launcher.', { add: ['plate', 'spikes', 'launcher'] }],
];

// ---- utility (right thigh; outer side is -x)
const U_ADD = {
  strap: (g, M) => add(g, shell(band(THIGH, -0.2, -0.185, 0.008, 1), 0.006, 0, Math.PI * 2, M.dark)),
  strap2: (g, M) => add(g, shell(band(THIGH, -0.32, -0.305, 0.008, 1), 0.006, 0, Math.PI * 2, M.dark)),
  pouch: (g, M) => { add(g, rbox(0.05, 0.09, 0.1, 0.016, M.secondary), -0.112, -0.14, 0.0); add(g, rbox(0.054, 0.03, 0.104, 0.008, M.dark), -0.114, -0.1, 0.0); },
  pouchFront: (g, M) => { add(g, rbox(0.08, 0.08, 0.04, 0.014, M.secondary), -0.02, -0.18, 0.1); add(g, rbox(0.084, 0.024, 0.044, 0.006, M.dark), -0.02, -0.145, 0.1); },
  holster: (g, M) => { add(g, rbox(0.045, 0.19, 0.1, 0.014, M.dark), -0.118, -0.17, 0.0); add(g, rbox(0.04, 0.1, 0.045, 0.01, M.metal), -0.118, -0.04, -0.025, -0.25); },
  knife: (g, M) => { add(g, rbox(0.032, 0.21, 0.045, 0.012, M.dark), -0.1, -0.2, 0.075, 0.12, 0, 0.2); add(g, cyl(0.015, 0.015, 0.08, M.metal, 8), -0.088, -0.06, 0.06, 0.12, 0, 0.2); },
  canisters: (g, M) => { for (const z of [-0.035, 0.04]) { add(g, cyl(0.028, 0.028, 0.12, M.secondary, 12), -0.12, -0.13, z); add(g, cyl(0.02, 0.02, 0.02, M.accentBlue, 10), -0.12, -0.06, z); } },
  medkit: (g, M) => { add(g, rbox(0.06, 0.11, 0.12, 0.02, M.accentWhite), -0.115, -0.14, 0.01); add(g, box(0.004, 0.05, 0.016, M.accentBlue), -0.146, -0.14, 0.01); add(g, box(0.004, 0.016, 0.05, M.accentBlue), -0.146, -0.14, 0.01); },
  grenades: (g, M) => { for (let i = 0; i < 3; i++) add(g, sph(0.022, M.metal, 10, 8), -0.06 + i * 0.045, -0.19, 0.095 - Math.abs(i - 1) * 0.01); },
  radio: (g, M) => { add(g, rbox(0.045, 0.12, 0.07, 0.012, M.dark), -0.115, -0.13, -0.04); add(g, cyl(0.004, 0.004, 0.18, M.metal, 5), -0.115, 0.0, -0.06); },
  mags: (g, M) => { for (let i = 0; i < 3; i++) add(g, rbox(0.03, 0.09, 0.05, 0.008, M.metal), -0.05 + i * 0.035, -0.15, 0.1); },
  tool: (g, M) => { add(g, rbox(0.02, 0.18, 0.025, 0.006, M.metal), -0.11, -0.16, -0.06, 0.1); add(g, torus(0.022, 0.008, M.metal, Math.PI * 1.4, 4, 12), -0.11, -0.06, -0.07, 0, Math.PI / 2, 0); },
  hatchet: (g, M) => { add(g, cyl(0.011, 0.011, 0.24, M.dark, 8), -0.11, -0.17, -0.07, 0.15); add(g, ext([[0, 0], [0.07, 0.02], [0.07, -0.05], [0, -0.03]], 0.008, M.blade, 0.002), -0.11, -0.04, -0.09, 0.15, -Math.PI / 2, 0); },
  flares: (g, M) => { for (let i = 0; i < 3; i++) { add(g, cyl(0.011, 0.011, 0.11, M.secondary, 8), -0.11, -0.15, -0.03 + i * 0.03); add(g, cyl(0.011, 0.011, 0.015, M.accentBlue, 8), -0.11, -0.09, -0.03 + i * 0.03); } },
  drone: (g, M) => { add(g, cyl(0.05, 0.05, 0.02, M.secondary, 18), -0.12, -0.15, 0.0, 0, 0, Math.PI / 2); add(g, cyl(0.018, 0.018, 0.024, M.accentBlue, 12), -0.122, -0.15, 0.0, 0, 0, Math.PI / 2); },
  case: (g, M) => add(g, rbox(0.11, 0.14, 0.035, 0.01, M.secondary), 0.0, -0.17, -0.1),
  beacon: (g, M) => { add(g, cyl(0.022, 0.022, 0.08, M.metal, 12), -0.115, -0.12, 0.04); add(g, sph(0.02, M.accentBlue, 10, 8), -0.115, -0.07, 0.04); },
};
function utilFrom(o) { return (g, M) => { for (const a of o.add) U_ADD[a](g, M); }; }
const UTIL_RECIPES = [
  ['grenadier', 'Grenade Rig', 'Three fragmentation grenades on a thigh strap.', ['strap', 'grenades']],
  ['radioman', 'Radio', 'Thigh-mounted field radio.', ['strap', 'radio']],
  ['magazines', 'Mag Carrier', 'Three spare magazines up front.', ['strap', 'mags']],
  ['mechanic', 'Mechanic', 'Wrench and tool pouch.', ['strap', 'tool', 'pouch']],
  ['woodsman', 'Hatchet', 'Survival hatchet and pouch.', ['strap', 'hatchet', 'pouchFront']],
  ['signal', 'Signal Flares', 'Three emergency flares.', ['strap', 'flares']],
  ['dronebay', 'Drone Dock', 'Folded recon drone.', ['strap', 'drone']],
  ['courier', 'Courier', 'Rear document case and front pouch.', ['strap', 'case', 'pouchFront']],
  ['beacon', 'Beacon', 'Rescue beacon and pouch.', ['strap', 'beacon', 'pouch']],
  ['gunslinger', 'Gunslinger', 'Holster with spare magazines.', ['strap', 'holster', 'mags']],
  ['survivor', 'Survivalist', 'Knife, hatchet and flares.', ['strap', 'strap2', 'knife', 'hatchet']],
  ['breacher', 'Breacher', 'Grenades, canisters and a tool.', ['strap', 'strap2', 'grenades', 'canisters']],
  ['corpsman', 'Corpsman', 'Medkit and flares.', ['strap', 'medkit', 'flares']],
  ['operator', 'Operator', 'Knife, mags and radio.', ['strap', 'strap2', 'knife', 'mags', 'radio']],
  ['scavenger', 'Scavenger', 'Tool, case and pouch.', ['strap', 'tool', 'case', 'pouchFront']],
  ['pathfinder', 'Pathfinder', 'Beacon, flares and front pouch.', ['strap', 'beacon', 'pouchFront']],
  ['sapper', 'Sapper', 'Canisters and a demolition case.', ['strap', 'canisters', 'case']],
  ['duelist', 'Quickdraw', 'Low-slung holster with a blade.', ['strap2', 'holster', 'knife']],
  ['technician', 'Technician', 'Drone, radio and tool.', ['strap', 'strap2', 'drone', 'tool']],
  ['loaded', 'Fully Loaded', 'Everything that fits.', ['strap', 'strap2', 'pouch', 'mags', 'grenades', 'case']],
];

// ---- knees (knee joint space, +z forward)
const K_ADD = {
  plate: (g, M) => add(g, shell([[0.064, -0.13], [0.07, -0.06], [0.064, 0.0]], 0.014, -55 * D, 110 * D, M.secondary)),
  greave: (g, M) => add(g, shell([[0.058, -0.36], [0.08, -0.2], [0.084, -0.12], [0.076, -0.04]], 0.014, -95 * D, 190 * D, M.secondary)),
  thigh: (g, M) => add(g, shell([[0.07, 0.03], [0.085, 0.1], [0.09, 0.15]], 0.016, -70 * D, 140 * D, M.secondary)),
  spike: (g, M) => add(g, cone(0.016, 0.07, M.secondary, 6), 0, 0.0, 0.09, Math.PI / 2),
  sides: (g, M) => { for (const s of [1, -1]) add(g, sph(0.035, M.secondary, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), s * 0.058, 0, 0, 0, 0, -s * Math.PI / 2, [1, 0.5, 1]); },
  ridges: (g, M) => { for (const y of [-0.16, -0.22, -0.28]) add(g, shell(band(SHIN, y - 0.005, y + 0.005, 0.02, 1), 0.006, -80 * D, 160 * D, M.dark)); },
  lamp: (g, M) => { add(g, rbox(0.03, 0.02, 0.02, 0.006, M.metal), 0, -0.1, 0.085); add(g, rbox(0.022, 0.008, 0.006, 0.002, M.accentBlue), 0, -0.1, 0.096); },
  studs: (g, M) => bolts(g, M.metal, [[0.03, -0.1, 0.083], [-0.03, -0.1, 0.083], [0.03, -0.25, 0.088], [-0.03, -0.25, 0.088]], 0.006),
  cap2: (g, M) => add(g, sph(0.04, M.primary, 14, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.045, 0.05, Math.PI / 2 + 0.3, 0, 0, [1.0, 0.5, 1.1]),
  fin: (g, M) => add(g, ext([[0, 0], [0.08, 0.0], [0.03, 0.05]], 0.012, M.secondary, 0.004), 0, 0.02, 0.07, 0, -Math.PI / 2, 0),
};
function kneeFrom(o) { return (g, M) => { kneeCap(g, M, o.r || 0.05); for (const a of o.add || []) K_ADD[a](g, M); }; }
const KNEE_RECIPES = [
  ['spiked', 'Spiked', 'Knee cap with a forward spike.', { r: 0.052, add: ['spike'] }],
  ['skirmisher', 'Skirmisher', 'Cap with side guards.', { add: ['sides'] }],
  ['ridged', 'Ridged', 'Ridged shin plating.', { add: ['plate', 'ridges'] }],
  ['patrol', 'Patrol', 'Shin lamp for night marches.', { add: ['plate', 'lamp'] }],
  ['bolted', 'Bolted', 'Riveted greaves.', { add: ['greave', 'studs'] }],
  ['layered', 'Layered', 'Double-plated knee.', { r: 0.056, add: ['cap2', 'plate'] }],
  ['raider', 'Raider', 'Spiked greaves.', { add: ['greave', 'spike'] }],
  ['thighguard', 'Thigh Guard', 'Covers the lower thigh too.', { add: ['thigh', 'sides'] }],
  ['finned', 'Finned', 'Knee fin and shin plate.', { add: ['fin', 'plate'] }],
  ['sentinel', 'Bastion', 'Full side and front guards.', { r: 0.06, add: ['sides', 'greave', 'thigh'] }],
  ['scoutk', 'Scout', 'Light cap with lamp.', { r: 0.044, add: ['lamp'] }],
  ['crusher', 'Crusher', 'Huge cap and studded greaves.', { r: 0.066, add: ['greave', 'studs', 'cap2'] }],
  ['striker', 'Striker', 'Spiked, finned and ridged.', { add: ['spike', 'fin', 'ridges'] }],
  ['grenadierk', 'Trench', 'Ridged greave with side guards.', { add: ['greave', 'ridges', 'sides'] }],
  ['nightops', 'Night Ops', 'Thigh plate and lamp.', { add: ['thigh', 'lamp', 'plate'] }],
  ['juggernaut', 'Juggernaut', 'Every plate available.', { r: 0.066, add: ['greave', 'thigh', 'sides', 'studs'] }],
  ['ranger', 'Ranger', 'Layered cap and ridges.', { add: ['cap2', 'ridges'] }],
  ['knight', 'Knight', 'Fin, sides and full greave.', { r: 0.058, add: ['fin', 'sides', 'greave'] }],
  ['bruiser', 'Bruiser', 'Spike, studs and thigh guard.', { r: 0.06, add: ['spike', 'studs', 'thigh'] }],
  ['vanguardk', 'Forward', 'Layered cap, lamp and greave.', { add: ['cap2', 'lamp', 'greave'] }],
];

function register(table, recipes, make, priceOffset = 0) {
  return recipes.map(([id, name, desc, o], i) => {
    table[id] = make(o);
    return { id, name, desc, price: PRICES[i] + priceOffset };
  });
}
export const SPARTAN_EXTRA = {
  helmet: register(HELMETS, HELMET_RECIPES, helmetFrom, 200),
  chest: register(CHESTS, CHEST_RECIPES, chestFrom),
  shoulder: register(SHOULDERS, SHOULDER_RECIPES, shoulderFrom),
  wrist: register(WRISTS, WRIST_RECIPES, wristFrom),
  utility: register(UTILITY, UTIL_RECIPES.map(([a, b, c, d]) => [a, b, c, { add: d }]), utilFrom),
  knees: register(KNEES, KNEE_RECIPES, kneeFrom),
};


// ================================================================ concept-sheet pieces
// Chests and pauldrons modelled after the user's armor concept images.
function yokes(g, M, { h = 0.13, w = 0.075, slots = true, x = 0.125 } = {}) {
  for (const s of [1, -1]) {
    add(g, rbox(w, h, 0.27, 0.018, M.primary), s * x, 0.47, -0.01, 0, 0, s * -0.12);
    add(g, rbox(w * 0.9, h * 0.6, 0.05, 0.012, M.primary), s * (x + 0.005), 0.46, 0.13, 0.35, 0, s * -0.12);
    if (slots) for (const z of [0.07, -0.06]) add(g, rbox(w * 0.55, 0.012, 0.04, 0.003, M.dark), s * x, 0.47 + h / 2, z, 0, 0, s * -0.12);
  }
}
function sideVents(g, M, n = 3, y = 0.3) { for (const s of [1, -1]) for (let i = 0; i < n; i++) add(g, rbox(0.012, 0.012, 0.07, 0.004, M.dark), s * 0.218, y - i * 0.03, 0.05, 0, s * 0.5, 0); }
function sideLights(g, M, y = 0.2) { for (const s of [1, -1]) { add(g, rbox(0.02, 0.05, 0.03, 0.006, M.dark), s * 0.215, y, 0.03); add(g, rbox(0.006, 0.03, 0.008, 0.002, M.accentWhite), s * 0.227, y, 0.03); } }
const CONCEPT_CHESTS = {
  bastionplate(g, M) {
    baseChest(g, M, 1.04);
    yokes(g, M);
    sideVents(g, M);
    add(g, ext([[-0.07, 0.04], [0.07, 0.04], [0.05, -0.05], [-0.05, -0.05]], 0.03, M.secondary, 0.008), 0, 0.15, 0.15, -0.15);
    add(g, rbox(0.05, 0.02, 0.012, 0.004, M.dark), 0, 0.42, 0.155);
  },
  rockslide(g, M) {
    baseChest(g, M, 1.08);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0.06], [0.12, 0.05], [0.13, -0.04], [0.02, -0.07]], 0.04, M.primary, 0.01), s * 0.02, 0.37, 0.16, 0, s > 0 ? 0 : Math.PI, 0);
      add(g, ext([[0, 0.04], [0.09, 0.03], [0.1, -0.04], [0.01, -0.05]], 0.035, M.primary, 0.01), s * 0.03, 0.22, 0.155, 0, s > 0 ? 0 : Math.PI, 0);
      add(g, rbox(0.07, 0.1, 0.24, 0.02, M.primary), s * 0.17, 0.44, -0.01, 0, 0, s * -0.3);
    }
    add(g, rbox(0.05, 0.07, 0.03, 0.01, M.primary), 0, 0.06, 0.13);
    add(g, ext([[-0.05, 0.03], [0.05, 0.03], [0.03, -0.03], [-0.03, -0.03]], 0.03, M.primary, 0.008), 0, 0.29, 0.17);
  },
  carrier(g, M) {
    baseChest(g, M);
    yokes(g, M, { h: 0.1 });
    add(g, rbox(0.035, 0.3, 0.02, 0.006, M.dark), 0.0, 0.3, 0.165);
    for (const y of [0.4, 0.3, 0.2]) add(g, rbox(0.05, 0.016, 0.026, 0.004, M.metal), 0, y, 0.172);
    for (const s of [1, -1]) {
      add(g, rbox(0.012, 0.22, 0.014, 0.004, M.dark), s * 0.11, 0.33, 0.16);
      add(g, rbox(0.04, 0.02, 0.012, 0.004, M.dark), s * 0.12, 0.25, 0.165);
    }
    add(g, rbox(0.08, 0.04, 0.012, 0.004, M.dark), 0, 0.27, -0.2);
  },
  sensorrig(g, M) {
    baseChest(g, M);
    yokes(g, M);
    add(g, rbox(0.17, 0.055, 0.05, 0.012, M.dark), 0, 0.12, 0.14);
    for (let i = 0; i < 4; i++) add(g, rbox(0.024, 0.03, 0.01, 0.004, M.metal), -0.054 + i * 0.036, 0.12, 0.166);
    add(g, rbox(0.12, 0.006, 0.006, 0.002, M.accentBlue), 0, 0.148, 0.163);
    for (const s of [1, -1]) for (const y of [0.4, 0.36]) add(g, rbox(0.03, 0.014, 0.01, 0.003, M.dark), s * 0.07, y, 0.152);
  },
  wedge(g, M) {
    baseChest(g, M);
    yokes(g, M, { h: 0.16, w: 0.07, x: 0.12 });
    add(g, ext([[-0.16, 0.12], [-0.08, 0.12], [0, -0.03], [0.08, 0.12], [0.16, 0.12], [0.05, -0.17], [-0.05, -0.17]], 0.035, M.primary, 0.01), 0, 0.3, 0.155);
    add(g, rbox(0.06, 0.07, 0.03, 0.01, M.primary), 0, 0.1, 0.14);
    add(g, rbox(0.03, 0.008, 0.008, 0.003, M.accentWhite), 0, 0.125, 0.157);
    sideLights(g, M);
  },
  desertcarrier(g, M) {
    baseChest(g, M, 1.03);
    add(g, ext([[-0.16, 0.06], [0.16, 0.06], [0.13, -0.05], [-0.13, -0.05]], 0.03, M.primary, 0.01), 0, 0.33, 0.16);
    add(g, ext([[-0.045, 0.03], [0.045, 0.03], [0.035, -0.04], [0, -0.06], [-0.035, -0.04]], 0.03, M.primary, 0.008), 0, 0.22, 0.165);
    for (const [x, y] of [[-0.015, 0.23], [0.015, 0.23], [0, 0.2]]) add(g, cyl(0.004, 0.004, 0.006, M.dark, 6), x, y, 0.182, Math.PI / 2);
    for (const s of [1, -1]) {
      add(g, rbox(0.03, 0.1, 0.03, 0.006, M.dark), s * 0.2, 0.3, 0.06);
      add(g, rbox(0.032, 0.03, 0.034, 0.006, M.metal), s * 0.2, 0.32, 0.06);
      add(g, rbox(0.07, 0.11, 0.22, 0.02, M.primary), s * 0.15, 0.46, -0.01, 0, 0, s * -0.35);
    }
  },
  bracerplate(g, M) {
    baseChest(g, M, 1.04);
    yokes(g, M, { h: 0.09, slots: false });
    for (let i = 0; i < 3; i++) add(g, rbox(0.06, 0.012, 0.012, 0.003, M.dark), 0, 0.33 - i * 0.025, 0.165);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0.05], [0.1, 0.05], [0.11, -0.04], [0, -0.05]], 0.03, M.primary, 0.008), s * 0.05, 0.32, 0.158, 0, s > 0 ? 0 : Math.PI, 0);
      add(g, rbox(0.02, 0.05, 0.014, 0.004, M.dark), s * 0.16, 0.2, 0.12, 0, s * 0.6, 0);
      add(g, rbox(0.012, 0.03, 0.006, 0.002, M.metal), s * 0.166, 0.2, 0.128, 0, s * 0.6, 0);
    }
    for (let i = 0; i < 3; i++) add(g, rbox(0.2 - i * 0.03, 0.035, 0.03, 0.01, M.primary), 0, 0.17 - i * 0.04, 0.13);
  },
  shadowplate(g, M) {
    baseChest(g, M, 1.03);
    add(g, rbox(0.12, 0.1, 0.03, 0.012, M.primary), 0, 0.3, 0.165);
    add(g, rbox(0.09, 0.07, 0.012, 0.008, M.dark), 0, 0.3, 0.181);
    const strap = add(g, group(null), 0.06, 0.38, 0.15, 0, 0, -0.75);
    add(strap, rbox(0.045, 0.34, 0.03, 0.01, M.primary), 0, 0, 0);
    for (let i = -1; i <= 1; i++) add(strap, rbox(0.03, 0.03, 0.012, 0.004, M.dark), 0, i * 0.09, 0.018);
    for (const s of [1, -1]) add(g, cone(0.008, 0.016, M.metal, 3), s * 0.13, 0.22, 0.15, Math.PI / 2);
  },
};
Object.assign(CHESTS, CONCEPT_CHESTS, HS_CHESTS);

// pauldrons: built in a frame where +x is outward, +y up, +z forward
function cpad(g, fn) { const p = add(g, group(null), 0.075, 0.035, 0, 0, 0, -0.3, 1.25); fn(p); }
const CONCEPT_SHOULDERS = {
  ribbed: (g, M) => cpad(g, (p) => {
    add(p, rbox(0.16, 0.15, 0.24, 0.035, M.primary), 0, 0, 0);
    add(p, rbox(0.12, 0.04, 0.18, 0.015, M.primary), -0.01, 0.085, 0);
    for (const y of [0.01, -0.03]) add(p, rbox(0.012, 0.014, 0.08, 0.004, M.dark), 0.082, y, 0.02);
    add(p, rbox(0.05, 0.02, 0.012, 0.004, M.dark), 0.03, -0.06, 0.12);
  }),
  tiered: (g, M) => cpad(g, (p) => {
    add(p, sph(0.13, M.primary, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.04, 0, 0, 0, 0, [1.0, 1.1, 1.05]);
    add(p, rbox(0.1, 0.05, 0.2, 0.02, M.primary), -0.01, 0.1, 0);
    add(p, rbox(0.07, 0.04, 0.16, 0.015, M.primary), -0.01, 0.14, 0);
    add(p, rbox(0.06, 0.016, 0.012, 0.004, M.dark), 0.04, -0.06, 0.12);
  }),
  inset: (g, M) => cpad(g, (p) => {
    add(p, rbox(0.17, 0.14, 0.27, 0.03, M.primary), 0, 0, 0);
    add(p, rbox(0.012, 0.09, 0.12, 0.006, M.primary), 0.09, 0, 0);
    add(p, rbox(0.01, 0.07, 0.1, 0.004, M.secondary), 0.093, 0, 0);
    add(p, rbox(0.1, 0.04, 0.12, 0.012, M.primary), -0.02, 0.085, 0);
  }),
  device: (g, M) => cpad(g, (p) => {
    add(p, rbox(0.15, 0.15, 0.23, 0.035, M.primary), 0, 0, 0);
    add(p, rbox(0.04, 0.12, 0.08, 0.01, M.dark), 0.09, 0.0, 0.0);
    add(p, rbox(0.006, 0.01, 0.03, 0.002, M.accentWhite), 0.112, 0.045, 0.0);
    for (const y of [0.0, -0.03]) add(p, rbox(0.012, 0.012, 0.05, 0.004, M.dark), 0.07, y, -0.08);
    add(p, rbox(0.11, 0.04, 0.16, 0.015, M.primary), -0.01, 0.085, 0);
  }),
  beacon: (g, M) => cpad(g, (p) => {
    add(p, rbox(0.17, 0.15, 0.25, 0.04, M.primary), 0, 0, 0);
    add(p, rbox(0.07, 0.05, 0.1, 0.012, M.primary), -0.02, 0.09, 0);
    add(p, rbox(0.012, 0.05, 0.035, 0.004, M.dark), 0.088, 0.02, 0.04);
    add(p, rbox(0.012, 0.006, 0.03, 0.002, M.accentWhite), 0.088, -0.06, 0.11);
    add(p, rbox(0.08, 0.012, 0.012, 0.003, M.dark), 0.02, -0.06, 0.128);
  }),
  peaked: (g, M) => cpad(g, (p) => {
    add(p, ext([[-0.12, -0.08], [0.12, -0.08], [0.1, 0.04], [0.02, 0.15], [-0.04, 0.15], [-0.1, 0.04]], 0.15, M.primary, 0.02), 0.0, 0, 0, 0, Math.PI / 2, 0);
    for (const [y, z] of [[0.04, 0.02], [0.04, -0.02], [0.01, 0.02], [0.01, -0.02]]) add(p, cyl(0.005, 0.005, 0.006, M.dark, 6), 0.078, y, z, 0, 0, Math.PI / 2);
    for (let i = 0; i < 3; i++) add(p, rbox(0.012, 0.008, 0.05, 0.002, M.dark), 0.078, -0.04 - i * 0.012, 0);
  }),
  antenna: (g, M) => cpad(g, (p) => {
    add(p, ext([[-0.12, -0.07], [0.12, -0.07], [0.12, 0.04], [0.05, 0.1], [-0.05, 0.1], [-0.12, 0.04]], 0.16, M.primary, 0.016), 0.0, 0, 0, 0, Math.PI / 2, 0);
    add(p, rbox(0.012, 0.07, 0.04, 0.004, M.metal), 0.085, -0.0, 0.0);
    for (const z of [-0.05, 0.05]) { add(p, cyl(0.006, 0.006, 0.12, M.metal, 6), 0.0, 0.15, z, z * 3, 0, 0); add(p, rbox(0.02, 0.02, 0.02, 0.004, M.dark), 0, 0.1, z); }
  }),
  handle: (g, M) => cpad(g, (p) => {
    add(p, sph(0.13, M.primary, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, -0.03, 0, 0, 0, 0, [1.0, 0.9, 1.1]);
    add(p, rbox(0.15, 0.06, 0.22, 0.02, M.primary), 0, -0.07, 0);
    for (const z of [0.07, -0.07]) add(p, ext([[-0.03, 0.03], [0.03, 0.03], [0.04, 0], [0.02, -0.03], [-0.02, -0.03], [-0.04, 0]], 0.01, M.dark, 0.003), 0.09, 0.0, z, 0, Math.PI / 2, 0);
    add(p, torus(0.025, 0.007, M.dark, Math.PI, 4, 12), 0, 0.09, 0);
  }),
  crimsonfacet: (g, M) => cpad(g, (p) => {
    add(p, shell([[0.13, -0.08], [0.135, -0.02], [0.11, 0.04], [0.06, 0.08], [0.0, 0.09]], 0.02, -20 * D, 220 * D, M.primary, 6), 0, 0, 0, 0, 0, 0, [1, 1, 1.1]);
    add(p, rbox(0.09, 0.03, 0.08, 0.01, M.metal), -0.01, 0.09, 0.0);
    add(p, rbox(0.012, 0.06, 0.04, 0.006, M.metal), 0.13, -0.03, 0.0);
    add(p, rbox(0.03, 0.05, 0.03, 0.006, M.primary), 0.12, 0.02, 0.0);
  }),
};
Object.assign(SHOULDERS, CONCEPT_SHOULDERS, HS_SHOULDERS);

// panel-built helmets replace the earlier single-dome designs
Object.assign(HELMETS, SPARTAN_HELMETS, HS_HELMETS);

export function applySpartan(rig, cfg, M, changed) {
  const all = !changed;
  const set = (key, anchors, table) => {
    if (!all && changed !== key) return;
    for (const a of [].concat(anchors)) {
      clear(a);
      (table[cfg[key]] || Object.values(table)[0])(a, M);
      bake(a, true);
    }
  };
  set('helmet', rig.helmet, HELMETS);
  set('chest', rig.chest, CHESTS);
  set('shoulderL', rig.shoulderL, SHOULDERS);
  set('shoulderR', rig.shoulderR, SHOULDERS);
  set('wrist', [rig.wristL, rig.wristR], WRISTS);
  set('utility', rig.utility, UTILITY);
  set('knees', [rig.kneeL, rig.kneeR], KNEES);
  return rig.chest.userData.emblem;
}
