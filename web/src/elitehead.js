// Elite head and helmets. Original design: a broad, flat, viper-like head
// with side-set slit-pupil eyes, a very short snout, a deep gape full of
// curved teeth, and an armored cap that covers the skull and snout.
// Helmet crests are triceratops-style neck frills rather than fins.
import { rbox, box, sph, cyl, cone, torus, ext, add, group, limb, shell, cap } from './parts.js';

const D = Math.PI / 180;
// skull outline along the head's length (lathe "y" = forward), radius = half width
const HEAD = [[0.0, -0.095], [0.08, -0.08], [0.105, -0.04], [0.11, 0.0], [0.1, 0.05], [0.08, 0.092], [0.052, 0.12], [0.026, 0.136], [0.0, 0.142]];
const HS = [1.2, 1, 0.55];          // wide and flat
const JAWP = [[0.0, -0.01], [0.085, 0.0], [0.09, 0.045], [0.075, 0.09], [0.048, 0.125], [0.02, 0.142], [0.0, 0.146]];
const JS = [1.12, 1, 0.42];
const ALONG_Z = Math.PI / 2;         // lathe laid forward along +z

function rAt(prof, y) {
  for (let i = 0; i < prof.length - 1; i++) {
    const [r0, y0] = prof[i], [r1, y1] = prof[i + 1];
    if (y >= y0 && y <= y1) return r0 + (r1 - r0) * ((y - y0) / (y1 - y0 || 1));
  }
  return 0;
}
function seg(z0, z1, d, n = 4) { const o = []; for (let i = 0; i <= n; i++) { const z = z0 + ((z1 - z0) * i) / n; o.push([Math.max(0.006, rAt(HEAD, z) + d), z]); } return o; }
const off = (prof, d) => prof.map(([r, y]) => [Math.max(0.006, r + d), y]);

export function buildEliteHead(h, M, rig) {
  // upper head: top half of the flat wedge (phi around PI is the top after laying it forward)
  add(h, limb(HEAD, M.skin, 28, Math.PI / 2, Math.PI), 0, 0, 0, ALONG_Z, 0, 0, HS);
  // palate (roof of the open mouth)
  add(h, limb(off(HEAD, -0.006), M.mouth2, 24), 0, -0.002, 0, ALONG_Z, 0, 0, [HS[0], 1, 0.06]);
  // pale lip scales along the upper jaw line
  for (const s of [1, -1]) {
    for (let i = 0; i < 9; i++) {
      const z = -0.05 + i * 0.022;
      const x = s * rAt(HEAD, z) * HS[0] * 0.98;
      add(h, sph(0.012, M.tooth, 8, 6), x, -0.002, z, 0, 0, 0, [0.7, 0.55, 1.2]);
      // upper teeth: curved back, pointing down
      if (i > 0) add(h, cone(0.0055, 0.03, M.tooth, 5), x * 0.9, -0.016, z, Math.PI + 0.35, 0, 0);
    }
    // long front fangs
    add(h, cone(0.009, 0.075, M.tooth, 6), s * 0.034, -0.035, 0.1, Math.PI + 0.45, 0, s * 0.1);
    // side-set eyes with vertical slit pupils
    add(h, sph(0.013, M.eye, 14, 10), s * 0.121, 0.014, 0.04, 0, 0, 0, [0.7, 1, 1.2]);
    add(h, box(0.0015, 0.018, 0.004, M.dark), s * 0.1302, 0.014, 0.041);
    // heavy scale ridge under the eye
    add(h, sph(0.012, M.skin, 10, 8), s * 0.12, 0.0, 0.04, 0, 0, 0, [0.9, 0.5, 1.8]);
    // nostrils at the very front
    add(h, sph(0.007, M.dark, 6, 5), s * 0.018, 0.016, 0.13);
    // heat pit below the eye
    add(h, sph(0.006, M.dark, 6, 5), s * 0.094, -0.004, 0.09);
  }
  // hinged lower jaw: narrow V of bone, pale scales underneath, open
  const jaw = rig.jaw = group(h, 0, -0.012, -0.07, 0.3);
  add(jaw, limb(JAWP, M.skin, 24, -Math.PI / 2, Math.PI), 0, 0, 0, ALONG_Z, 0, 0, JS);
  add(jaw, limb(off(JAWP, -0.008), M.mouth2, 20), 0, 0.002, 0.004, ALONG_Z, 0, 0, [JS[0], 1, 0.05]);
  add(jaw, limb(off(JAWP, -0.03), M.tooth, 18, -Math.PI / 2, Math.PI), 0, -0.004, 0.02, ALONG_Z, 0, 0, [JS[0] * 0.9, 0.85, 0.5]);
  for (const s of [1, -1]) {
    for (let i = 1; i < 9; i++) {
      const z = i * 0.016;
      add(jaw, cone(0.005, 0.026, M.tooth, 5), s * rAt(JAWP, z) * JS[0] * 0.92, 0.012, z, -0.35, 0, 0);
    }
  }
  // forked tongue
  const tg = group(jaw, 0, 0.008, 0.03, -0.1);
  add(tg, cap(0.006, 0.1, M.mouth2), 0, 0, 0.06, Math.PI / 2, 0, 0);
  for (const s of [1, -1]) add(tg, cap(0.0035, 0.03, M.mouth2), s * 0.006, 0, 0.13, Math.PI / 2, s * 0.3, 0);
}

// ---------------------------------------------------------------- helmets
// armored cap over the whole top of the head, snout included; its lower edge
// forms the brow ridge over each eye
function capShell(g, M, o) {
  const k = o.k || 1;
  const cov = (o.cov || 116) * D;
  add(g, shell(off(HEAD, 0.014), 0.02, Math.PI - cov / 2, cov, M.primary, 34), 0, 0, 0, ALONG_Z, 0, 0, [HS[0] * k, k, HS[2] * k * 1.08]);
  // brow plates jutting over the eyes
  for (const s of [1, -1]) add(g, ext([[0, 0], [0.1, 0.004], [0.12, -0.012], [0.01, -0.014]], 0.026, M.secondary, 0.006), s * 0.11, 0.036, -0.035, 0, -Math.PI / 2, -s * 0.35);
  // segmented ridge plates along the top
  for (let i = 0; i < 3; i++) {
    const z0 = -0.065 + i * 0.055;
    add(g, shell(seg(z0, z0 + 0.045, 0.026), 0.012, Math.PI - 0.35, 0.7, i % 2 ? M.primary : M.secondary, 14), 0, 0, 0, ALONG_Z, 0, 0, HS);
  }
  // armored snout cap
  add(g, shell(seg(0.085, 0.138, 0.022), 0.014, Math.PI - 0.9, 1.8, M.secondary, 16), 0, 0, 0, ALONG_Z, 0, 0, HS);
  // jaw-hinge guards
  for (const s of [1, -1]) add(g, ext([[0, 0.03], [0.08, 0.02], [0.07, -0.04], [0, -0.04]], 0.016, M.primary, 0.005), s * 0.122, -0.012, -0.08, 0, s * Math.PI / 2 - s * 0.1, 0);
}

// triceratops-style frill: a flared dish fanning up and back from the skull
function frill(g, M, { r = 0.22, w = 75, tilt = -0.85, y = 0.02, z = -0.06, mat, sy = 1, split = false } = {}) {
  const prof = [[0.06, 0.0], [0.1, 0.02], [r * 0.7, 0.05], [r, 0.065]];
  const holder = add(g, group(null), 0, y, z, tilt, 0, 0, [1, sy, 1]);
  const m = mat || M.primary;
  if (split) {
    for (const s of [1, -1]) add(holder, shell(prof, 0.014, (s > 0 ? 12 : -w) * D, (w - 12) * D, m, 20), 0, 0, 0, -Math.PI / 2, 0, 0);
  } else add(holder, shell(prof, 0.014, -w * D, 2 * w * D, m, 28), 0, 0, 0, -Math.PI / 2, 0, 0);
  return { holder, prof, r, w };
}
function rimPoints(F, n) {
  const pts = [];
  for (let i = 0; i <= n; i++) {
    const a = (-F.w + (2 * F.w * i) / n) * D;
    pts.push([Math.sin(a) * F.r, Math.cos(a) * F.r, -0.065, a]);
  }
  return pts;
}

const FEAT = {
  frill: (g, M) => FEAT._f(g, M, {}),
  frillLarge: (g, M) => FEAT._f(g, M, { r: 0.3, w: 82 }),
  frillTall: (g, M) => FEAT._f(g, M, { r: 0.26, w: 55, sy: 1.35, tilt: -0.6 }),
  frillSplit: (g, M) => FEAT._f(g, M, { r: 0.26, w: 85, split: true }),
  _f(g, M, opt) { const F = frill(g, M, opt); g.userData.frill = F; return F; },
  frillDouble: (g, M) => { FEAT._f(g, M, { r: 0.28, w: 80 }); frill(g, M, { r: 0.2, w: 70, tilt: -1.1, mat: M.secondary, z: -0.04 }); },
  spikes: (g, M) => {
    const F = g.userData.frill; if (!F) return;
    for (const [x, y, z, a] of rimPoints(F, F.w > 70 ? 8 : 6)) add(F.holder, cone(0.016, 0.08, M.secondary, 6), x * 1.12, y * 1.12, z, 0, 0, -a);
  },
  scallops: (g, M) => {
    const F = g.userData.frill; if (!F) return;
    for (const [x, y, z] of rimPoints(F, 10)) add(F.holder, sph(0.022, M.secondary, 8, 6), x * 1.02, y * 1.02, z, 0, 0, 0, [1, 1, 0.5]);
  },
  rimGlow: (g, M) => {
    const F = g.userData.frill; if (!F) return;
    add(F.holder, torus(F.r * 0.93, 0.005, M.glow, 2 * F.w * D, 4, 32), 0, 0, -0.064, 0, 0, Math.PI / 2 - F.w * D);
  },
  fenestra: (g, M) => {
    const F = g.userData.frill; if (!F) return;
    for (const s of [1, -1]) add(F.holder, sph(0.035, M.glow, 12, 8), s * F.r * 0.42, F.r * 0.6, -0.052, 0, 0, 0, [1, 1.3, 0.3]);
  },
  browHorns: (g, M) => { for (const s of [1, -1]) add(g, cone(0.02, 0.2, M.tooth, 10), s * 0.07, 0.09, 0.03, 1.05, 0, -s * 0.18); },
  longHorns: (g, M) => { for (const s of [1, -1]) add(g, cone(0.026, 0.32, M.tooth, 10), s * 0.075, 0.11, 0.0, 1.0, 0, -s * 0.22); },
  noseHorn: (g, M) => add(g, cone(0.018, 0.09, M.tooth, 8), 0, 0.055, 0.1, 0.55, 0, 0),
  sideHorns: (g, M) => { for (const s of [1, -1]) add(g, cone(0.022, 0.16, M.secondary, 8), s * 0.16, 0.03, -0.1, 0, 0, -s * 1.25); },
  glow: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.01, 0.01, 0.17, 0.004, M.glow), s * 0.045, 0.074, 0.01, 0.12, s * 0.12, 0); },
  gem: (g, M) => { add(g, sph(0.02, M.glow, 12, 10), 0, 0.078, 0.045); add(g, torus(0.022, 0.006, M.secondary, Math.PI * 2, 4, 16), 0, 0.078, 0.045, 1.2); },
  crown: (g, M) => { for (let i = -2; i <= 2; i++) add(g, cone(0.016, 0.1 - Math.abs(i) * 0.015, M.secondary, 6), i * 0.035, 0.085, -0.03 - Math.abs(i) * 0.01, -0.5, 0, -i * 0.25); },
  cheekPlates: (g, M) => { for (const s of [1, -1]) add(g, ext([[0, 0.02], [0.12, 0.02], [0.1, -0.03], [0, -0.04]], 0.014, M.secondary, 0.004), s * 0.135, -0.002, -0.03, 0, s * Math.PI / 2, 0); },
};

Object.assign(FEAT, {
  // swept-back blades rising off the crown
  sweptSpikes: (g, M) => {
    for (const [x, y, z, sc, rz] of [[0, 0.07, -0.02, 1.25, 0], [0.05, 0.06, -0.04, 0.9, -0.35], [-0.05, 0.06, -0.04, 0.9, 0.35]]) {
      add(g, ext([[0, 0], [0.2 * sc, 0.03], [0.3 * sc, 0.11 * sc], [0.12 * sc, 0.03]], 0.022, M.primary, 0.006), x, y, z + 0.08, 0, Math.PI / 2, rz);
    }
  },
  sweptFin: (g, M) => {
    add(g, ext([[0, 0], [0.18, 0.02], [0.34, 0.12], [0.36, 0.16], [0.14, 0.06]], 0.03, M.primary, 0.008), 0, 0.06, 0.12, 0, Math.PI / 2);
    add(g, ext([[0, 0], [0.16, 0.01], [0.3, 0.09], [0.12, 0.04]], 0.034, M.secondary, 0.006), 0, 0.055, 0.1, 0, Math.PI / 2);
  },
  eyeSlits: (g, M) => { for (const s of [1, -1]) add(g, rbox(0.006, 0.008, 0.05, 0.003, M.glow), s * 0.13, 0.03, 0.02, 0, s * 0.2, 0); },
  jawGuards: (g, M) => {
    for (const s of [1, -1]) {
      add(g, ext([[0, 0.03], [0.1, 0.02], [0.08, -0.05], [0, -0.06]], 0.016, M.primary, 0.005), s * 0.128, -0.03, -0.02, 0, s * Math.PI / 2, 0);
      add(g, cone(0.008, 0.045, M.tooth, 6), s * 0.11, -0.07, 0.06, Math.PI, 0, 0);
    }
  },
  sideBars: (g, M) => {
    for (const s of [1, -1]) for (const z of [0.0, 0.05]) add(g, rbox(0.016, 0.09, 0.022, 0.005, M.secondary), s * 0.13, -0.04, z);
    for (const s of [1, -1]) add(g, rbox(0.02, 0.04, 0.06, 0.006, M.primary), s * 0.135, 0.01, -0.06);
  },
});

const RECIPES = [
  ['bloodfang', 'Swept blade crest, glowing eye slits and fanged jaw guards.', { add: ['sweptSpikes', 'eyeSlits', 'jawGuards'] }],
  ['stormcrest', 'Two-tone swept fin with barred jaw guards.', { add: ['sweptFin', 'eyeSlits', 'sideBars'] }],
  ['stalker', 'Low armored cap with a short frill.', { add: ['frill'] }],
  ['prowler', 'Night-raid cap with glowing channels and brow horns.', { add: ['frill', 'glow', 'browHorns'] }],
  ['crested', 'Tall ceremonial frill. Marks a veteran.', { add: ['frillTall', 'scallops'] }],
  ['tempest', 'Long brow horns and a glowing frill rim.', { add: ['frill', 'longHorns', 'rimGlow'] }],
  ['warlord', 'Huge spiked double frill of a fleet commander.', { k: 1.04, add: ['frillDouble', 'spikes', 'gem', 'noseHorn'] }],
  ['asp', 'Compact cap with a nose horn.', { add: ['noseHorn'] }],
  ['cobra', 'Hood-wide frill like a striking serpent.', { add: ['frillLarge', 'glow'] }],
  ['mamba', 'Sleek cap with glowing channels.', { add: ['glow', 'cheekPlates'] }],
  ['krait', 'Split frill with banded plates.', { add: ['frillSplit', 'cheekPlates'] }],
  ['taipan', 'Spiked frill and nose horn.', { add: ['frill', 'spikes', 'noseHorn'] }],
  ['adder', 'Sideways horns for ramming.', { add: ['sideHorns', 'gem'] }],
  ['boomslang', 'Scalloped frill with a jeweled brow.', { add: ['frill', 'scallops', 'gem'] }],
  ['viper', 'Three-horned brawler cap.', { add: ['browHorns', 'noseHorn', 'cheekPlates'] }],
  ['sidewinder', 'Split frill with side horns.', { add: ['frillSplit', 'sideHorns'] }],
  ['rattler', 'Spiked frill rim and glowing channels.', { add: ['frill', 'spikes', 'glow'] }],
  ['hydra', 'Crown of short horns over a large frill.', { k: 1.03, add: ['frillLarge', 'crown'] }],
  ['wyrm', 'Elder frill with glowing eye-spots.', { add: ['frillTall', 'fenestra', 'rimGlow'] }],
  ['drake', 'Long horns and a scalloped frill.', { add: ['frill', 'longHorns', 'scallops'] }],
  ['gorgon', 'Glowing eye-spots and a spiked frill.', { add: ['frillLarge', 'fenestra', 'spikes'] }],
  ['leviathan', 'Massive double frill and side horns.', { k: 1.05, add: ['frillDouble', 'sideHorns'] }],
  ['naga', 'Temple cap with crown and gem.', { add: ['crown', 'gem', 'glow'] }],
  ['coil', 'Split frill with glowing rim.', { add: ['frillSplit', 'rimGlow', 'noseHorn'] }],
  ['ferdelance', 'Lance-horned champion cap.', { add: ['frill', 'longHorns', 'noseHorn', 'cheekPlates'] }],
  ['copperhead', 'Three horns over a scalloped frill.', { add: ['frillLarge', 'scallops', 'browHorns', 'noseHorn'] }],
  ['python', 'Supreme frill: double, spiked, glowing, crowned.', { k: 1.06, add: ['frillDouble', 'spikes', 'rimGlow', 'longHorns', 'gem'] }],
];

function helm(o) {
  return (g, M) => {
    g.userData.frill = null;
    capShell(g, M, o);
    for (const a of o.add) FEAT[a](g, M);
  };
}
export const ELITE_HELMETS = Object.fromEntries(RECIPES.map(([id, , o]) => [id, helm(o)]));
export const ELITE_HELMET_DESC = Object.fromEntries(RECIPES.map(([id, desc]) => [id, desc]));
