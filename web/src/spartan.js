// Procedural armored super-soldier ("Spartan" in the menus). Original design.
// A human body in a ribbed undersuit with curved armor plates wrapped over it.
import { rbox, box, cap, sph, cyl, torus, ext, plane, add, group, clear, limb, shell, bolts, bake } from './parts.js';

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
export function buildSpartan(M) {
  const root = group(null);
  const rig = {};
  const pelvis = rig.pelvis = group(root, 0, 1.0, 0);
  const PS = [1.25, 1, 0.92];

  // pelvis, belt, codpiece, rear plate, hip plates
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

  // legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.095, -0.05, 0, -0.02, 0, s * 0.025);
    add(hip, limb(THIGH, M.suit), 0, 0, 0, 0, 0, 0, [1, 1, 1.05]);
    add(hip, shell([[0.07, -0.38], [0.089, -0.27], [0.1, -0.15], [0.103, -0.06]], 0.017, -80 * D, 150 * D, M.primary), 0, 0, 0, 0, 0, 0, [1, 1, 1.08]);
    add(hip, shell([[0.08, -0.3], [0.095, -0.18], [0.098, -0.08]], 0.013, (s > 0 ? 55 : -125) * D, 70 * D, M.secondary), 0, 0, 0);
    add(hip, shell(band(THIGH, -0.3, -0.29, 0.016, 1), 0.006, -70 * D, 140 * D, M.dark), 0, 0, 0, 0, 0, 0, [1, 1, 1.08]);

    const knee = group(hip, 0, -0.43, 0, 0.05);
    add(knee, sph(0.055, M.suit, 14, 10), 0, 0, 0);
    add(knee, limb(SHIN, M.suit), 0, 0, 0);
    add(knee, shell([[0.054, -0.38], [0.065, -0.3], [0.079, -0.2], [0.083, -0.12], [0.075, -0.05]], 0.017, -112 * D, 220 * D, M.primary), 0, 0, 0);
    add(knee, shell([[0.064, -0.26], [0.072, -0.16], [0.066, -0.08]], 0.012, 140 * D, 80 * D, M.secondary), 0, 0, 0);
    add(knee, rbox(0.012, 0.16, 0.012, 0.004, M.secondary), 0, -0.2, 0.08, 0.05);
    rig['knee' + side] = group(knee);

    const ankle = group(knee, 0, -0.43, 0, -0.03);
    rig['hipJ' + side] = hip; rig['kneeJ' + side] = knee; rig['ankleJ' + side] = ankle;
    add(ankle, torus(0.044, 0.012, M.dark, Math.PI * 2, 6, 18), 0, 0.01, 0, Math.PI / 2);
    add(ankle, ext([[-0.065, 0.05], [-0.07, -0.02], [-0.06, -0.068], [0.16, -0.068], [0.19, -0.05], [0.185, -0.025], [0.11, 0.0], [0.06, 0.03], [0.05, 0.075], [-0.055, 0.085]], 0.1, M.primary, 0.012), 0, 0, 0, 0, -Math.PI / 2, 0);
    add(ankle, rbox(0.108, 0.024, 0.275, 0.008, M.dark), 0, -0.074, 0.06);
    add(ankle, rbox(0.098, 0.03, 0.075, 0.012, M.secondary), 0, -0.045, 0.145, 0.22);
    add(ankle, rbox(0.104, 0.014, 0.1, 0.005, M.dark), 0, -0.02, 0.07, 0.35);
    for (const t of [1, -1]) add(ankle, cyl(0.02, 0.02, 0.012, M.metal, 10), t * 0.055, 0.0, -0.005, 0, 0, Math.PI / 2);
    rig['hip' + side] = hip;
    if (s < 0) rig.utility = group(hip);
  }

  // torso
  const torso = rig.torso = group(pelvis, 0, 0.06, 0);
  add(torso, limb(TORSO, M.suit, 26), 0, 0, 0, 0, 0, 0, [TSX, 1, TSZ]);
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
    add(sh, limb(UPPER, M.suit), 0, 0, 0);
    add(sh, shell([[0.056, -0.24], [0.066, -0.15], [0.072, -0.08], [0.071, -0.04]], 0.015, s * 90 * D - 95 * D, 190 * D, M.primary), 0, 0, 0);
    const elbow = group(sh, 0, -0.29, 0, -0.22, 0, s * -0.04);
    add(elbow, sph(0.046, M.suit, 12, 10), 0, 0, 0);
    add(elbow, sph(0.042, M.secondary, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.005, -0.03, -Math.PI / 2, 0, 0, [1, 0.7, 1.15]);
    add(elbow, limb(FORE, M.suit), 0, 0, 0);
    rig['wrist' + side] = group(elbow);
    if (s < 0) rig['wrist' + side].scale.x = -1;
    const hand = group(elbow, 0, -0.262, 0.005, 0.06);
    buildHand(hand, M, s, true);
    rig['hand' + side] = hand;
    rig['elbow' + side] = elbow;
    rig['arm' + side] = sh;
  }

  poseSpartan(rig);

  // merge static meshes on every bone to keep draw calls low
  const groups = [];
  root.traverse((o) => { if (o.isGroup) groups.push(o); });
  groups.forEach((g) => bake(g, false));
  return { root, rig };
}

/**
 * Heroic combat-ready stance: wide planted feet, weight on the back leg,
 * torso twisted toward the viewer, lead fist raised, rear fist clenched low.
 */
function poseSpartan(r) {
  const set = (o, x, y, z) => o.rotation.set(x, y, z);
  r.pelvis.rotation.set(0.02, 0.32, -0.03);
  r.pelvis.position.y = 0.95;
  // lead (left) leg forward and bent, rear (right) leg braced back
  set(r.hipJL, -0.5, -0.1, 0.16);
  set(r.kneeJL, 0.62, 0, 0);
  set(r.ankleJL, -0.14, 0.12, -0.13);
  set(r.hipJR, 0.32, 0.12, -0.17);
  set(r.kneeJR, 0.28, 0, 0);
  set(r.ankleJR, -0.6, -0.3, 0.15);
  // torso counter-twists to face forward, leaning into the stance
  set(r.torso, 0.1, -0.42, 0.05);
  set(r.neck, -0.05, 0.05, -0.02);
  set(r.head, 0.1, -0.05, 0.04);
  // lead arm up and forward, fist at chest height
  set(r.armL, -0.75, 0.2, 0.32);
  set(r.elbowL, -1.55, 0.25, 0.1);
  set(r.handL, 0.15, 0, -0.2);
  // rear arm angled out, fist clenched at the hip
  set(r.armR, 0.25, -0.1, -0.32);
  set(r.elbowR, -0.55, -0.1, 0.05);
  set(r.handR, 0.1, 0, 0.15);
}

function buildHand(h, M, s, fist = false) {
  add(h, rbox(0.032, 0.085, 0.082, 0.013, M.dark), 0, -0.04, 0);
  add(h, rbox(0.012, 0.058, 0.068, 0.005, M.primary), s * 0.018, -0.035, 0);
  for (let i = 0; i < 4; i++) {
    const z = 0.03 - i * 0.02;
    const f = group(h, s * 0.002, -0.082, z, 0, 0, -s * (fist ? 1.45 : 0.25 + i * 0.05));
    add(f, cap(0.0095, 0.024, M.dark), 0, -0.02, 0);
    add(f, rbox(0.008, 0.018, 0.014, 0.003, M.primary), s * 0.009, -0.02, 0);
    const f2 = group(f, 0, -0.042, 0, 0, 0, -s * (fist ? 1.5 : 0.6));
    add(f2, cap(0.0085, 0.02, M.dark), 0, -0.017, 0);
  }
  const t = group(h, -s * 0.006, -0.03, 0.042, fist ? 0.9 : 0.55, 0, -s * (fist ? 0.9 : 0.35));
  add(t, cap(0.011, 0.026, M.dark), 0, -0.024, 0);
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

function baseChest(g, M, k = 1) {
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
  // backpack module
  add(g, rbox(0.24, 0.25, 0.075, 0.025, M.primary), 0, 0.32, -0.172 * k);
  add(g, rbox(0.2, 0.06, 0.02, 0.008, M.secondary), 0, 0.42, -0.21 * k);
  for (let i = 0; i < 3; i++) add(g, rbox(0.15, 0.01, 0.014, 0.004, M.dark), 0, 0.33 - i * 0.025, -0.211 * k);
  for (const s of [1, -1]) {
    add(g, cyl(0.024, 0.028, 0.05, M.metal, 12), s * 0.075, 0.18, -0.175 * k);
    add(g, cyl(0.018, 0.018, 0.012, M.dark, 12), s * 0.075, 0.154, -0.175 * k);
  }
  bolts(g, M.metal, [[-0.1, 0.4, -0.21 * k], [0.1, 0.4, -0.21 * k], [-0.1, 0.22, -0.21 * k], [0.1, 0.22, -0.21 * k]], 0.006);
  g.userData.emblem = [-0.085, 0.365, 0.144 * k, -0.36];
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
function pad(g, M, mat = M.primary, x = 0.035, y = 0.04, rz = -0.32, sc = 1.12, arc = 220) {
  add(g, shell(PAD, 0.016, (90 - arc / 2) * D, arc * D, mat, 26), x, y, 0, 0, 0, rz, [sc, sc, sc * 1.15]);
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
