// Procedural armored super-soldier ("Spartan" in the menus). Original design.
import { rbox, box, cap, sph, cyl, cone, torus, ext, plane, add, group, clear } from './parts.js';

// ---------------------------------------------------------------- body rig
export function buildSpartan(M) {
  const root = group(null);
  const rig = {};
  const pelvis = rig.pelvis = group(root, 0, 1.0, 0);

  // hips / belt
  add(pelvis, rbox(0.36, 0.11, 0.25, 0.03, M.secondary), 0, 0.01, 0);
  add(pelvis, rbox(0.38, 0.035, 0.27, 0.012, M.dark), 0, 0.06, 0);
  add(pelvis, ext([[-0.07, 0.03], [0.07, 0.03], [0.045, -0.11], [-0.045, -0.11]], 0.04, M.primary), 0, -0.05, 0.12, -0.12);
  add(pelvis, ext([[-0.12, 0.03], [0.12, 0.03], [0.09, -0.1], [-0.09, -0.1]], 0.04, M.primary), 0, -0.04, -0.12, 0.15);
  for (const s of [1, -1]) {
    add(pelvis, ext([[-0.06, 0.03], [0.06, 0.03], [0.05, -0.13], [-0.05, -0.12]], 0.03, M.secondary), s * 0.19, -0.05, 0.0, 0, s * Math.PI / 2, s * 0.12);
  }

  // legs
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const hip = group(pelvis, s * 0.105, -0.05, 0, -0.03, 0, s * 0.03);
    add(hip, cap(0.085, 0.3, M.suit), 0, -0.21, 0);
    add(hip, rbox(0.15, 0.27, 0.075, 0.025, M.primary), 0, -0.2, 0.065, -0.04);
    add(hip, rbox(0.06, 0.24, 0.13, 0.02, M.primary), s * 0.075, -0.2, 0, 0, 0, s * -0.04);
    add(hip, rbox(0.12, 0.2, 0.05, 0.02, M.secondary), 0, -0.21, -0.07);
    const knee = group(hip, 0, -0.45, 0, 0.06);
    add(knee, sph(0.07, M.suit), 0, 0, 0);
    add(knee, cap(0.07, 0.3, M.suit), 0, -0.21, 0);
    add(knee, rbox(0.13, 0.27, 0.08, 0.03, M.primary), 0, -0.2, 0.05, 0.05);
    add(knee, rbox(0.12, 0.22, 0.06, 0.02, M.secondary), 0, -0.2, -0.055);
    const ankle = group(knee, 0, -0.42, 0, -0.03);
    add(ankle, rbox(0.13, 0.1, 0.26, 0.03, M.dark), 0, -0.03, 0.04);
    add(ankle, rbox(0.12, 0.06, 0.12, 0.025, M.primary), 0, 0.0, 0.11, 0.25);
    add(ankle, rbox(0.14, 0.03, 0.28, 0.01, M.dark), 0, -0.075, 0.04);
    add(ankle, rbox(0.12, 0.09, 0.08, 0.02, M.primary), 0, 0.03, -0.05);
    rig['knee' + side] = group(knee);
    rig['hip' + side] = hip;
    if (s < 0) rig.utility = group(hip, 0, 0, 0);
  }

  // torso
  const torso = rig.torso = group(pelvis, 0, 0.08, 0);
  add(torso, cap(0.135, 0.14, M.suit), 0, 0.1, 0, 0, 0, 0, [1.15, 1, 0.9]);
  add(torso, rbox(0.4, 0.3, 0.25, 0.08, M.suit), 0, 0.3, 0);
  rig.chest = group(torso, 0, 0.32, 0);
  add(torso, cyl(0.06, 0.07, 0.12, M.suit), 0, 0.5, -0.005);
  const head = rig.head = group(torso, 0, 0.62, 0.015);
  add(head, sph(0.1, M.suit), 0, -0.02, 0);
  rig.helmet = group(head);

  // arms
  for (const s of [1, -1]) {
    const side = s > 0 ? 'L' : 'R';
    const sh = group(torso, s * 0.27, 0.43, -0.005, 0, 0, s * 0.16);
    add(sh, sph(0.085, M.suit), 0, 0, 0);
    rig['shoulder' + side] = group(sh, 0, 0, 0, 0, 0, s * -0.05);
    if (s < 0) rig['shoulder' + side].scale.x = -1;
    add(sh, cap(0.067, 0.2, M.suit), 0, -0.16, 0);
    add(sh, rbox(0.1, 0.16, 0.11, 0.03, M.primary), s * 0.012, -0.17, 0);
    const elbow = group(sh, 0, -0.31, 0, -0.32, 0, s * -0.06);
    add(elbow, sph(0.062, M.suit), 0, 0, 0);
    add(elbow, cap(0.06, 0.19, M.suit), 0, -0.14, 0);
    rig['wrist' + side] = group(elbow, 0, -0.15, 0);
    if (s < 0) rig['wrist' + side].scale.x = -1;
    const hand = group(elbow, 0, -0.31, 0.0, 0.1);
    add(hand, rbox(0.075, 0.095, 0.1, 0.025, M.dark), 0, -0.02, 0.0);
    add(hand, rbox(0.07, 0.06, 0.09, 0.02, M.suit), s * -0.005, -0.08, 0.01, 0.35);
    add(hand, rbox(0.03, 0.06, 0.03, 0.012, M.dark), s * -0.04, -0.03, 0.04, 0, 0, s * 0.4);
    rig['elbow' + side] = elbow;
    rig['arm' + side] = sh;
  }
  return { root, rig };
}

// ---------------------------------------------------------------- helmets
function visorBand(M, r, phiL, thS, thL, sc) {
  return sph(r, M.visor, 24, 10, Math.PI / 2 - phiL / 2, phiL, thS, thL);
}

const HELMETS = {
  vanguard(g, M) {
    add(g, sph(0.145, M.primary, 22, 16), 0, 0.02, -0.005, 0, 0, 0, [1, 1.02, 1.12]);
    add(g, visorBand(M, 0.15, 1.9, 1.3, 0.5), 0, 0.03, 0.012, 0, 0, 0, [1.0, 1.05, 1.12]);
    add(g, rbox(0.21, 0.09, 0.12, 0.035, M.primary), 0, -0.07, 0.07, 0.15);
    add(g, rbox(0.1, 0.035, 0.05, 0.012, M.dark), 0, -0.075, 0.13, 0.15);
    for (const s of [1, -1]) {
      add(g, cyl(0.045, 0.05, 0.03, M.secondary, 14), s * 0.142, -0.01, -0.01, 0, 0, Math.PI / 2);
      add(g, rbox(0.03, 0.12, 0.12, 0.012, M.primary), s * 0.13, -0.06, 0.05, 0.2, 0, s * 0.1);
    }
    add(g, rbox(0.06, 0.03, 0.22, 0.012, M.secondary), 0, 0.165, -0.02, 0.15);
    add(g, rbox(0.2, 0.08, 0.06, 0.02, M.primary), 0, -0.04, -0.14, -0.3);
  },
  rook(g, M) {
    add(g, rbox(0.27, 0.27, 0.3, 0.06, M.primary), 0, 0.02, 0);
    add(g, rbox(0.24, 0.08, 0.04, 0.012, M.dark), 0, 0.03, 0.145);
    add(g, rbox(0.22, 0.032, 0.03, 0.01, M.visor), 0, 0.03, 0.16);
    add(g, ext([[-0.12, 0.0], [0.12, 0.0], [0.08, -0.1], [-0.08, -0.1]], 0.05, M.primary), 0, -0.02, 0.135, 0.15);
    add(g, rbox(0.12, 0.03, 0.03, 0.01, M.secondary), 0, -0.1, 0.16, 0.15);
    add(g, rbox(0.29, 0.04, 0.2, 0.015, M.secondary), 0, 0.12, 0.02);
    add(g, rbox(0.035, 0.2, 0.08, 0.012, M.secondary), 0.145, 0.0, -0.04);
    add(g, cyl(0.006, 0.006, 0.22, M.metal, 6), 0.16, 0.16, -0.08, -0.25);
    add(g, cyl(0.02, 0.02, 0.05, M.dark, 10), 0.165, 0.04, -0.06, 0, 0, Math.PI / 2);
  },
  nomad(g, M) {
    add(g, sph(0.15, M.primary, 22, 16), 0, 0.02, -0.01, 0, 0, 0, [1, 0.98, 1.1]);
    add(g, rbox(0.22, 0.12, 0.08, 0.03, M.dark), 0, -0.0, 0.12);
    for (const s of [1, -1]) {
      add(g, cyl(0.04, 0.045, 0.04, M.secondary, 18), s * 0.055, 0.01, 0.16, Math.PI / 2);
      add(g, cyl(0.032, 0.032, 0.012, M.visor, 18), s * 0.055, 0.01, 0.182, Math.PI / 2);
    }
    add(g, rbox(0.17, 0.08, 0.1, 0.03, M.primary), 0, -0.085, 0.09, 0.2);
    add(g, ext([[0, 0], [0.2, 0.0], [0.18, 0.04], [0.02, 0.06]], 0.03, M.secondary), 0, 0.15, 0.08, 0, Math.PI / 2);
    add(g, rbox(0.04, 0.05, 0.12, 0.012, M.metal), -0.155, 0.04, 0.05);
    add(g, cyl(0.012, 0.012, 0.06, M.visor, 8), -0.155, 0.04, 0.12, Math.PI / 2);
  },
  kestrel(g, M) {
    add(g, sph(0.14, M.primary, 22, 16), 0, 0.03, -0.03, 0, 0, 0, [0.98, 0.95, 1.25]);
    add(g, ext([[-0.1, 0.05], [0.1, 0.05], [0.04, -0.09], [0, -0.12], [-0.04, -0.09]], 0.1, M.primary), 0, -0.04, 0.1, -0.1);
    add(g, visorBand(M, 0.145, 1.3, 1.33, 0.38), 0, 0.03, 0.0, 0, 0, 0, [0.97, 1.0, 1.25]);
    for (const s of [1, -1]) {
      add(g, ext([[0, 0], [0.16, 0.06], [0.2, 0.04], [0.06, -0.03]], 0.018, M.secondary), s * 0.12, 0.08, -0.12, 0, s > 0 ? Math.PI / 2 + 0.2 : Math.PI / 2 - 0.2, 0);
    }
    add(g, rbox(0.03, 0.03, 0.26, 0.01, M.secondary), 0, 0.17, -0.03, 0.12);
  },
  bulwark(g, M) {
    add(g, rbox(0.3, 0.3, 0.31, 0.07, M.primary), 0, 0.02, -0.005);
    add(g, rbox(0.26, 0.14, 0.05, 0.02, M.secondary), 0, 0.03, 0.15);
    add(g, rbox(0.16, 0.04, 0.03, 0.01, M.visor), 0, 0.045, 0.177);
    add(g, rbox(0.22, 0.1, 0.08, 0.025, M.primary), 0, -0.1, 0.12);
    for (const s of [1, -1]) add(g, cyl(0.03, 0.035, 0.07, M.metal, 12), s * 0.06, -0.11, 0.165, Math.PI / 2);
    add(g, rbox(0.32, 0.05, 0.26, 0.02, M.secondary), 0, 0.17, -0.01);
    for (const s of [1, -1]) add(g, rbox(0.04, 0.2, 0.22, 0.012, M.secondary), s * 0.16, -0.01, -0.01);
  },
  harrier(g, M) {
    add(g, sph(0.148, M.primary, 22, 16), 0, 0.02, -0.01, 0, 0, 0, [1, 1, 1.12]);
    add(g, visorBand(M, 0.152, 2.0, 1.36, 0.42), 0, 0.025, 0.008, 0, 0, 0, [1.0, 1.02, 1.12]);
    add(g, ext([[-0.13, 0.0], [0.13, 0.0], [0.1, 0.04], [0, 0.02], [-0.1, 0.04]], 0.06, M.secondary), 0, 0.09, 0.135, 0.3);
    add(g, ext([[0, 0], [0.26, 0], [0.32, 0.1], [0.1, 0.06]], 0.02, M.secondary), 0, 0.12, 0.12, 0, Math.PI / 2);
    for (const s of [1, -1]) add(g, ext([[0, 0.06], [0.1, 0.04], [0.08, -0.08], [0, -0.06]], 0.025, M.primary), s * 0.1, -0.06, 0.1, 0, s * 0.6, 0);
    add(g, ext([[-0.08, 0.02], [0.08, 0.02], [0.03, -0.07], [-0.03, -0.07]], 0.07, M.primary), 0, -0.08, 0.12, 0.15);
  },
};

// ---------------------------------------------------------------- chest
function baseChest(g, M, scale = 1) {
  add(g, rbox(0.44 * scale, 0.32 * scale, 0.29 * scale, 0.06, M.primary), 0, 0.0, 0.0);
  for (const s of [1, -1]) add(g, rbox(0.19, 0.17, 0.05, 0.03, M.primary), s * 0.1, 0.04, 0.14 * scale, 0, s * -0.15, 0);
  add(g, torus(0.12, 0.03, M.secondary, Math.PI * 2, 8, 20), 0, 0.17 * scale, 0, Math.PI / 2);
  add(g, rbox(0.24, 0.13, 0.08, 0.03, M.secondary), 0, -0.2, 0.08);
  add(g, rbox(0.2, 0.05, 0.03, 0.01, M.primary), 0, -0.165, 0.12);
  add(g, rbox(0.34, 0.25, 0.1, 0.03, M.primary), 0, 0.0, -0.17 * scale);
  add(g, rbox(0.06, 0.2, 0.04, 0.012, M.dark), 0, -0.02, -0.225 * scale);
  g.userData.emblem = [-0.1, 0.06, 0.168 * scale];
}

const CHESTS = {
  standard(g, M) { baseChest(g, M); },
  assault(g, M) {
    baseChest(g, M);
    for (const x of [-0.11, 0, 0.11]) {
      add(g, rbox(0.09, 0.08, 0.05, 0.015, M.secondary), x, -0.105, 0.175);
      add(g, rbox(0.092, 0.02, 0.055, 0.006, M.dark), x, -0.07, 0.175);
    }
  },
  vest(g, M) {
    baseChest(g, M);
    for (let i = 0; i < 4; i++) add(g, rbox(0.4 - i * 0.03, 0.05, 0.05, 0.015, M.secondary), 0, 0.08 - i * 0.055, 0.17 - i * 0.004, -0.15);
    g.userData.emblem = [-0.12, 0.14, 0.175];
  },
  breacher(g, M) {
    baseChest(g, M);
    const band = add(g, group(null), 0, 0, 0.17, 0, 0, 0.75);
    add(band, rbox(0.06, 0.48, 0.04, 0.012, M.dark), 0, 0, 0);
    for (let i = -2; i <= 2; i++) add(band, cyl(0.016, 0.016, 0.05, M.metal, 8), 0, i * 0.08, 0.025);
    add(g, cyl(0.035, 0.035, 0.12, M.secondary, 12), 0.2, 0.05, -0.2);
    add(g, cyl(0.035, 0.035, 0.12, M.secondary, 12), 0.12, 0.05, -0.22);
  },
  comms(g, M) {
    baseChest(g, M);
    add(g, rbox(0.3, 0.32, 0.14, 0.03, M.secondary), 0, 0.02, -0.25);
    add(g, rbox(0.26, 0.04, 0.02, 0.008, M.dark), 0, 0.1, -0.325);
    add(g, cyl(0.025, 0.03, 0.06, M.metal, 10), 0.11, 0.21, -0.25);
    add(g, cyl(0.005, 0.005, 0.7, M.metal, 5), 0.11, 0.55, -0.27, -0.12);
    add(g, sph(0.012, M.accentBlue, 8, 6), 0.11, 0.9, -0.31);
  },
  heavy(g, M) {
    baseChest(g, M, 1.1);
    add(g, cyl(0.14, 0.17, 0.12, M.secondary, 18, false), 0, 0.2, -0.01);
    add(g, rbox(0.46, 0.12, 0.06, 0.025, M.secondary), 0, 0.1, 0.17, -0.25);
    add(g, rbox(0.4, 0.12, 0.06, 0.025, M.primary), 0, -0.03, 0.175, -0.1);
    g.userData.emblem = [-0.12, -0.03, 0.21];
  },
};

// ---------------------------------------------------------------- shoulders (built for the left side; right is mirrored)
function padShell(g, M, mat, sx = 1, sy = 0.8, sz = 1.15) {
  add(g, sph(0.135, mat || M.primary, 18, 8, 0, Math.PI * 2, 0, Math.PI / 2), 0.03, 0.0, 0, 0, 0, -0.25, [sx, sy, sz]);
}
const SHOULDERS = {
  standard(g, M) {
    padShell(g, M);
    add(g, torus(0.128, 0.012, M.secondary, Math.PI * 2, 6, 24), 0.03, 0.0, 0, Math.PI / 2, -0.25, 0, [1, 1.15, 1]);
  },
  layered(g, M) {
    padShell(g, M, M.primary, 1.05, 0.85, 1.2);
    add(g, sph(0.125, M.secondary, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0.07, -0.07, 0, 0, 0, -0.45, [1, 0.7, 1.1]);
    add(g, sph(0.11, M.primary, 16, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0.1, -0.13, 0, 0, 0, -0.6, [1, 0.6, 1.05]);
  },
  blade(g, M) {
    padShell(g, M);
    add(g, ext([[-0.12, 0], [0.12, 0], [0.06, 0.09], [-0.1, 0.05]], 0.022, M.secondary), 0.05, 0.08, 0, 0, Math.PI / 2, -0.25);
  },
  bruiser(g, M) {
    add(g, rbox(0.2, 0.16, 0.26, 0.04, M.primary), 0.05, 0.0, 0, 0, 0, -0.2);
    add(g, rbox(0.12, 0.05, 0.27, 0.02, M.secondary), 0.08, 0.09, 0, 0, 0, -0.25);
    add(g, rbox(0.06, 0.12, 0.2, 0.015, M.secondary), 0.15, -0.05, 0, 0, 0, -0.2);
  },
  guardian(g, M) {
    padShell(g, M, M.primary, 1.1, 0.9, 1.2);
    add(g, torus(0.09, 0.022, M.secondary, Math.PI * 2, 8, 20), 0.0, 0.03, 0, 0, 0, Math.PI / 2 - 0.25);
    add(g, rbox(0.04, 0.2, 0.06, 0.01, M.dark), 0.11, -0.08, 0.0, 0, 0, -0.25);
    for (const z of [-0.06, 0.06]) add(g, cyl(0.012, 0.012, 0.02, M.metal, 8), 0.12, 0.05, z, 0, 0, -0.25 + Math.PI / 2);
  },
};

// ---------------------------------------------------------------- wrists (left; mirrored for right)
const WRISTS = {
  standard(g, M) { add(g, rbox(0.12, 0.17, 0.13, 0.03, M.primary), 0.005, -0.02, 0.0); },
  tactical(g, M) {
    add(g, rbox(0.12, 0.17, 0.13, 0.03, M.primary), 0.005, -0.02, 0.0);
    add(g, rbox(0.02, 0.1, 0.08, 0.008, M.dark), 0.068, -0.02, 0.0);
    add(g, plane(0.07, 0.085, M.padGlow), 0.079, -0.02, 0.0, 0, Math.PI / 2, 0);
  },
  cuffed(g, M) {
    add(g, cyl(0.08, 0.065, 0.17, M.primary, 14), 0, -0.02, 0);
    add(g, cyl(0.088, 0.088, 0.035, M.secondary, 14), 0, -0.1, 0);
  },
  blade(g, M) {
    add(g, rbox(0.12, 0.17, 0.13, 0.03, M.primary), 0.005, -0.02, 0.0);
    add(g, rbox(0.04, 0.12, 0.05, 0.01, M.metal), 0.0, -0.03, -0.07);
    add(g, ext([[0, 0], [0.012, 0], [0.006, -0.32]], 0.012, M.blade, 0.002), 0.0, -0.06, -0.09);
  },
};

const UTILITY = {
  pouch(g, M) { add(g, rbox(0.08, 0.1, 0.1, 0.02, M.secondary), -0.11, -0.12, 0.02); },
  holster(g, M) {
    add(g, rbox(0.05, 0.2, 0.11, 0.015, M.dark), -0.115, -0.17, 0.0);
    add(g, rbox(0.045, 0.1, 0.05, 0.01, M.metal), -0.115, -0.04, -0.02, -0.25);
    add(g, rbox(0.045, 0.04, 0.12, 0.01, M.metal), -0.115, -0.07, 0.03);
  },
  knife(g, M) {
    add(g, rbox(0.035, 0.22, 0.05, 0.012, M.dark), -0.105, -0.2, 0.07, 0.1);
    add(g, cyl(0.016, 0.016, 0.08, M.metal, 8), -0.105, -0.06, 0.06, 0.1);
  },
  canister(g, M) {
    for (const z of [-0.035, 0.04]) {
      add(g, cyl(0.03, 0.03, 0.13, M.secondary, 12), -0.12, -0.12, z);
      add(g, cyl(0.022, 0.022, 0.02, M.accentBlue, 10), -0.12, -0.05, z);
    }
  },
  medkit(g, M) {
    add(g, rbox(0.07, 0.12, 0.13, 0.02, M.accentWhite), -0.115, -0.13, 0.02);
    add(g, box(0.004, 0.05, 0.016, M.accentBlue), -0.151, -0.13, 0.02);
    add(g, box(0.004, 0.016, 0.05, M.accentBlue), -0.151, -0.13, 0.02);
  },
};

const KNEES = {
  standard(g, M) { add(g, rbox(0.11, 0.1, 0.07, 0.03, M.secondary), 0, 0.0, 0.07, 0.15); },
  guard(g, M) {
    add(g, ext([[-0.065, 0.06], [0.065, 0.06], [0.06, -0.08], [0, -0.11], [-0.06, -0.08]], 0.05, M.secondary), 0, 0.0, 0.08, 0.1);
  },
  greaves(g, M) {
    add(g, rbox(0.12, 0.11, 0.07, 0.03, M.secondary), 0, 0.0, 0.08, 0.15);
    add(g, rbox(0.14, 0.26, 0.06, 0.025, M.secondary), 0, -0.2, 0.09, 0.05);
  },
  armored(g, M) {
    add(g, ext([[-0.075, 0.08], [0.075, 0.08], [0.07, -0.08], [0, -0.12], [-0.07, -0.08]], 0.07, M.secondary), 0, 0.0, 0.09, 0.1);
    add(g, rbox(0.16, 0.28, 0.07, 0.025, M.primary), 0, -0.2, 0.09, 0.05);
    add(g, rbox(0.15, 0.14, 0.06, 0.025, M.primary), 0, 0.12, 0.09, -0.04);
  },
};

export function applySpartan(rig, cfg, M, changed) {
  const all = !changed;
  const set = (key, anchor, table, mirror) => {
    if (!all && changed !== key) return;
    for (const a of [].concat(anchor)) {
      clear(a);
      (table[cfg[key]] || Object.values(table)[0])(a, M);
    }
  };
  set('helmet', rig.helmet, HELMETS);
  if (all || changed === 'chest') {
    clear(rig.chest);
    (CHESTS[cfg.chest] || CHESTS.standard)(rig.chest, M);
  }
  set('shoulderL', rig.shoulderL, SHOULDERS);
  set('shoulderR', rig.shoulderR, SHOULDERS);
  set('wrist', [rig.wristL, rig.wristR], WRISTS);
  set('utility', rig.utility, UTILITY);
  set('knees', [rig.kneeL, rig.kneeR], KNEES);
  return rig.chest.userData.emblem;
}
