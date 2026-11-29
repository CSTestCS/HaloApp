// Hard-surface Elite pieces (helmets, harnesses, pauldrons) built from
// bent, chamfered panels. Original designs.
import { add, group, ext, cone, sph, shell, torus, rbox, cyl } from './parts.js';
import { panel, profileFn, chamferRect } from './panel.js';
import { addModel, hasModel } from './models.js';

const D = Math.PI / 180;
const mirror = (pts) => pts.map(([u, v]) => [-u, v]).reverse();

// ---------------------------------------------------------------- helmets
// head lies along +z; u wraps around it (0 = top), v runs back (-) to front (+)
const HEAD = [[0.0, -0.095], [0.08, -0.08], [0.105, -0.04], [0.11, 0.0], [0.1, 0.05], [0.08, 0.092], [0.052, 0.12], [0.026, 0.136], [0.004, 0.142]];
const RH = profileFn(HEAD.map(([r, y]) => [r + 0.012, y]));

function helm(g, M, o, id) {
  if (hasModel('ehelm_' + id)) { addModel(g, 'ehelm_' + id, M); return; }
  const root = add(g, group(null), 0, 0, 0, 0, 0, 0, [1.2, 0.55 * 1.08, 1]);
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: RH, axis: 'z', key: `eh:${id}:${opt.k || ''}`, depth: 0.018, bevel: 0.005, maxEdge: 0.022, d: 0.0, ...opt }));
  // armored cap: three crown plates front-to-back with seams between
  P([[-0.07, 0.06], [0.07, 0.06], [0.05, 0.135], [-0.05, 0.135]], M.secondary, { k: 'snout', depth: 0.02 });
  P([[-0.12, -0.0], [0.12, -0.0], [0.1, 0.056], [-0.1, 0.056]], M.primary, { k: 'crownF', depth: 0.022 });
  P([[-0.13, -0.09], [0.13, -0.09], [0.13, -0.004], [-0.13, -0.004]], M.primary, { k: 'crownB', depth: 0.022 });
  // brow plates over each eye: angular, with a glowing slit set into them
  for (const s of [1, -1]) {
    const b = [[0.08, -0.02], [0.17, -0.0], [0.175, 0.07], [0.12, 0.09], [0.08, 0.06]];
    P(s > 0 ? b : mirror(b), M.primary, { k: 'brow' + s, depth: 0.026, d: 0.006 });
    if (o.eyeSlits) { const e = [[0.13, 0.02], [0.17, 0.035], [0.168, 0.045], [0.128, 0.03]]; P(s > 0 ? e : mirror(e), M.glow, { k: 'eslit' + s, depth: 0.006, d: 0.03, bevel: 0.0015 }); }
    // cheek / jaw guard hanging from the sides of the cap
    if (o.jaw) {
      const j = [[0.17, -0.07], [0.27, -0.06], [0.29, 0.02], [0.25, 0.06], [0.18, 0.04]];
      P(s > 0 ? j : mirror(j), o.jawMat === 'secondary' ? M.secondary : M.primary, { k: 'jaw' + s, depth: 0.02, d: 0.004 });
    }
  }
  // centre seams
  P([[-0.006, -0.09], [0.006, -0.09], [0.006, 0.13], [-0.006, 0.13]], M.dark, { k: 'seam', depth: 0.004, d: 0.02, bevel: 0.0015 });
  o.extra && o.extra(g, M, root, P);
}

const HELM_RECIPES = {
  bloodfang: { eyeSlits: true, jaw: true, extra(g, M) {
    // three swept blades rising back off the crown
    for (const [x, sc, rz] of [[0, 1.2, 0], [0.04, 0.85, -0.35], [-0.04, 0.85, 0.35]]) {
      add(g, ext([[0, 0], [0.12 * sc, 0.012], [0.3 * sc, 0.11 * sc], [0.26 * sc, 0.12 * sc], [0.1 * sc, 0.04]], 0.024, M.primary, 0.007), x, 0.055, 0.05, 0, Math.PI / 2, rz);
      add(g, ext([[0.04 * sc, 0.016], [0.22 * sc, 0.085 * sc], [0.2 * sc, 0.09 * sc], [0.04 * sc, 0.026]], 0.026, M.secondary, 0.004), x, 0.055, 0.05, 0, Math.PI / 2, rz);
    }
    for (const s of [1, -1]) {
      add(g, cone(0.008, 0.05, M.tooth, 6), s * 0.135, -0.075, 0.05, Math.PI, 0, s * 0.1);
      add(g, cone(0.007, 0.04, M.tooth, 6), s * 0.14, -0.07, 0.0, Math.PI, 0, s * 0.1);
    }
  } },
  stormcrest: { eyeSlits: true, jaw: true, jawMat: 'secondary', extra(g, M) {
    // a single tall two-tone fin swept back over the head
    add(g, ext([[0, 0], [0.16, 0.012], [0.33, 0.12], [0.36, 0.16], [0.14, 0.06]], 0.034, M.primary, 0.009), 0, 0.055, 0.12, 0, Math.PI / 2);
    add(g, ext([[0.02, 0.018], [0.16, 0.024], [0.3, 0.11], [0.13, 0.05]], 0.038, M.secondary, 0.005), 0, 0.055, 0.12, 0, Math.PI / 2);
    for (const s of [1, -1]) for (const z of [0.0, 0.045]) add(g, rbox(0.016, 0.085, 0.022, 0.006, M.secondary), s * 0.145, -0.05, z);
  } },
};
export const HS_ELITE_HELMETS = Object.fromEntries(Object.entries(HELM_RECIPES).map(([id, o]) => [id, (g, M) => helm(g, M, o, id)]));

// ---------------------------------------------------------------- harness
// conforms to the harness shell (a squashed sphere in chest-anchor space)
const HP = Array.from({ length: 13 }, (_, i) => { const y = -0.24 + i * 0.04; return [Math.sqrt(Math.max(0.0001, 0.0625 - y * y)), y]; });
const RHN = profileFn(HP);
function harness(g, M, o, id) {
  if (hasModel('eharn_' + id)) { addModel(g, 'eharn_' + id, M); g.userData.emblem = [-0.12, 0.08, 0.22, -0.45]; return; }
  const root = add(g, group(null), 0, -0.02, 0, 0, 0, 0, [1.08, 0.85, 0.8]);
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: RHN, key: `eha:${id}:${opt.k || ''}`, depth: 0.022, bevel: 0.006, maxEdge: 0.034, d: 0.008, ...opt }));
  add(root, shell(HP.slice(1, -1).map(([r, y]) => [r + 0.004, y]), 0.02, 0, Math.PI * 2, M.dark, 36));
  // two big pectoral plates meeting at a centre keel
  for (const s of [1, -1]) {
    const pec = [[0.012, -0.12], [0.2, -0.06], [0.26, 0.06], [0.2, 0.17], [0.06, 0.2], [0.012, 0.14]];
    P(s > 0 ? pec : mirror(pec), M.primary, { k: 'pec' + s, depth: 0.034 });
    const top = [[0.05, 0.11], [0.19, 0.08], [0.22, 0.15], [0.07, 0.19]];
    P(s > 0 ? top : mirror(top), o.two ? M.secondary : M.primary, { k: 'pect' + s, depth: 0.016, d: 0.04 });
    const slit = [[0.07, 0.0], [0.16, 0.03], [0.155, 0.045], [0.068, 0.016]];
    P(s > 0 ? slit : mirror(slit), M.glow, { k: 'slit' + s, depth: 0.006, d: 0.04, bevel: 0.0015 });
    // side plates and back
    P(chamferRect(-0.07, -0.1, 0.07, 0.1, 0.02), M.primary, { k: 'side', depth: 0.024, phi0: s * Math.PI / 2 });
  }
  P([[-0.016, -0.16], [0.016, -0.16], [0.02, 0.15], [-0.02, 0.15]], o.two ? M.secondary : M.dark, { k: 'keel', depth: 0.03, d: 0.012 });
  P([[-0.22, -0.1], [0.22, -0.1], [0.24, 0.1], [0.12, 0.19], [-0.12, 0.19], [-0.24, 0.1]], M.primary, { k: 'back', depth: 0.03, phi0: Math.PI });
  // lower abdominal plates
  for (let i = 0; i < 2; i++) P(chamferRect(-0.12 + i * 0.02, -0.21 + i * 0.045, 0.12 - i * 0.02, -0.17 + i * 0.045, 0.012), i ? M.primary : (o.two ? M.secondary : M.primary), { k: 'abd' + i, depth: 0.02 });
  // collar
  if (o.collar) add(root, shell([[0.1, 0.17], [0.13, 0.24], [0.15, 0.3]], 0.02, 0.35, Math.PI * 2 - 0.7, M.primary, 32), 0, 0, -0.02, -0.25);
  else add(root, torus(0.1, 0.022, o.two ? M.secondary : M.primary, Math.PI * 2, 8, 28), 0, 0.2, 0.02, Math.PI / 2 - 0.3, 0, 0, [1.25, 1.1, 1]);
  g.userData.emblem = [-0.12, 0.08, 0.22, -0.45];
}
export const HS_ELITE_HARNESS = {
  bloodplate: (g, M) => harness(g, M, { collar: true }, 'bloodplate'),
  tidewall: (g, M) => harness(g, M, { two: true }, 'tidewall'),
};

// ---------------------------------------------------------------- pauldrons (left; mirrored for right)
const EP = [[0.15, -0.02], [0.148, 0.03], [0.13, 0.08], [0.095, 0.12], [0.05, 0.145], [0.0, 0.152]];
const REP = profileFn(EP);
function epad(g, M, o, id) {
  const root = add(g, group(null), 0.04, -0.02, 0, 0, 0, -0.35, [1, 0.9, 1.25]);
  if (hasModel('epad_' + id)) { addModel(root, 'epad_' + id, M); return; }
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: REP, key: `ep:${id}:${opt.k || ''}`, depth: 0.02, bevel: 0.006, maxEdge: 0.028, phi0: Math.PI / 2, ...opt }));
  add(root, shell(EP, 0.02, 0, Math.PI * 2, M.dark, 36));
  o.build(root, M, P, g);
}
export const HS_ELITE_SHOULDERS = {
  hoodspike: (g, M) => epad(g, M, { build(r, M, P) {
    // hood-like plate rising to a forward hooked point
    P([[-0.2, -0.02], [0.2, -0.02], [0.17, 0.09], [0.0, 0.15], [-0.17, 0.09]], M.primary, { k: 'hood', depth: 0.028, lift: (u, v) => Math.max(0, v - 0.04) * 1.6 * Math.max(0, 1 - Math.abs(u) / 0.15) });
    P([[-0.05, 0.02], [0.05, 0.02], [0.03, 0.12], [-0.03, 0.12]], M.secondary, { k: 'ridge', depth: 0.02, d: 0.026, lift: (u, v) => Math.max(0, v - 0.04) * 1.6 });
    add(r, torus(0.022, 0.005, M.secondary, Math.PI * 2, 6, 20), 0.165, 0.03, 0.04, 0, Math.PI / 2, 0);
    add(r, sph(0.012, M.glow, 10, 8), 0.168, 0.03, 0.04);
  } }, 'hoodspike'),
  sweptcrown: (g, M) => epad(g, M, { build(r, M, P, g0) {
    P([[-0.2, -0.02], [0.2, -0.02], [0.2, 0.06], [0.1, 0.13], [-0.1, 0.13], [-0.2, 0.06]], M.primary, { k: 'shell', depth: 0.026 });
    for (const s of [1, -1]) {
      const w = [[0.04, 0.02], [0.2, 0.0], [0.24, 0.05], [0.1, 0.1]];
      P(s > 0 ? w : mirror(w), M.secondary, { k: 'wing' + s, depth: 0.018, d: 0.028, lift: (u, v) => Math.max(0, Math.abs(u) - 0.12) * 0.8 });
    }
    P([[-0.16, 0.005], [0.16, 0.005], [0.16, 0.012], [-0.16, 0.012]], M.glow, { k: 'glow', depth: 0.005, d: 0.028, bevel: 0.0015 });
    add(r, ext([[0, 0], [0.16, 0.02], [0.22, 0.1], [0.06, 0.05]], 0.02, M.secondary, 0.006), 0.05, 0.12, 0, 0, Math.PI / 2, -0.3);
  } }, 'sweptcrown'),
};
