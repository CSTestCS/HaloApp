// Procedural tall alien warrior ("Elite" in the menus). Original design:
// reptilian, digitigrade legs, crested armor with glowing energy seams.
import { buildEliteHead, ELITE_HELMETS } from './elitehead.js';
import { HS_ELITE_HELMETS, HS_ELITE_HARNESS, HS_ELITE_SHOULDERS } from './hselite.js';
import { addModel, hasModel } from './models.js';
import { rbox, box, cap, sph, cyl, cone, torus, ext, add, group, clear, limb, shell, bolts, bake } from './parts.js';

const D = Math.PI / 180;

// Blender-built body segment for a bone (mirrored for the right side); false if not available
function seg(g, id, M, s = 1) {
  if (!hasModel(id)) return false;
  const m = addModel(g, id, M);
  if (s < 0) m.scale.x = -1;
  return true;
}

const TORSO = [[0.13, -0.06], [0.125, 0.06], [0.14, 0.18], [0.17, 0.3], [0.18, 0.4], [0.17, 0.48], [0.13, 0.54], [0.07, 0.58]];

export function buildElite(M) {
  const root = group(null);
  const rig = { root, fingers: {} };
  const pelvis = rig.pelvis = group(root, 0, 1.16, 0);
  const PS = [1.3, 1, 0.92];

  if (!seg(pelvis, 'el_pelvis', M)) {
    add(pelvis, limb([[0.11, -0.1], [0.145, -0.04], [0.15, 0.02], [0.14, 0.08]], M.suit, 22), 0, 0, 0, 0, 0, 0, PS);
    add(pelvis, shell([[0.152, 0.02], [0.156, 0.075]], 0.02, 0, Math.PI * 2, M.secondary, 30), 0, 0, 0, 0, 0, 0, PS);
    add(pelvis, shell([[0.159, 0.04], [0.16, 0.05]], 0.006, 0, Math.PI * 2, M.glow, 30), 0, 0, 0, 0, 0, 0, PS);
    add(pelvis, sph(0.03, M.glow, 12, 8), 0, 0.048, 0.148);
    add(pelvis, torus(0.036, 0.008, M.metal, Math.PI * 2, 6, 18), 0, 0.048, 0.146);
    // loincloth-like armored flaps front/back and side tassets
    add(pelvis, shell([[0.1, -0.32], [0.13, -0.18], [0.15, -0.06], [0.155, 0.0]], 0.014, -24 * D, 48 * D, M.primary, 20), 0, 0, 0.01, 0, 0, 0, [1.3, 1, 0.98]);
    add(pelvis, shell([[0.096, -0.3], [0.098, -0.18], [0.1, -0.06]], 0.004, -5 * D, 10 * D, M.glow, 6), 0, 0, 0.03, 0, 0, 0, [1.3, 1, 1.3]);
    add(pelvis, shell([[0.11, -0.3], [0.14, -0.15], [0.155, 0.0]], 0.014, 150 * D, 60 * D, M.primary, 20), 0, 0, -0.01, 0, 0, 0, [1.3, 1, 0.98]);
    for (const s of [1, -1]) {
      add(pelvis, shell([[0.16, -0.16], [0.168, -0.07], [0.162, 0.0]], 0.014, (s > 0 ? 60 : -120) * D, 60 * D, M.secondary, 20), 0, 0, 0, 0, 0, 0, PS);
      bolts(pelvis, M.metal, [[s * 0.205, -0.03, 0, 0, 0, Math.PI / 2]], 0.008);
    }
  }

  // digitigrade legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.13, -0.04, 0);
    if (!seg(hip, 'el_thigh', M, s)) {
      add(hip, limb([[0.06, -0.47], [0.075, -0.4], [0.1, -0.26], [0.115, -0.12], [0.11, -0.02], [0.085, 0.04]], M.suit), 0, 0, 0, 0, 0, 0, [1, 1, 1.15]);
    }
    const knee = group(hip, 0, -0.46, 0);
    if (!seg(knee, 'el_shin', M, s)) {
      add(knee, sph(0.075, M.suit), 0, 0, 0);
      add(knee, limb([[0.042, -0.43], [0.05, -0.34], [0.07, -0.2], [0.072, -0.1], [0.062, 0.0]], M.suit), 0, 0, 0);
    }
    const ankle = group(knee, 0, -0.42, 0);
    if (!seg(ankle, 'el_ankle', M, s)) {
      add(ankle, sph(0.058, M.skin, 14, 10), 0, 0, 0);
      add(ankle, limb([[0.07, -0.3], [0.068, -0.22], [0.072, -0.1], [0.06, 0.0]], M.skin), 0, 0, 0, 0, 0, 0, [1.15, 1, 1.05]);
      add(ankle, shell([[0.075, -0.27], [0.08, -0.18], [0.075, -0.08]], 0.016, 120 * D, 120 * D, M.secondary, 18), 0, 0, 0);
      add(ankle, cone(0.02, 0.09, M.tooth, 6), 0, -0.02, -0.05, -2.3, 0, 0);
    }
    const foot = group(ankle, 0, -0.3, 0);
    buildFoot(foot, M, s);
    rig['thigh' + side] = group(hip);
    rig['shin' + side] = group(knee);
    if (s < 0) { rig['thigh' + side].scale.x = -1; rig['shin' + side].scale.x = -1; }
    rig['hipJ' + side] = hip; rig['kneeJ' + side] = knee; rig['ankleJ' + side] = ankle; rig['foot' + side] = foot;
  }

  // torso, leaning forward
  const torso = rig.torso = group(pelvis, 0, 0.08, 0);
  if (!seg(torso, 'el_torso', M)) {
    add(torso, limb(TORSO, M.suit, 26), 0, 0, 0, 0, 0, 0, [1.45, 1, 0.95]);
  }
  rig.chest = group(torso, 0, 0.36, 0); rig.chest.scale.setScalar(1.15);
  const neck = rig.neck = group(torso, 0, 0.55, 0.03);
  add(neck, limb([[0.095, -0.02], [0.08, 0.08], [0.07, 0.16], [0.068, 0.24]], M.skin, 16), 0, 0, 0, 0, 0, 0, [1, 1, 1.15]);
  for (let i = 0; i < 4; i++) add(neck, cone(0.014, 0.05, M.skin, 5), 0, 0.03 + i * 0.06, -0.07, -1.9, 0, 0);
  const head = rig.head = group(neck, 0, 0.25, 0.02); head.scale.setScalar(1.6);
  buildEliteHead(head, M, rig);
  rig.helmet = group(head);

  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const sh = group(torso, s * 0.35, 0.49, 0);
    const shM = seg(sh, 'el_upper', M, s);
    if (!shM) add(sh, sph(0.1, M.suit), 0, 0, 0);
    const pad = rig['shoulder' + side] = group(sh);
    pad.scale.set(s < 0 ? -1.2 : 1.2, 1.2, 1.2);
    if (!shM) add(sh, limb([[0.06, -0.37], [0.072, -0.3], [0.092, -0.18], [0.1, -0.08], [0.095, 0.0]], M.suit), 0, 0, 0);
    const elbow = group(sh, 0, -0.37, 0);
    if (!seg(elbow, 'el_fore', M, s)) {
      add(elbow, sph(0.068, M.suit), 0, 0, 0);
      add(elbow, limb([[0.05, -0.33], [0.056, -0.28], [0.076, -0.15], [0.078, -0.06], [0.066, 0.0]], M.suit), 0, 0, 0);
    }
    const wr = rig['wrist' + side] = group(elbow, 0, -0.16, 0);
    wr.scale.set(s < 0 ? -1.12 : 1.12, 1.05, 1.12);
    const hand = group(elbow, 0, -0.35, 0.0);
    rig.fingers[side] = buildClaw(hand, M, s);
    rig['arm' + side] = sh; rig['elbow' + side] = elbow; rig['hand' + side] = hand;
  }
  const groups = [];
  root.traverse((o) => { if (o.isGroup) groups.push(o); });
  groups.forEach((g) => bake(g, false));
  return { root, rig };
}

function buildFoot(f, M, s) {
  // heavy, rounded foot with two large round toes and blunt nails
  add(f, sph(0.095, M.skin, 22, 16), 0, 0.012, 0.03, 0, 0, 0, [1.15, 0.72, 1.3]);
  add(f, sph(0.07, M.skin, 16, 12), 0, 0.0, -0.06, 0, 0, 0, [1.05, 0.75, 0.9]);
  for (const t of [1, -1]) {
    const toe = group(f, t * 0.05, -0.005, 0.11, 0, t * 0.12, 0);
    add(toe, sph(0.058, M.skin, 18, 14), 0, 0, 0.02, 0, 0, 0, [0.95, 0.85, 1.25]);
    add(toe, sph(0.042, M.skin, 16, 12), 0, -0.004, 0.08, 0, 0, 0, [0.95, 0.85, 1.0]);
    add(toe, sph(0.03, M.tooth, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.004, 0.11, 0.9, 0, 0, [1.0, 0.8, 1.2]);
    add(toe, sph(0.044, M.secondary, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.022, 0.03, 0.2, 0, 0, [1.0, 0.45, 1.3]);
  }
  // armored instep plate
  add(f, sph(0.09, M.secondary, 18, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.03, 0.0, 0.1, 0, 0, [1.05, 0.5, 1.2]);
  add(f, torus(0.06, 0.008, M.glow, Math.PI, 4, 16), 0, 0.05, 0.0, -Math.PI / 2 + 0.1, 0, Math.PI, [1.2, 1, 1]);
}

function buildClaw(h, M, s) {
  add(h, sph(0.055, M.skin, 14, 10), 0, -0.03, 0, 0, 0, 0, [0.75, 1.2, 1.0]);
  add(h, rbox(0.03, 0.06, 0.07, 0.01, M.secondary), s * 0.035, -0.025, 0);
  const fingers = [];
  for (let f = 0; f < 3; f++) {
    const z = (f - 1) * 0.032;
    const g1 = group(h, 0, -0.085, z, (f - 1) * 0.25, 0, -s * 0.3);
    const gg = { f: g1 };
    add(g1, cap(0.015, 0.05, M.skin), 0, -0.035, 0);
    const g2 = group(g1, 0, -0.07, 0, 0, 0, -s * 0.45);
    gg.f2 = g2; fingers.push(gg);
    add(g2, cap(0.013, 0.035, M.skin), 0, -0.025, 0);
    add(g2, cone(0.012, 0.055, M.tooth, 6), 0, -0.07, 0, Math.PI, 0, s * 0.3);
  }
  const th = group(h, -s * 0.02, -0.04, 0.05, 0.9, 0, -s * 0.4);
  add(th, cap(0.016, 0.045, M.skin), 0, -0.03, 0);
  add(th, cone(0.012, 0.045, M.tooth, 6), 0, -0.075, 0, Math.PI, 0, 0);
  return fingers;
}

function buildHead(h, M, rig) {
  // serpentine reptile skull: broad back, long flattened wedge snout
  add(h, sph(0.115, M.skin, 22, 16), 0, 0.02, -0.03, 0, 0, 0, [0.9, 0.75, 1.1]);
  // upper snout: a lathe laid along +z and flattened
  add(h, limb([[0.095, 0], [0.09, 0.07], [0.078, 0.15], [0.062, 0.23], [0.045, 0.29], [0.022, 0.325], [0.0, 0.33]], M.skin, 20), 0, 0.0, 0.02, Math.PI / 2, 0, 0, [1.0, 1, 0.48]);
  // brow ridges over the eyes
  for (const s of [1, -1]) {
    add(h, ext([[0, 0], [0.1, -0.004], [0.13, -0.03], [0.02, -0.028]], 0.03, M.skin, 0.008), s * 0.058, 0.055, 0.01, 0, -Math.PI / 2, s * 0.35);
    // slit-pupil eyes
    add(h, sph(0.027, M.eye, 14, 10), s * 0.083, 0.03, 0.085, 0, 0, 0, [0.8, 1, 1.15]);
    add(h, box(0.005, 0.036, 0.012, M.mouth), s * 0.104, 0.03, 0.093, 0, s * 1.2, 0);
    // nostrils
    add(h, sph(0.006, M.mouth, 6, 5), s * 0.018, 0.026, 0.32, 0, 0, 0, [1, 0.6, 1.4]);
    // lip scales along the jaw line
    for (let i = 0; i < 6; i++) add(h, sph(0.015, M.skin, 8, 6), s * (0.075 - i * 0.009), -0.02, 0.05 + i * 0.048, 0, 0, 0, [0.8, 0.6, 1.3]);
    // cobra-like hood frills behind the jaw
    add(h, ext([[0, 0], [0.1, 0.06], [0.16, 0.0], [0.14, -0.08], [0.04, -0.07]], 0.01, M.skin, 0.003), s * 0.08, -0.02, -0.05, 0, s * -1.2, 0);
    for (let i = 0; i < 3; i++) add(h, cone(0.008, 0.06, M.tooth, 5), s * (0.15 + i * 0.01), 0.02 - i * 0.04, -0.1 - i * 0.012, 0, 0, -s * (1.2 + i * 0.3));
  }
  // dorsal spines running back over the skull
  for (let i = 0; i < 4; i++) add(h, cone(0.016 - i * 0.002, 0.07 - i * 0.008, M.skin, 6), 0, 0.09 - i * 0.02, -0.06 - i * 0.05, -1.9, 0, 0);
  // upper teeth and long front fangs
  for (let i = 0; i < 5; i++) for (const s of [1, -1]) add(h, cone(0.006, 0.02, M.tooth, 4), s * (0.06 - i * 0.008), -0.035, 0.06 + i * 0.04, Math.PI);
  for (const s of [1, -1]) add(h, cone(0.009, 0.055, M.tooth, 6), s * 0.026, -0.05, 0.28, Math.PI - 0.15);
  add(h, limb([[0.06, 0], [0.055, 0.1], [0.04, 0.2], [0.015, 0.27]], M.mouth, 14), 0, -0.032, 0.03, Math.PI / 2, 0, 0, [1, 1, 0.15]);

  // hinged lower jaw, open in a roar
  const jaw = rig.jaw = group(h, 0, -0.04, -0.02, 0.26);
  add(jaw, limb([[0.075, 0], [0.072, 0.08], [0.06, 0.17], [0.044, 0.25], [0.02, 0.3]], M.skin, 18), 0, -0.012, 0.02, Math.PI / 2, 0, 0, [1.0, 1, 0.35]);
  add(jaw, limb([[0.058, 0], [0.054, 0.1], [0.04, 0.2], [0.015, 0.27]], M.mouth, 14), 0, 0.01, 0.03, Math.PI / 2, 0, 0, [1, 1, 0.15]);
  for (let i = 0; i < 5; i++) for (const s of [1, -1]) add(jaw, cone(0.006, 0.02, M.tooth, 4), s * (0.05 - i * 0.007), 0.024, 0.06 + i * 0.04);
  // forked tongue
  const tg = group(jaw, 0, 0.018, 0.08, -0.15);
  add(tg, cap(0.006, 0.14, M.mouth2), 0, 0, 0.08, Math.PI / 2, 0, 0);
  for (const s of [1, -1]) add(tg, cap(0.0035, 0.035, M.mouth2), s * 0.007, 0.0, 0.17, Math.PI / 2, s * 0.3, 0);
}

// ---------------------------------------------------------------- helmets
function helmShell(g, M, sx = 1, sy = 1, sz = 1) {
  add(g, sph(0.14, M.primary, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, 0.03, -0.05, 0, 0, 0, [0.88 * sx, 0.8 * sy, 1.35 * sz]);
  add(g, ext([[-0.065, 0.0], [0.065, 0.0], [0.05, 0.03], [0, 0.045], [-0.05, 0.03]], 0.13, M.secondary, 0.008), 0, 0.062, 0.1, 0.12);
  for (const s of [1, -1]) add(g, ext([[0, 0.02], [0.17, 0.03], [0.2, -0.02], [0.02, -0.05]], 0.02, M.primary), s * 0.1, 0.0, -0.06, 0, s * Math.PI / 2, 0);
}

const HELMETS = {
  stalker(g, M) {
    helmShell(g, M);
    add(g, ext([[0, 0], [0.28, 0.0], [0.33, 0.05], [0.05, 0.05]], 0.02, M.secondary), 0, 0.11, 0.1, 0, Math.PI / 2);
  },
  prowler(g, M) {
    helmShell(g, M);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0], [0.22, 0.06], [0.26, 0.12], [0.03, 0.05]], 0.018, M.secondary), s * 0.11, 0.05, 0.04, 0, s > 0 ? Math.PI / 2 + 0.25 : Math.PI / 2 - 0.25, 0);
      add(g, rbox(0.015, 0.02, 0.2, 0.005, M.glow), s * 0.05, 0.1, 0.0, 0.1);
    }
    add(g, rbox(0.04, 0.03, 0.28, 0.01, M.secondary), 0, 0.14, -0.04, 0.1);
  },
  crested(g, M) {
    helmShell(g, M);
    add(g, ext([[0, 0], [0.3, 0.0], [0.42, 0.22], [0.3, 0.2], [0.08, 0.06]], 0.025, M.secondary), 0, 0.1, 0.1, 0, Math.PI / 2);
    add(g, ext([[0, 0], [0.26, 0.0], [0.36, 0.17], [0.08, 0.04]], 0.012, M.glow, 0.003), 0, 0.125, 0.07, 0, Math.PI / 2);
  },
  tempest(g, M) {
    helmShell(g, M, 1.05, 1.05, 1.05);
    for (const s of [1, -1]) {
      const horn = add(g, group(null), s * 0.08, 0.1, -0.08, -0.9, 0, s * -0.35);
      add(horn, cone(0.035, 0.26, M.secondary, 10), 0, 0.12, 0);
      add(horn, torus(0.036, 0.008, M.glow, Math.PI * 2, 4, 14), 0, 0.02, 0, Math.PI / 2);
      add(g, rbox(0.012, 0.012, 0.16, 0.004, M.glow), s * 0.04, 0.065, 0.14, 0.25, s * 0.15);
    }
  },
  warlord(g, M) {
    helmShell(g, M, 1.08, 1.1, 1.05);
    add(g, ext([[0, 0], [0.12, 0.0], [0.1, 0.44], [0.04, 0.36]], 0.03, M.secondary), 0, 0.08, 0.0, -0.25, Math.PI / 2);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0], [0.1, 0.0], [0.1, 0.32], [0.04, 0.26]], 0.022, M.secondary), s * 0.07, 0.07, -0.03, -0.35, Math.PI / 2, s * 0.3);
      add(g, ext([[0, 0], [0.08, 0.0], [0.06, 0.24]], 0.015, M.glow, 0.003), s * 0.05, 0.1, -0.02, -0.3, Math.PI / 2, s * 0.15);
    }
    add(g, rbox(0.17, 0.04, 0.05, 0.015, M.secondary), 0, 0.07, 0.17, 0.3);
  },
};

// ---------------------------------------------------------------- harness
function baseHarness(g, M, s = 1) {
  add(g, sph(0.25, M.primary, 26, 16, 0, Math.PI * 2, 0, Math.PI * 0.62), 0, -0.02, 0.0, 0, 0, 0, [1.05 * s, 0.85 * s, 0.78 * s]);
  add(g, sph(0.22, M.secondary, 22, 10, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.35, Math.PI * 0.3), 0, -0.02, 0.03, 0, 0, 0, [1.08 * s, 0.95, 0.84 * s]);
  // glowing energy seams across the chest
  for (const sd of [1, -1]) {
    add(g, torus(0.2 * s, 0.005, M.glow, 0.9, 4, 18), 0, -0.02, 0.012, 0, 0, sd > 0 ? 0.25 : Math.PI - 1.15, [1.05, 0.75, 1]);
    add(g, ext([[0, 0], [0.09, 0.03], [0.1, -0.02], [0.01, -0.04]], 0.03, M.secondary, 0.008), sd * 0.12, 0.1, 0.12, 0.3, sd > 0 ? -0.5 : Math.PI + 0.5, 0);
  }
  // segmented abdomen bands
  for (let i = 0; i < 3; i++) {
    const y = -0.24 + i * 0.043;
    add(g, shell([[0.121 + i * 0.006, y], [0.125 + i * 0.006, y + 0.034]], 0.012, -72 * D, 144 * D, i % 2 ? M.primary : M.secondary, 24), 0, 0, 0, 0, 0, 0, [1.45, 1, 0.95]);
  }
  add(g, rbox(0.016, 0.12, 0.012, 0.005, M.glow), 0, -0.2, 0.128, 0.1);
  // collar and back carapace
  add(g, torus(0.085, 0.022, M.secondary, Math.PI * 2, 8, 24), 0, 0.15, 0.02, Math.PI / 2 - 0.3, 0, 0, [1.25, 1.1, 1]);
  add(g, sph(0.24, M.primary, 22, 12, Math.PI * 0.62, Math.PI * 0.76, 0.25, Math.PI * 0.5), 0, -0.04, -0.02, 0, 0, 0, [1.05 * s, 0.9 * s, 0.85 * s]);
  for (let i = 0; i < 3; i++) add(g, ext([[0, 0], [0.09, 0], [0.03, 0.06]], 0.02, M.secondary, 0.006), 0, 0.08 - i * 0.09, -0.22 * s + i * 0.01, -0.4, Math.PI / 2);
  add(g, rbox(0.014, 0.25, 0.014, 0.005, M.glow), 0, -0.02, -0.215 * s, -0.15);
  bolts(g, M.metal, [[-0.17, 0.05, 0.13, Math.PI / 2, 0, 0], [0.17, 0.05, 0.13, Math.PI / 2, 0, 0]], 0.009);
  g.userData.emblem = [-0.11, 0.04, 0.2 * s, -0.4];
}

const HARNESS = {
  skirmish(g, M) { baseHarness(g, M); },
  raider(g, M) {
    baseHarness(g, M);
    add(g, rbox(0.03, 0.24, 0.02, 0.008, M.glow), 0, -0.04, 0.205, -0.25);
    for (const s of [1, -1]) add(g, rbox(0.12, 0.03, 0.03, 0.01, M.secondary), s * 0.1, -0.14, 0.15, 0, s * 0.4);
  },
  champion(g, M) {
    baseHarness(g, M, 1.06);
    add(g, sph(0.045, M.glow, 14, 10), 0, 0.02, 0.21);
    add(g, torus(0.06, 0.014, M.secondary, Math.PI * 2, 8, 20), 0, 0.02, 0.205);
    for (const s of [1, -1]) add(g, ext([[0, 0], [0.14, 0.04], [0.16, -0.04], [0.02, -0.06]], 0.03, M.secondary), s * 0.06, -0.1, 0.17, 0, s > 0 ? 0 : Math.PI, 0);
    g.userData.emblem = [-0.13, 0.1, 0.205];
  },
  overseer(g, M) {
    baseHarness(g, M, 1.05);
    add(g, cyl(0.15, 0.2, 0.14, M.secondary, 18, true), 0, 0.2, -0.03, -0.35);
    for (let i = 0; i < 3; i++) add(g, ext([[0, 0], [0.12, 0], [0.04, 0.18 - i * 0.03]], 0.02, M.secondary), 0, 0.12 - i * 0.12, -0.24 - i * 0.01, -0.3, Math.PI / 2);
    add(g, rbox(0.02, 0.2, 0.02, 0.006, M.glow), 0, 0.0, -0.235);
  },
};

// ---------------------------------------------------------------- shoulders (left, mirrored for right)
const SHOULDERS = {
  swept(g, M) {
    add(g, sph(0.15, M.primary, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0.04, 0, 0, 0, 0, -0.35, [1.0, 0.75, 1.3]);
    add(g, sph(0.12, M.secondary, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0.06, 0.035, 0, 0, 0, -0.35, [1.0, 0.6, 1.25]);
    add(g, torus(0.148, 0.011, M.secondary, Math.PI * 2, 5, 28), 0.04, 0.0, 0, Math.PI / 2, -0.35, 0, [1, 1.3, 1]);
    add(g, torus(0.152, 0.004, M.glow, Math.PI, 4, 20), 0.042, 0.004, 0, Math.PI / 2, -0.35, 0, [1, 1.3, 1]);
    bolts(g, M.metal, [[0.1, 0.07, 0.08, 0, 0, -0.35 + Math.PI / 2], [0.1, 0.07, -0.08, 0, 0, -0.35 + Math.PI / 2]], 0.008);
  },
  flared(g, M) {
    add(g, sph(0.17, M.primary, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0.07, 0, 0, 0, 0, -0.6, [1.1, 0.6, 1.3]);
    add(g, ext([[0, 0], [0.18, 0.06], [0.2, -0.0], [0.04, -0.04]], 0.2, M.secondary), 0.08, 0.02, 0, 0, 0, 0.1);
    add(g, torus(0.175, 0.005, M.glow, Math.PI, 4, 20), 0.07, 0.0, 0, Math.PI / 2, -0.6, 0, [1.1, 1.3, 1]);
  },
  spined(g, M) {
    SHOULDERS.swept(g, M);
    for (let i = 0; i < 3; i++) add(g, cone(0.022, 0.16, M.secondary, 6), 0.06 + i * 0.03, 0.08 - i * 0.03, -0.08 + i * 0.05, -0.8, 0, -0.6);
  },
  crescent(g, M) {
    add(g, ext([[0, 0.12], [0.2, 0.1], [0.24, -0.06], [0.14, 0.02], [0.02, 0.0], [-0.02, 0.06]], 0.3, M.primary), 0.0, 0.0, 0, 0, 0, -0.1);
    add(g, ext([[0.02, 0.1], [0.2, 0.085], [0.22, -0.02], [0.16, 0.04], [0.03, 0.03]], 0.31, M.glow, 0.0), 0.0, 0.006, 0, 0, 0, -0.1);
  },
};

const GT = [[0.06, -0.3], [0.072, -0.22], [0.082, -0.12], [0.082, -0.04], [0.075, 0.0]];
function gauntlet(g, M) {
  add(g, shell(GT, 0.016, -55 * D, 290 * D, M.primary, 24), 0, 0.12, 0);
  for (const y of [0.1, -0.06]) add(g, shell([[0.085, y - 0.015], [0.088, y + 0.01]], 0.012, 0, Math.PI * 2, M.secondary, 24));
  add(g, ext([[0, 0], [0.16, 0.0], [0.13, 0.03], [0.02, 0.03]], 0.02, M.secondary, 0.006), 0.075, 0.08, 0, 0, Math.PI / 2, -Math.PI / 2);
}
const WRISTS = {
  banded(g, M) { gauntlet(g, M); },
  spurred(g, M) {
    gauntlet(g, M);
    add(g, cone(0.025, 0.18, M.secondary, 6), 0.0, 0.1, -0.09, -0.5);
    add(g, cone(0.018, 0.12, M.secondary, 6), 0.03, 0.0, -0.085, -0.6);
  },
  gilded(g, M) {
    gauntlet(g, M);
    for (const y of [0.06, -0.02, -0.1]) add(g, torus(0.083, 0.005, M.glow, Math.PI * 2, 4, 24), 0, y, 0, Math.PI / 2);
  },
};

const THP = [[0.085, -0.4], [0.11, -0.28], [0.122, -0.14], [0.118, -0.05]];
const SHP = [[0.058, -0.36], [0.076, -0.22], [0.08, -0.12], [0.072, -0.04]];
const LEGS = {
  strider(t, sh, M) {
    add(t, shell(THP, 0.018, -70 * D, 140 * D, M.primary), 0, 0, 0, 0, 0, 0, [1, 1, 1.18]);
    add(t, shell([[0.1, -0.33], [0.118, -0.2], [0.12, -0.1]], 0.014, 60 * D, 60 * D, M.secondary), 0, 0, 0);
    add(sh, shell(SHP, 0.016, 110 * D, 140 * D, M.primary), 0, 0, 0);
    add(sh, rbox(0.012, 0.18, 0.012, 0.004, M.glow), 0, -0.2, -0.085);
  },
  raptor(t, sh, M) {
    LEGS.strider(t, sh, M);
    add(sh, ext([[0, 0], [0.12, 0.02], [0.18, -0.06], [0.04, -0.05]], 0.1, M.secondary), 0, 0.02, 0.0, 0, Math.PI / 2, -0.2);
    bolts(t, M.metal, [[0.0, -0.2, 0.14], [0.0, -0.3, 0.12]], 0.008);
  },
  bladed(t, sh, M) {
    add(t, shell([[0.09, -0.42], [0.118, -0.28], [0.13, -0.14], [0.126, -0.04]], 0.02, -80 * D, 160 * D, M.primary), 0, 0, 0, 0, 0, 0, [1, 1, 1.18]);
    add(t, shell([[0.11, -0.35], [0.126, -0.2], [0.128, -0.1]], 0.016, 55 * D, 70 * D, M.secondary), 0, 0, 0);
    add(sh, shell([[0.062, -0.38], [0.082, -0.22], [0.086, -0.12], [0.078, -0.03]], 0.018, 100 * D, 160 * D, M.primary), 0, 0, 0);
    add(sh, ext([[0, 0], [0.04, 0], [0.02, -0.28]], 0.02, M.blade, 0.003), 0, -0.04, -0.12);
    add(sh, rbox(0.014, 0.24, 0.014, 0.005, M.glow), 0, -0.2, -0.092);
  },
};

// ================================================================ generated variants
const PRICES = [400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1400, 1600, 1800, 2000, 2200, 2500, 2800, 3200, 3600, 4000, 5000];

const EH = {
  lowcrest: (g, M) => add(g, ext([[0, 0], [0.28, 0.0], [0.33, 0.05], [0.05, 0.05]], 0.02, M.secondary), 0, 0.11, 0.1, 0, Math.PI / 2),
  tallcrest: (g, M) => add(g, ext([[0, 0], [0.3, 0.0], [0.42, 0.22], [0.3, 0.2], [0.08, 0.06]], 0.025, M.secondary), 0, 0.1, 0.1, 0, Math.PI / 2),
  glowcrest: (g, M) => add(g, ext([[0, 0], [0.26, 0.0], [0.36, 0.17], [0.08, 0.04]], 0.012, M.glow, 0.003), 0, 0.125, 0.07, 0, Math.PI / 2),
  fan: (g, M) => { for (const a of [-0.5, 0, 0.5]) add(g, ext([[0, 0], [0.22, 0.0], [0.3, 0.12], [0.06, 0.05]], 0.014, M.secondary, 0.004), a * 0.12, 0.11, 0.02, 0, Math.PI / 2, a); },
  double: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.3, 0.0], [0.34, 0.06], [0.05, 0.05]], 0.016, M.secondary, 0.004), s * 0.045, 0.1, 0.1, 0, Math.PI / 2, s * 0.2); },
  backswept: (g, M) => add(g, ext([[0, 0], [0.42, 0.03], [0.48, 0.08], [0.05, 0.045]], 0.016, M.secondary, 0.004), 0, 0.115, 0.1, 0, Math.PI / 2),
  horns: (g, M) => { for (const s of [1, -1]) { const h = add(g, group(null), s * 0.08, 0.1, -0.08, -0.9, 0, s * -0.35); add(h, cone(0.035, 0.26, M.secondary, 10), 0, 0.12, 0); add(h, torus(0.036, 0.008, M.glow, Math.PI * 2, 4, 14), 0, 0.02, 0, Math.PI / 2); } },
  ram: (g, M) => { for (const s of [1, -1]) add(g, torus(0.065, 0.018, M.secondary, Math.PI * 1.35, 6, 18), s * 0.115, 0.05, -0.08, 0, Math.PI / 2, 0.4); },
  spikes: (g, M) => { for (let i = 0; i < 4; i++) add(g, cone(0.016, 0.08 - i * 0.008, M.secondary, 6), 0, 0.13 - i * 0.015, -0.03 - i * 0.055, -1.2); },
  sidefins: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.22, 0.06], [0.26, 0.12], [0.03, 0.05]], 0.018, M.secondary), s * 0.11, 0.05, 0.04, 0, s > 0 ? Math.PI / 2 + 0.25 : Math.PI / 2 - 0.25, 0); },
  glow: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.012, 0.012, 0.18, 0.004, M.glow), s * 0.05, 0.1, 0.0, 0.1); },
  crown: (g, M) => {
    add(g, ext([[0, 0], [0.12, 0.0], [0.1, 0.44], [0.04, 0.36]], 0.03, M.secondary), 0, 0.08, 0.0, -0.25, Math.PI / 2);
    for (const s of [1, -1]) add(g, ext([[0, 0], [0.1, 0.0], [0.1, 0.32], [0.04, 0.26]], 0.022, M.secondary), s * 0.07, 0.07, -0.03, -0.35, Math.PI / 2, s * 0.3);
  },
  snout: (g, M) => { add(g, rbox(0.085, 0.016, 0.2, 0.006, M.secondary), 0, 0.035, 0.19, 0.12); add(g, rbox(0.01, 0.006, 0.17, 0.002, M.glow), 0, 0.045, 0.19, 0.12); },
  cheek: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0.03], [0.1, 0.02], [0.08, -0.04], [0, -0.03]], 0.014, M.secondary, 0.004), s * 0.085, -0.01, 0.0, 0, Math.PI / 2, 0); },
  gem: (g, M) => { add(g, sph(0.022, M.glow, 12, 10), 0, 0.105, 0.11); add(g, torus(0.024, 0.006, M.secondary, Math.PI * 2, 4, 16), 0, 0.105, 0.11); },
  hood: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.12, 0.07], [0.18, 0.0], [0.15, -0.09], [0.04, -0.07]], 0.012, M.primary, 0.004), s * 0.09, -0.0, -0.06, 0, s * -1.2, 0); },
  tusks: (g, M) => { for (const s of [1, -1]) add(g, cone(0.014, 0.09, M.tooth, 8), s * 0.09, -0.05, 0.08, Math.PI / 2 + 0.6, 0, s * 0.2); },
  antlers: (g, M) => { for (const s of [1, -1]) { const a = add(g, group(null), s * 0.06, 0.12, -0.06, -0.5, 0, -s * 0.5); add(a, cone(0.016, 0.22, M.secondary, 6), 0, 0.11, 0); add(a, cone(0.01, 0.1, M.secondary, 6), 0.0, 0.12, 0.0, 0.8, 0, 0); add(a, cone(0.01, 0.08, M.secondary, 6), 0.0, 0.06, 0.0, -0.8, 0, 0); } },
};
function eHelmetFrom(o) { return (g, M) => { helmShell(g, M, o.s || 1, o.s || 1, o.s || 1); for (const a of o.add) EH[a](g, M); }; }
const E_HELMETS = [
  ['asp', 'Asp', 'Low hunting helm with a snout guard.', { add: ['lowcrest', 'snout'] }],
  ['cobra', 'Cobra', 'Hooded helm that flares like a striking serpent.', { add: ['hood', 'glow', 'lowcrest'] }],
  ['mamba', 'Mamba', 'Sleek backswept speed helm.', { add: ['backswept', 'glow'] }],
  ['krait', 'Krait', 'Banded twin-crest helm.', { add: ['double', 'cheek'] }],
  ['taipan', 'Taipan', 'Fanned crest of three blades.', { add: ['fan', 'snout'] }],
  ['adder', 'Adder', 'Ram-horned brawler helm.', { add: ['ram', 'spikes'] }],
  ['boomslang', 'Boomslang', 'Arboreal hunter with side fins and gem.', { add: ['sidefins', 'gem'] }],
  ['viper', 'Viper', 'Tusked ambush helm.', { add: ['tusks', 'lowcrest', 'cheek'] }],
  ['sidewinder', 'Sidewinder', 'Desert helm with spined crown.', { add: ['spikes', 'sidefins'] }],
  ['rattler', 'Rattler', 'Hood plates and rattling spines.', { add: ['hood', 'spikes', 'snout'] }],
  ['hydra', 'Hydra', 'Many-horned clan helm.', { s: 1.05, add: ['horns', 'fan'] }],
  ['wyrm', 'Wyrm', 'Antlered elder helm.', { add: ['antlers', 'gem'] }],
  ['drake', 'Drake', 'Tall glowing crest with cheek guards.', { add: ['tallcrest', 'glowcrest', 'cheek'] }],
  ['gorgon', 'Gorgon', 'Hood, tusks and burning gem.', { add: ['hood', 'tusks', 'gem'] }],
  ['leviathan', 'Leviathan', 'Massive ram horns and crown.', { s: 1.08, add: ['ram', 'crown'] }],
  ['naga', 'Naga', 'Temple helm with gem and twin crests.', { add: ['double', 'gem', 'glow'] }],
  ['coil', 'Coil', 'Spiral-horned stalker.', { add: ['ram', 'backswept'] }],
  ['ferdelance', 'Fer-de-Lance', 'Lance-crested champion helm.', { add: ['backswept', 'tallcrest', 'snout'] }],
  ['copperhead', 'Copperhead', 'Antlers, tusks and cheek armor.', { add: ['antlers', 'tusks', 'cheek'] }],
  ['python', 'Python', 'Supreme crown with glowing channels.', { s: 1.1, add: ['crown', 'glow', 'hood', 'gem'] }],
];

const EHA = {
  line: (g, M) => add(g, rbox(0.03, 0.24, 0.02, 0.008, M.glow), 0, -0.04, 0.205, -0.25),
  core: (g, M) => { add(g, sph(0.045, M.glow, 14, 10), 0, 0.02, 0.21); add(g, torus(0.06, 0.014, M.secondary, Math.PI * 2, 8, 20), 0, 0.02, 0.205); },
  collar: (g, M) => add(g, cyl(0.15, 0.2, 0.14, M.secondary, 18, true), 0, 0.2, -0.03, -0.35),
  spines: (g, M) => { for (let i = 0; i < 3; i++) add(g, ext([[0, 0], [0.12, 0], [0.04, 0.18 - i * 0.03]], 0.02, M.secondary), 0, 0.12 - i * 0.12, -0.24 - i * 0.01, -0.3, Math.PI / 2); },
  wings: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0], [0.14, 0.04], [0.16, -0.04], [0.02, -0.06]], 0.03, M.secondary), s * 0.06, -0.1, 0.17, 0, s > 0 ? 0 : Math.PI, 0); },
  spikes: (g, M) => { for (const s of [1, -1]) for (let i = 0; i < 2; i++) add(g, cone(0.016, 0.07, M.secondary, 6), s * (0.1 + i * 0.05), 0.08 - i * 0.04, 0.19 - i * 0.02, Math.PI / 2 - 0.3); },
  gem: (g, M) => { add(g, sph(0.03, M.glow, 12, 8), 0, 0.12, 0.19); add(g, torus(0.034, 0.008, M.metal, Math.PI * 2, 4, 16), 0, 0.12, 0.188); },
  ribs: (g, M) => { for (let i = 0; i < 3; i++) add(g, torus(0.15 + i * 0.01, 0.004, M.glow, 1.2, 4, 16), 0, -0.1 - i * 0.04, 0.0, Math.PI / 2, 0, Math.PI / 2 - 0.6, [1.4, 1, 1]); },
  layer: (g, M) => add(g, sph(0.23, M.secondary, 22, 8, Math.PI * 0.3, Math.PI * 0.4, Math.PI * 0.3, Math.PI * 0.18), 0, 0.0, 0.05, 0, 0, 0, [1.12, 0.9, 0.86]),
  sash: (g, M) => add(g, torus(0.22, 0.016, M.dark, Math.PI * 2, 6, 32), 0, -0.02, 0.0, Math.PI / 2, 0.55, 0, [1.05, 0.85, 1]),
  trophies: (g, M) => { for (let i = 0; i < 5; i++) add(g, cone(0.01, 0.05, M.tooth, 5), -0.12 + i * 0.06, -0.06 - Math.abs(i - 2) * 0.02, 0.205 - Math.abs(i - 2) * 0.012, Math.PI); },
  studs: (g, M) => bolts(g, M.metal, [[-0.08, 0.1, 0.2, Math.PI / 2], [0.08, 0.1, 0.2, Math.PI / 2], [-0.14, 0.0, 0.18, Math.PI / 2], [0.14, 0.0, 0.18, Math.PI / 2]], 0.009),
};
function eHarnessFrom(o) { return (g, M) => { baseHarness(g, M, o.s || 1); for (const a of o.add) EHA[a](g, M); }; }
const E_HARNESS = [
  ['warband', 'Warband', 'Clan sash and trophy teeth.', { add: ['sash', 'trophies'] }],
  ['huntersmail', "Hunter's Mail", 'Ribbed glow and core.', { add: ['ribs', 'core'] }],
  ['fangbearer', 'Fangbearer', 'Necklace of trophies over spiked plates.', { add: ['trophies', 'spikes'] }],
  ['ironscale', 'Ironscale', 'Layered plates and studs.', { add: ['layer', 'studs'] }],
  ['sunforged', 'Sunforged', 'Radiant gem with wing plates.', { add: ['gem', 'wings'] }],
  ['bloodsworn', 'Bloodsworn', 'Spiked chest and glowing seam.', { add: ['spikes', 'line'] }],
  ['ascendant', 'Ascendant', 'High collar and gem.', { s: 1.05, add: ['collar', 'gem'] }],
  ['duskmail', 'Duskmail', 'Dark sash over ribbed glow.', { add: ['sash', 'ribs'] }],
  ['stormguard', 'Stormguard', 'Spinal fins and core.', { add: ['spines', 'core', 'line'] }],
  ['spinebreaker', 'Spinebreaker', 'Spikes, spines and studs.', { add: ['spikes', 'spines', 'studs'] }],
  ['templeguard', 'Templeguard', 'Collar, layered plate and gem.', { s: 1.05, add: ['collar', 'layer', 'gem'] }],
  ['venomcoat', 'Venomcoat', 'Ribbed glow and wing plates.', { add: ['ribs', 'wings', 'line'] }],
  ['ridgeback', 'Ridgeback', 'Spinal ridge and layered front.', { add: ['spines', 'layer'] }],
  ['starborn', 'Starborn', 'Gem, core and studs.', { add: ['gem', 'core', 'studs'] }],
  ['oathkeeper', 'Oathkeeper', 'Sash, collar and trophies.', { s: 1.04, add: ['sash', 'collar', 'trophies'] }],
  ['riftwalker', 'Riftwalker', 'Glowing ribs and spines.', { add: ['ribs', 'spines', 'gem'] }],
  ['ashen', 'Ashen', 'Layered plating with wing guards.', { add: ['layer', 'wings', 'studs'] }],
  ['crownguard', 'Crownguard', 'Collar, spines and core.', { s: 1.06, add: ['collar', 'spines', 'core'] }],
  ['deepscale', 'Deepscale', 'Heavy layers and trophies.', { s: 1.08, add: ['layer', 'trophies', 'line'] }],
  ['highborn', 'Highborn', 'Every honor of the clan.', { s: 1.08, add: ['collar', 'spines', 'gem', 'wings', 'ribs'] }],
];

const ESA = {
  spikes: (g, M) => { for (let i = 0; i < 3; i++) add(g, cone(0.022, 0.16, M.secondary, 6), 0.06 + i * 0.03, 0.08 - i * 0.03, -0.08 + i * 0.05, -0.8, 0, -0.6); },
  layer: (g, M) => add(g, sph(0.12, M.secondary, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0.1, -0.06, 0, 0, 0, -0.7, [1.0, 0.6, 1.2]),
  fin: (g, M) => add(g, ext([[-0.12, 0], [0.12, 0], [0.04, 0.1], [-0.1, 0.06]], 0.018, M.secondary, 0.005), 0.05, 0.1, 0, 0, Math.PI / 2, -0.35),
  horn: (g, M) => add(g, cone(0.03, 0.2, M.secondary, 8), 0.1, 0.12, -0.02, -0.3, 0, -0.9),
  gem: (g, M) => add(g, sph(0.02, M.glow, 10, 8), 0.1, 0.09, 0.1),
  glowtrim: (g, M) => add(g, torus(0.152, 0.004, M.glow, Math.PI, 4, 20), 0.042, 0.004, 0, Math.PI / 2, -0.35, 0, [1, 1.3, 1]),
  studs: (g, M) => bolts(g, M.metal, [[0.1, 0.07, 0.08, 0, 0, -0.35 + Math.PI / 2], [0.1, 0.07, -0.08, 0, 0, -0.35 + Math.PI / 2], [0.13, 0.02, 0, 0, 0, -0.35 + Math.PI / 2]], 0.008),
  blade: (g, M) => add(g, ext([[0, 0], [0.22, 0.02], [0.05, 0.05]], 0.012, M.blade, 0.003), 0.12, 0.0, 0.05, 0, Math.PI, -0.2),
};
function eShoulderFrom(o) { return (g, M) => { SHOULDERS[o.base](g, M); for (const a of o.add) ESA[a](g, M); }; }
const E_SHOULDERS = [
  ['thorned', 'Thorned', 'Swept plates with a horn.', { base: 'swept', add: ['horn'] }],
  ['tiered', 'Tiered', 'Double-layered guard.', { base: 'swept', add: ['layer', 'studs'] }],
  ['finback', 'Finback', 'Flared plate with a fin.', { base: 'flared', add: ['fin'] }],
  ['jeweled', 'Jeweled', 'Set with a glowing gem.', { base: 'swept', add: ['gem', 'studs'] }],
  ['razor', 'Razor', 'Crescent with an edge blade.', { base: 'crescent', add: ['blade'] }],
  ['bristle', 'Bristle', 'Flared with spikes.', { base: 'flared', add: ['spikes'] }],
  ['sentinelguard', 'Warden Plate', 'Layered with fin and trim.', { base: 'swept', add: ['layer', 'fin'] }],
  ['horned', 'Horned', 'Crescent with horn.', { base: 'crescent', add: ['horn', 'gem'] }],
  ['storm', 'Stormcaller', 'Flared, glowing trim and gem.', { base: 'flared', add: ['gem', 'studs'] }],
  ['ironhide', 'Ironhide', 'Studded layered plates.', { base: 'spined', add: ['layer'] }],
  ['wingblade', 'Wingblade', 'Fin and edge blade.', { base: 'swept', add: ['fin', 'blade'] }],
  ['crowned', 'Crowned', 'Spikes and gem.', { base: 'swept', add: ['spikes', 'gem'] }],
  ['moonblade', 'Moonblade', 'Crescent with layering and studs.', { base: 'crescent', add: ['layer', 'studs'] }],
  ['ravager', 'Ravager', 'Horn and spikes.', { base: 'flared', add: ['horn', 'spikes'] }],
  ['bastion', 'Bulwark Plate', 'Heavy layering with horn.', { base: 'flared', add: ['layer', 'horn'] }],
  ['eclipse', 'Eclipse', 'Crescent with fin and spikes.', { base: 'crescent', add: ['fin', 'spikes'] }],
  ['seraph', 'Seraph', 'Swept, glowing, finned.', { base: 'swept', add: ['glowtrim', 'fin', 'gem'] }],
  ['dreadspike', 'Dreadspike', 'Spined with horn and blade.', { base: 'spined', add: ['horn', 'blade'] }],
  ['overlord', 'Overlord', 'Flared, layered, horned.', { base: 'flared', add: ['layer', 'horn', 'studs'] }],
  ['apex', 'Apex', 'The most decorated pauldron.', { base: 'crescent', add: ['horn', 'gem', 'fin', 'layer'] }],
];

const EWA = {
  spur: (g, M) => add(g, cone(0.025, 0.18, M.secondary, 6), 0.0, 0.1, -0.09, -0.5),
  rings: (g, M) => { for (const y of [0.06, -0.02, -0.1]) add(g, torus(0.083, 0.005, M.glow, Math.PI * 2, 4, 24), 0, y, 0, Math.PI / 2); },
  blade: (g, M) => add(g, ext([[0, 0], [0.025, 0], [0.01, -0.36]], 0.008, M.blade, 0.002), 0.085, 0.08, 0, 0, Math.PI / 2),
  shield: (g, M) => { add(g, cyl(0.07, 0.07, 0.006, M.glow, 24), 0.09, -0.02, 0, 0, 0, Math.PI / 2); add(g, torus(0.07, 0.008, M.secondary, Math.PI * 2, 4, 24), 0.092, -0.02, 0, 0, Math.PI / 2, 0); },
  spikes: (g, M) => { for (const y of [0.08, 0.0, -0.08]) add(g, cone(0.014, 0.06, M.secondary, 6), 0.088, y, 0, 0, 0, -Math.PI / 2); },
  fin: (g, M) => add(g, ext([[0, 0], [0.2, 0.0], [0.16, 0.05], [0.02, 0.04]], 0.016, M.secondary, 0.005), 0.08, 0.1, 0, 0, Math.PI / 2, -Math.PI / 2),
  gem: (g, M) => add(g, sph(0.018, M.glow, 10, 8), 0.088, 0.02, 0.0),
  studs: (g, M) => bolts(g, M.metal, [[0.088, 0.05, 0.03, 0, 0, Math.PI / 2], [0.088, 0.05, -0.03, 0, 0, Math.PI / 2], [0.088, -0.08, 0.03, 0, 0, Math.PI / 2], [0.088, -0.08, -0.03, 0, 0, Math.PI / 2]], 0.007),
};
function eWristFrom(o) { return (g, M) => { gauntlet(g, M); for (const a of o.add) EWA[a](g, M); }; }
const E_WRISTS = [
  ['razorback', 'Razorback', 'Long forearm blade.', ['blade']],
  ['aegisband', 'Aegis Band', 'Energy buckler.', ['shield']],
  ['thornguard', 'Thornguard', 'Row of spikes.', ['spikes']],
  ['finned', 'Finned', 'Swept forearm fin.', ['fin']],
  ['jeweled', 'Jeweled', 'Gem-set and studded.', ['gem', 'studs']],
  ['spurblade', 'Spurblade', 'Spur and blade.', ['spur', 'blade']],
  ['radiant', 'Radiant', 'Glow rings and gem.', ['rings', 'gem']],
  ['bulwark', 'Bulwark', 'Buckler and studs.', ['shield', 'studs']],
  ['ripper', 'Ripper', 'Spikes and spur.', ['spikes', 'spur']],
  ['storm', 'Storm', 'Rings and fin.', ['rings', 'fin']],
  ['executioner', 'Executioner', 'Blade with glowing rings.', ['blade', 'rings']],
  ['warden', 'Keeper', 'Fin and buckler.', ['fin', 'shield']],
  ['impaler', 'Impaler', 'Blade and spikes.', ['blade', 'spikes']],
  ['sunband', 'Sunband', 'Gem, rings and studs.', ['gem', 'rings', 'studs']],
  ['hookclaw', 'Hookclaw', 'Spur, fin and studs.', ['spur', 'fin', 'studs']],
  ['phalanx', 'Phalanx', 'Buckler and spikes.', ['shield', 'spikes']],
  ['nightblade', 'Nightblade', 'Blade, spur and gem.', ['blade', 'spur', 'gem']],
  ['tempestband', 'Tempest Band', 'Fin, rings and buckler.', ['fin', 'rings', 'shield']],
  ['bonecrusher', 'Bonecrusher', 'Studs, spikes and spur.', ['studs', 'spikes', 'spur']],
  ['paragon', 'Paragon', 'Every enhancement.', ['blade', 'shield', 'rings', 'gem']],
];

const ELA = {
  hook: (t, sh, M) => add(sh, ext([[0, 0], [0.12, 0.02], [0.18, -0.06], [0.04, -0.05]], 0.1, M.secondary), 0, 0.02, 0.0, 0, Math.PI / 2, -0.2),
  blade: (t, sh, M) => add(sh, ext([[0, 0], [0.04, 0], [0.02, -0.28]], 0.02, M.blade, 0.003), 0, -0.04, -0.12),
  glow: (t, sh, M) => { add(sh, rbox(0.014, 0.24, 0.014, 0.005, M.glow), 0, -0.2, -0.092); add(t, rbox(0.014, 0.2, 0.014, 0.005, M.glow), 0, -0.22, 0.15, 0.08); },
  spikes: (t, sh, M) => { for (const y of [-0.12, -0.22, -0.32]) add(t, cone(0.016, 0.07, M.secondary, 6), 0.12, y, 0.02, 0, 0, -Math.PI / 2); },
  cap: (t, sh, M) => add(sh, sph(0.07, M.secondary, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0, 0.0, 0.0, Math.PI / 2, 0, 0, [1.1, 0.6, 1.1]),
  fins: (t, sh, M) => add(t, ext([[0, 0], [0.2, 0], [0.16, 0.06], [0.02, 0.05]], 0.016, M.secondary, 0.005), 0.12, -0.1, 0, 0, 0, -Math.PI / 2),
  studs: (t, sh, M) => bolts(t, M.metal, [[0.0, -0.2, 0.145], [0.0, -0.3, 0.125], [0.05, -0.12, 0.14]], 0.008),
  layer: (t, sh, M) => add(t, shell([[0.1, -0.2], [0.13, -0.1], [0.13, -0.04]], 0.016, -60 * D, 120 * D, M.secondary), 0, 0, 0, 0, 0, 0, [1, 1, 1.22]),
};
function eLegsFrom(o) { return (t, sh, M) => { LEGS[o.base](t, sh, M); for (const a of o.add) ELA[a](t, sh, M); }; }
const E_LEGS = [
  ['spurred', 'Spurred', 'Knee caps and spikes.', { base: 'strider', add: ['cap', 'spikes'] }],
  ['glowstride', 'Glowstride', 'Glowing energy seams.', { base: 'strider', add: ['glow'] }],
  ['hooked', 'Hooked', 'Hooked knee guards and studs.', { base: 'strider', add: ['hook', 'studs'] }],
  ['finned', 'Finned', 'Thigh fins.', { base: 'strider', add: ['fins'] }],
  ['layered', 'Layered', 'Double thigh plates.', { base: 'strider', add: ['layer', 'cap'] }],
  ['reaver', 'Reaver', 'Blades and hooks.', { base: 'strider', add: ['blade', 'hook'] }],
  ['thornleg', 'Thornleg', 'Spikes and glow.', { base: 'strider', add: ['spikes', 'glow'] }],
  ['ironstride', 'Ironstride', 'Studded layers.', { base: 'bladed', add: ['studs', 'layer'] }],
  ['skyrunner', 'Skyrunner', 'Fins and glow.', { base: 'strider', add: ['fins', 'glow'] }],
  ['executor', 'Executor', 'Bladed with knee caps.', { base: 'bladed', add: ['cap'] }],
  ['ravager', 'Ravager', 'Bladed with spikes.', { base: 'bladed', add: ['spikes', 'hook'] }],
  ['moonstride', 'Moonstride', 'Layered with glow.', { base: 'strider', add: ['layer', 'glow'] }],
  ['carapace', 'Carapace', 'Caps, layers and studs.', { base: 'strider', add: ['cap', 'layer', 'studs'] }],
  ['wraithleg', 'Shadestride', 'Fins and blades.', { base: 'strider', add: ['fins', 'blade'] }],
  ['warstride', 'Warstride', 'Bladed with fins.', { base: 'bladed', add: ['fins', 'studs'] }],
  ['venomleg', 'Venomstride', 'Spikes, hooks and glow.', { base: 'strider', add: ['spikes', 'hook', 'glow'] }],
  ['colossus', 'Colossus', 'Bladed with layers and caps.', { base: 'bladed', add: ['layer', 'cap'] }],
  ['nightstride', 'Nightstride', 'Glowing blades.', { base: 'bladed', add: ['glow', 'hook'] }],
  ['tyrant', 'Tyrant', 'Fins, spikes and caps.', { base: 'bladed', add: ['fins', 'spikes', 'cap'] }],
  ['sovereign', 'Sovereign', 'Every plate and blade.', { base: 'bladed', add: ['layer', 'cap', 'fins', 'studs', 'hook'] }],
];

function eRegister(table, recipes, make) {
  return recipes.map(([id, name, desc, o], i) => { table[id] = make(o); return { id, name, desc, price: PRICES[i] }; });
}
export const ELITE_EXTRA = {
  helmet: eRegister(HELMETS, E_HELMETS, eHelmetFrom),
  harness: eRegister(HARNESS, E_HARNESS, eHarnessFrom),
  shoulder: eRegister(SHOULDERS, E_SHOULDERS, eShoulderFrom),
  wrist: eRegister(WRISTS, E_WRISTS.map(([a, b, c, d]) => [a, b, c, { add: d }]), eWristFrom),
  legs: eRegister(LEGS, E_LEGS, eLegsFrom),
};


// ================================================================ concept-sheet pieces
Object.assign(HARNESS, {
  bloodplate(g, M) {
    baseHarness(g, M, 1.04);
    add(g, cyl(0.13, 0.17, 0.16, M.primary, 16, true), 0, 0.2, -0.04, -0.3);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0.08], [0.14, 0.06], [0.16, -0.06], [0.02, -0.1]], 0.04, M.primary, 0.01), s * 0.02, 0.02, 0.17, 0, s > 0 ? 0 : Math.PI, 0);
      add(g, rbox(0.06, 0.012, 0.01, 0.004, M.glow), s * 0.09, 0.0, 0.205, 0, 0, s * -0.3);
    }
    add(g, rbox(0.025, 0.2, 0.02, 0.008, M.dark), 0, 0.02, 0.2);
  },
  tidewall(g, M) {
    baseHarness(g, M, 1.03);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0.12], [0.16, 0.08], [0.2, -0.04], [0.06, -0.06]], 0.035, M.secondary, 0.01), s * 0.01, 0.06, 0.16, 0, s > 0 ? 0 : Math.PI, 0);
      add(g, rbox(0.07, 0.012, 0.01, 0.004, M.glow), s * 0.08, -0.02, 0.2, 0, 0, s * 0.25);
    }
    add(g, ext([[-0.06, 0], [0.06, 0], [0, -0.1]], 0.04, M.secondary, 0.01), 0, -0.1, 0.18);
    add(g, torus(0.1, 0.02, M.secondary, Math.PI * 2, 8, 24), 0, 0.17, 0.02, Math.PI / 2 - 0.3, 0, 0, [1.3, 1.1, 1]);
  },
});
Object.assign(SHOULDERS, {
  hoodspike(g, M) {
    add(g, cone(0.14, 0.3, M.primary, 18), 0.05, 0.08, 0, 0, 0, -0.35, [1, 1, 1.2]);
    add(g, torus(0.03, 0.006, M.secondary, Math.PI * 2, 6, 16), 0.12, 0.08, 0.06, 0, Math.PI / 2, 0);
    add(g, sph(0.14, M.primary, 18, 6, 0, Math.PI * 2, Math.PI / 2, Math.PI / 6), 0.05, 0.0, 0, 0, 0, -0.35, [1, 1, 1.2]);
  },
  sweptcrown(g, M) {
    add(g, sph(0.15, M.primary, 22, 10, 0, Math.PI * 2, 0, Math.PI / 2), 0.04, 0, 0, 0, 0, -0.35, [1.0, 0.85, 1.3]);
    for (const z of [0.06, -0.06]) add(g, ext([[0, 0], [0.2, 0.02], [0.26, 0.12], [0.06, 0.05]], 0.02, M.secondary, 0.006), 0.04, 0.08, z, 0, Math.PI / 2 + (z > 0 ? -0.3 : 0.3), -0.3);
    add(g, torus(0.152, 0.005, M.glow, Math.PI, 4, 20), 0.042, 0.004, 0, Math.PI / 2, -0.35, 0, [1, 1.3, 1]);
  },
});

// frill-crested helmets built around the new head replace the earlier designs
Object.assign(HELMETS, ELITE_HELMETS, HS_ELITE_HELMETS);
Object.assign(HARNESS, HS_ELITE_HARNESS);
Object.assign(SHOULDERS, HS_ELITE_SHOULDERS);

export function applyElite(rig, cfg, M, changed) {
  const all = !changed;
  const set = (key, anchors, table) => {
    if (!all && changed !== key) return;
    for (const a of anchors) { clear(a); (table[cfg[key]] || Object.values(table)[0])(a, M); bake(a, true); }
  };
  set('helmet', [rig.helmet], HELMETS);
  set('harness', [rig.chest], HARNESS);
  set('shoulder', [rig.shoulderL, rig.shoulderR], SHOULDERS);
  set('wrist', [rig.wristL, rig.wristR], WRISTS);
  if (all || changed === 'legs') {
    for (const s of ['L', 'R']) {
      clear(rig['thigh' + s]); clear(rig['shin' + s]);
      (LEGS[cfg.legs] || LEGS.strider)(rig['thigh' + s], rig['shin' + s], M);
      bake(rig['thigh' + s], true); bake(rig['shin' + s], true);
    }
  }
  return rig.chest.userData.emblem;
}
