// Procedural tall alien warrior ("Elite" in the menus). Original design:
// reptilian, digitigrade legs, crested armor with glowing energy seams.
import { rbox, box, cap, sph, cyl, cone, torus, ext, add, group, clear, limb, shell, bolts, bake } from './parts.js';

const D = Math.PI / 180;

const TORSO = [[0.13, -0.06], [0.125, 0.06], [0.14, 0.18], [0.17, 0.3], [0.18, 0.4], [0.17, 0.48], [0.13, 0.54], [0.07, 0.58]];

export function buildElite(M) {
  const root = group(null);
  const rig = {};
  const pelvis = rig.pelvis = group(root, 0, 1.16, 0);
  const PS = [1.3, 1, 0.92];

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

  // digitigrade legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.13, -0.04, 0);
    add(hip, limb([[0.06, -0.47], [0.075, -0.4], [0.1, -0.26], [0.115, -0.12], [0.11, -0.02], [0.085, 0.04]], M.suit), 0, 0, 0, 0, 0, 0, [1, 1, 1.15]);
    const knee = group(hip, 0, -0.46, 0);
    add(knee, sph(0.075, M.suit), 0, 0, 0);
    add(knee, limb([[0.042, -0.43], [0.05, -0.34], [0.07, -0.2], [0.072, -0.1], [0.062, 0.0]], M.suit), 0, 0, 0);
    const ankle = group(knee, 0, -0.42, 0);
    add(ankle, sph(0.058, M.skin, 14, 10), 0, 0, 0);
    add(ankle, limb([[0.046, -0.3], [0.05, -0.22], [0.06, -0.1], [0.055, 0.0]], M.skin), 0, 0, 0, 0, 0, 0, [1.1, 1, 1]);
    add(ankle, cone(0.02, 0.09, M.tooth, 6), 0, -0.02, -0.05, -2.3, 0, 0);
    const foot = group(ankle, 0, -0.3, 0);
    buildFoot(foot, M, s);
    rig['thigh' + side] = group(hip);
    rig['shin' + side] = group(knee);
    if (s < 0) { rig['thigh' + side].scale.x = -1; rig['shin' + side].scale.x = -1; }
    rig['hipJ' + side] = hip; rig['kneeJ' + side] = knee; rig['ankleJ' + side] = ankle; rig['foot' + side] = foot;
  }

  // torso, leaning forward
  const torso = rig.torso = group(pelvis, 0, 0.08, 0);
  add(torso, limb(TORSO, M.suit, 26), 0, 0, 0, 0, 0, 0, [1.45, 1, 0.95]);
  rig.chest = group(torso, 0, 0.36, 0); rig.chest.scale.setScalar(1.15);
  const neck = rig.neck = group(torso, 0, 0.55, 0.03);
  add(neck, limb([[0.095, -0.02], [0.08, 0.08], [0.07, 0.16], [0.068, 0.24]], M.skin, 16), 0, 0, 0, 0, 0, 0, [1, 1, 1.15]);
  for (let i = 0; i < 4; i++) add(neck, cone(0.014, 0.05, M.skin, 5), 0, 0.03 + i * 0.06, -0.07, -1.9, 0, 0);
  const head = rig.head = group(neck, 0, 0.25, 0.02); head.scale.setScalar(1.3);
  buildHead(head, M, rig);
  rig.helmet = group(head);

  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const sh = group(torso, s * 0.35, 0.49, 0);
    add(sh, sph(0.1, M.suit), 0, 0, 0);
    const pad = rig['shoulder' + side] = group(sh);
    pad.scale.set(s < 0 ? -1.2 : 1.2, 1.2, 1.2);
    add(sh, limb([[0.06, -0.37], [0.072, -0.3], [0.092, -0.18], [0.1, -0.08], [0.095, 0.0]], M.suit), 0, 0, 0);
    const elbow = group(sh, 0, -0.37, 0);
    add(elbow, sph(0.068, M.suit), 0, 0, 0);
    add(elbow, limb([[0.05, -0.33], [0.056, -0.28], [0.076, -0.15], [0.078, -0.06], [0.066, 0.0]], M.suit), 0, 0, 0);
    const wr = rig['wrist' + side] = group(elbow, 0, -0.16, 0);
    wr.scale.set(s < 0 ? -1.12 : 1.12, 1.05, 1.12);
    const hand = group(elbow, 0, -0.35, 0.0);
    buildClaw(hand, M, s);
    rig['arm' + side] = sh; rig['elbow' + side] = elbow; rig['hand' + side] = hand;
  }
  poseElite(rig);
  const groups = [];
  root.traverse((o) => { if (o.isGroup) groups.push(o); });
  groups.forEach((g) => bake(g, false));
  return { root, rig };
}

/**
 * Predatory battle crouch: deep digitigrade stance, torso pitched forward,
 * arms flung wide with claws spread, head thrust out mid-roar.
 */
function poseElite(r) {
  const set = (o, x, y, z) => o.rotation.set(x, y, z);
  r.pelvis.rotation.set(0.05, -0.12, 0.03);
  r.pelvis.position.y = 1.08;
  // lead (right) leg forward, rear (left) leg pushing off; feet kept level
  set(r.hipJR, -0.95, 0.15, -0.2);
  set(r.kneeJR, 1.65, 0, 0);
  set(r.ankleJR, -1.3, 0, 0.12);
  set(r.footR, 0.55, -0.2, 0.08);
  set(r.hipJL, -0.2, -0.1, 0.24);
  set(r.kneeJL, 1.25, 0, 0);
  set(r.ankleJL, -1.15, 0, -0.1);
  set(r.footL, 0.05, 0.3, -0.12);
  set(r.torso, 0.42, 0.12, -0.03);
  set(r.neck, 0.15, -0.05, 0.0);
  set(r.head, -0.5, 0.05, 0.08);
  // arms flung wide, claws open
  set(r.armL, -0.35, 0.25, 1.0);
  set(r.elbowL, -1.0, 0.1, 0.3);
  set(r.handL, 0.4, 0, 0.3);
  set(r.armR, -0.6, -0.2, -0.85);
  set(r.elbowR, -0.9, -0.1, -0.35);
  set(r.handR, 0.35, 0, -0.3);
  // keep pauldrons riding level on the raised arms
  r.shoulderL.rotation.z = -0.65; r.shoulderR.rotation.z = 0.55;
}

function buildFoot(f, M, s) {
  // broad clawed foot: padded sole, three long splayed toes, rear dewclaw
  add(f, sph(0.075, M.skin, 18, 12), 0, -0.01, 0.03, 0, 0, 0, [1.35, 0.55, 1.35]);
  add(f, rbox(0.1, 0.03, 0.08, 0.012, M.secondary), 0, 0.028, 0.03, 0.15);
  for (let i = -1; i <= 1; i++) {
    const t = group(f, i * 0.045, -0.012, 0.07, 0, -i * 0.32, 0);
    const len = i === 0 ? 1.15 : 0.95;
    add(t, cap(0.028, 0.085 * len, M.skin), 0, 0, 0.055 * len, Math.PI / 2, 0, 0);
    add(t, rbox(0.04, 0.014, 0.05 * len, 0.006, M.secondary), 0, 0.026, 0.045 * len);
    const t2 = group(t, 0, 0, 0.12 * len, 0.15, 0, 0);
    add(t2, cap(0.024, 0.06 * len, M.skin), 0, 0, 0.035 * len, Math.PI / 2, 0, 0);
    add(t2, cone(0.02, 0.085, M.tooth, 8), 0, -0.012, 0.095 * len, Math.PI / 2 + 0.55, 0, 0);
  }
  add(f, cap(0.02, 0.05, M.skin), s * 0.07, 0.0, -0.04, -Math.PI / 2 + 0.3, 0, -s * 0.5);
  add(f, cone(0.016, 0.07, M.tooth, 6), s * 0.085, -0.02, -0.08, -Math.PI / 2 - 0.4, 0, 0);
}

function buildClaw(h, M, s) {
  add(h, sph(0.055, M.skin, 14, 10), 0, -0.03, 0, 0, 0, 0, [0.75, 1.2, 1.0]);
  add(h, rbox(0.03, 0.06, 0.07, 0.01, M.secondary), s * 0.035, -0.025, 0);
  for (let f = 0; f < 3; f++) {
    const z = (f - 1) * 0.032;
    const g1 = group(h, 0, -0.085, z, (f - 1) * 0.25, 0, -s * 0.3);
    add(g1, cap(0.015, 0.05, M.skin), 0, -0.035, 0);
    const g2 = group(g1, 0, -0.07, 0, 0, 0, -s * 0.45);
    add(g2, cap(0.013, 0.035, M.skin), 0, -0.025, 0);
    add(g2, cone(0.012, 0.055, M.tooth, 6), 0, -0.07, 0, Math.PI, 0, s * 0.3);
  }
  const th = group(h, -s * 0.02, -0.04, 0.05, 0.9, 0, -s * 0.4);
  add(th, cap(0.016, 0.045, M.skin), 0, -0.03, 0);
  add(th, cone(0.012, 0.045, M.tooth, 6), 0, -0.075, 0, Math.PI, 0, 0);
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
