// Procedural tall alien warrior ("Elite" in the menus). Original design:
// reptilian, digitigrade legs, crested armor with glowing energy seams.
import { rbox, cap, sph, cyl, cone, torus, ext, add, group, clear, limb, shell, bolts, bake } from './parts.js';

const D = Math.PI / 180;

export function buildElite(M) {
  const root = group(null);
  const rig = {};
  const pelvis = rig.pelvis = group(root, 0, 1.16, 0);

  add(pelvis, limb([[0.11, -0.1], [0.145, -0.04], [0.15, 0.02], [0.14, 0.08]], M.suit, 22), 0, 0, 0, 0, 0, 0, [1.3, 1, 0.92]);
  add(pelvis, shell([[0.152, 0.02], [0.156, 0.075]], 0.02, 0, Math.PI * 2, M.secondary, 30), 0, 0, 0, 0, 0, 0, [1.3, 1, 0.92]);
  add(pelvis, sph(0.03, M.glow, 12, 8), 0, 0.048, 0.145);
  add(pelvis, ext([[-0.08, 0.03], [0.08, 0.03], [0.03, -0.22], [-0.03, -0.22]], 0.03, M.primary), 0, -0.04, 0.13, -0.1);
  add(pelvis, ext([[-0.12, 0.03], [0.12, 0.03], [0.05, -0.24], [-0.05, -0.24]], 0.03, M.primary), 0, -0.03, -0.13, 0.12);

  // digitigrade legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.13, -0.04, 0, -0.55, 0, s * 0.04);
    add(hip, limb([[0.06, -0.47], [0.075, -0.4], [0.1, -0.26], [0.115, -0.12], [0.11, -0.02], [0.085, 0.04]], M.suit), 0, 0, 0, 0, 0, 0, [1, 1, 1.15]);
    const knee = group(hip, 0, -0.46, 0, 1.35);
    add(knee, sph(0.075, M.suit), 0, 0, 0);
    add(knee, limb([[0.042, -0.43], [0.05, -0.34], [0.07, -0.2], [0.072, -0.1], [0.062, 0.0]], M.suit), 0, 0, 0);
    const ankle = group(knee, 0, -0.42, 0, -1.15);
    add(ankle, sph(0.055, M.skin), 0, 0, 0);
    add(ankle, limb([[0.04, -0.3], [0.045, -0.22], [0.055, -0.1], [0.05, 0.0]], M.skin), 0, 0, 0);
    const foot = group(ankle, 0, -0.29, 0, 0.35);
    add(foot, rbox(0.12, 0.06, 0.12, 0.025, M.skin), 0, 0, 0.03);
    for (const t of [-1, 1]) {
      add(foot, rbox(0.045, 0.045, 0.14, 0.018, M.skin), t * 0.032, -0.005, 0.12, 0, t * 0.12, 0);
      add(foot, cone(0.018, 0.05, M.tooth, 6), t * 0.04, -0.01, 0.21, Math.PI / 2, 0, 0);
    }
    add(foot, cone(0.016, 0.06, M.tooth, 6), 0, 0.0, -0.06, -Math.PI / 2 - 0.3, 0, 0);
    rig['thigh' + side] = group(hip);
    rig['shin' + side] = group(knee);
    if (s < 0) { rig['thigh' + side].scale.x = -1; rig['shin' + side].scale.x = -1; }
    rig['foot' + side] = foot;
  }

  // torso, leaning forward
  const torso = rig.torso = group(pelvis, 0, 0.08, 0, 0.2);
  add(torso, limb([[0.13, -0.06], [0.125, 0.06], [0.14, 0.18], [0.17, 0.3], [0.18, 0.4], [0.17, 0.48], [0.13, 0.54], [0.07, 0.58]], M.suit, 26), 0, 0, 0, 0, 0, 0, [1.45, 1, 0.95]);
  rig.chest = group(torso, 0, 0.36, 0); rig.chest.scale.setScalar(1.15);
  const neck = group(torso, 0, 0.55, 0.03, 0.45);
  add(neck, limb([[0.09, -0.02], [0.078, 0.08], [0.07, 0.16], [0.07, 0.22]], M.skin, 16), 0, 0, 0);
  const head = rig.head = group(neck, 0, 0.23, 0.02, -0.65); head.scale.setScalar(1.3);
  buildHead(head, M);
  rig.helmet = group(head);

  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const sh = group(torso, s * 0.35, 0.49, 0, -0.15, 0, s * 0.2);
    add(sh, sph(0.1, M.suit), 0, 0, 0);
    const pad = rig['shoulder' + side] = group(sh, 0, 0, 0, 0, 0, s * -0.1);
    pad.scale.set(s < 0 ? -1.2 : 1.2, 1.2, 1.2);
    add(sh, limb([[0.06, -0.37], [0.072, -0.3], [0.092, -0.18], [0.1, -0.08], [0.095, 0.0]], M.suit), 0, 0, 0);
    const elbow = group(sh, 0, -0.37, 0, -0.45, 0, s * -0.12);
    add(elbow, sph(0.068, M.suit), 0, 0, 0);
    add(elbow, limb([[0.05, -0.33], [0.056, -0.28], [0.076, -0.15], [0.078, -0.06], [0.066, 0.0]], M.suit), 0, 0, 0);
    const wr = rig['wrist' + side] = group(elbow, 0, -0.16, 0);
    wr.scale.set(s < 0 ? -1.12 : 1.12, 1.05, 1.12);
    const hand = group(elbow, 0, -0.35, 0.0, 0.2);
    add(hand, rbox(0.085, 0.09, 0.1, 0.03, M.skin), 0, 0, 0);
    for (let f = 0; f < 3; f++) {
      const fx = (f - 1) * 0.026;
      add(hand, cap(0.014, 0.07, M.skin), fx, -0.08, 0.03, 0.5);
      add(hand, cone(0.012, 0.03, M.tooth, 5), fx, -0.13, 0.065, Math.PI - 0.6);
    }
    add(hand, cap(0.015, 0.05, M.skin), s * -0.05, -0.04, 0.05, 0.7, 0, s * 0.5);
  }
  const groups = [];
  root.traverse((o) => { if (o.isGroup) groups.push(o); });
  groups.forEach((g) => bake(g, false));
  return { root, rig };
}

function buildHead(h, M) {
  // elongated reptilian skull, forward-facing snout and hinged lower jaw
  add(h, sph(0.12, M.skin, 20, 14), 0, 0.02, -0.03, 0, 0, 0, [0.85, 0.85, 1.25]);
  add(h, rbox(0.15, 0.08, 0.18, 0.035, M.skin), 0, -0.02, 0.12);
  add(h, rbox(0.11, 0.05, 0.08, 0.02, M.skin), 0, -0.015, 0.22, 0.15);
  // lower jaw (slightly parted)
  const jaw = group(h, 0, -0.06, 0.02, 0.12);
  add(jaw, rbox(0.13, 0.04, 0.2, 0.018, M.skin), 0, -0.005, 0.1);
  add(jaw, rbox(0.1, 0.015, 0.17, 0.006, M.mouth), 0, 0.016, 0.1);
  for (let i = 0; i < 4; i++) {
    for (const s of [1, -1]) {
      add(jaw, cone(0.007, 0.025, M.tooth, 4), s * 0.045, 0.03, 0.05 + i * 0.04);
      add(h, cone(0.007, 0.022, M.tooth, 4), s * 0.05, -0.065, 0.09 + i * 0.04, Math.PI);
    }
  }
  add(h, rbox(0.11, 0.012, 0.16, 0.005, M.mouth), 0, -0.058, 0.13);
  for (const s of [1, -1]) {
    add(h, sph(0.022, M.eye, 10, 8), s * 0.068, 0.025, 0.12);
    add(h, rbox(0.04, 0.02, 0.06, 0.008, M.skin), s * 0.07, 0.05, 0.12, 0.25, 0, s * 0.3);
    // gill-like neck frills
    add(h, ext([[0, 0], [0.06, 0.03], [0.07, -0.05]], 0.012, M.skin, 0.004), s * 0.09, -0.04, -0.06, 0, s * -1.3, 0);
  }
}

// ---------------------------------------------------------------- helmets
function helmShell(g, M, sx = 1, sy = 1, sz = 1) {
  add(g, sph(0.14, M.primary, 22, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), 0, 0.03, -0.05, 0, 0, 0, [0.88 * sx, 0.8 * sy, 1.35 * sz]);
  add(g, ext([[-0.09, 0.0], [0.09, 0.0], [0.07, 0.035], [0, 0.05], [-0.07, 0.035]], 0.14, M.secondary), 0, 0.05, 0.11, 0.05);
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
  add(g, sph(0.25, M.primary, 22, 14, 0, Math.PI * 2, 0, Math.PI * 0.62), 0, -0.02, 0.0, 0, 0, 0, [1.05 * s, 0.85 * s, 0.78 * s]);
  add(g, sph(0.22, M.secondary, 20, 10, Math.PI * 0.25, Math.PI * 0.5, Math.PI * 0.35, Math.PI * 0.3), 0, -0.02, 0.03, 0, 0, 0, [1.08 * s, 0.95, 0.84 * s]);
  add(g, rbox(0.3, 0.1, 0.12, 0.04, M.primary), 0, -0.2, 0.08);
  add(g, rbox(0.38, 0.24, 0.1, 0.05, M.primary), 0, 0.02, -0.18);
  g.userData.emblem = [-0.11, 0.04, 0.2 * s];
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
    add(g, sph(0.15, M.primary, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0.04, 0, 0, 0, 0, -0.35, [1.0, 0.75, 1.3]);
    add(g, torus(0.14, 0.01, M.secondary, Math.PI, 5, 16), 0.04, 0.0, 0, Math.PI / 2, -0.35, 0, [1, 1.3, 1]);
  },
  flared(g, M) {
    add(g, sph(0.17, M.primary, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0.07, 0, 0, 0, 0, -0.6, [1.1, 0.6, 1.3]);
    add(g, ext([[0, 0], [0.18, 0.06], [0.2, -0.0], [0.04, -0.04]], 0.2, M.secondary), 0.08, 0.02, 0, 0, 0, 0.1);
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

const WRISTS = {
  banded(g, M) {
    add(g, cyl(0.075, 0.068, 0.2, M.primary, 14), 0, -0.02, 0);
    for (const y of [0.05, -0.09]) add(g, cyl(0.08, 0.08, 0.025, M.secondary, 14), 0, y, 0);
  },
  spurred(g, M) {
    WRISTS.banded(g, M);
    add(g, cone(0.025, 0.16, M.secondary, 6), 0.0, 0.08, -0.08, -0.5);
  },
  gilded(g, M) {
    add(g, cyl(0.078, 0.07, 0.21, M.primary, 14), 0, -0.02, 0);
    for (const y of [0.06, -0.02, -0.1]) add(g, torus(0.079, 0.006, M.glow, Math.PI * 2, 4, 20), 0, y, 0, Math.PI / 2);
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
