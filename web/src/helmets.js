// Spartan helmets: fully enclosed helmets assembled from separate armor
// panels (crown, brow, cheeks, jaw, rear, ear modules) around a recessed face
// opening, so the visor sits *inside* the armor instead of on top of it.
// All designs are original.
import { rbox, sph, cyl, cone, torus, ext, add, group, limb, shell, bolts } from './parts.js';

const D = Math.PI / 180;
// outer surface of the helmet, [radius, y] ascending; z is stretched by ZS
const OP = [[0.112, -0.165], [0.136, -0.115], [0.149, -0.045], [0.153, 0.025], [0.148, 0.085], [0.128, 0.14], [0.088, 0.178], [0.035, 0.194], [0.0, 0.197]];
const ZS = 1.1;

function rAt(y) {
  if (y <= OP[0][1]) return OP[0][0];
  for (let i = 0; i < OP.length - 1; i++) {
    const [r0, y0] = OP[i], [r1, y1] = OP[i + 1];
    if (y >= y0 && y <= y1) return r0 + (r1 - r0) * ((y - y0) / (y1 - y0 || 1));
  }
  return 0;
}
function strip(y0, y1, d, steps = 6) {
  const out = [];
  for (let i = 0; i <= steps; i++) { const y = y0 + ((y1 - y0) * i) / steps; out.push([Math.max(0.002, rAt(y) + d), y]); }
  return out;
}

function ctx(g, M, o) {
  const S = [o.sx || 1, o.sy || 1, (o.sz || 1) * ZS];
  const seg = o.seg || 44;
  const off = o.seg ? Math.PI / o.seg : 0;
  const C = { g, M, o, S, seg,
    vw: o.vw || 58, vt: o.vt ?? 0.07, vb: o.vb ?? -0.035,
    plate(mat, y0, y1, phiC, phiW, d, t, prof) {
      const m = shell(prof || strip(y0, y1, d), t, (phiC - phiW / 2) * D, phiW * D, mat, Math.max(8, Math.round(seg * phiW / 360) * 1 + 6));
      add(g, m, 0, 0, -0.005, 0, 0, 0, S);
      return m;
    },
    // point on the helmet surface at angle phi (deg, 0 = front, +90 = left), height y, offset d
    at(phi, y, d = 0) {
      const r = rAt(y) + d;
      return [Math.sin(phi * D) * r * S[0], y * S[1], Math.cos(phi * D) * r * S[2] - 0.005];
    },
    put(mesh, phi, y, d, rx = 0, rz = 0) {
      const [x, yy, z] = C.at(phi, y, d);
      return add(g, mesh, x, yy, z, rx, phi * D, rz);
    },
  };
  void off;
  return C;
}

// ---------------------------------------------------------------- panels
function inner(C) {
  const { M } = C;
  add(C.g, limb(strip(-0.16, 0.19, -0.02, 10), M.dark, 28), 0, 0, -0.005, 0, 0, 0, C.S);
  add(C.g, torus(0.1, 0.018, M.dark, Math.PI * 2, 8, 24), 0, -0.165 * C.S[1], -0.01, Math.PI / 2);
}

const CROWN = {
  smooth(C) { C.plate(C.M.primary, C.vt + 0.004, 0.197, 0, 360, 0.0, 0.026); },
  ridge(C) {
    CROWN.smooth(C);
    C.plate(C.M.primary, C.vt + 0.03, 0.192, 0, 34, 0.012, 0.02);
    C.plate(C.M.primary, C.vt + 0.03, 0.17, 180, 40, 0.01, 0.02);
  },
  split(C) {
    CROWN.smooth(C);
    for (const s of [1, -1]) C.plate(C.M.primary, C.vt + 0.035, 0.165, s * 52, 64, 0.011, 0.02);
    C.plate(C.M.dark, C.vt + 0.03, 0.19, 0, 14, 0.004, 0.012);
  },
  armored(C) {
    CROWN.smooth(C);
    C.plate(C.M.secondary, C.vt + 0.045, 0.175, 0, 200, 0.013, 0.022);
    C.plate(C.M.primary, 0.13, 0.192, 0, 360, 0.02, 0.02);
  },
};

const BROW = {
  bigpeak(C) {
    const r0 = rAt(C.vt);
    C.plate(C.M.primary, 0, 0, 0, 2 * C.vw + 30, 0, 0.03,
      [[r0 + 0.07, C.vt - 0.004], [r0 + 0.055, C.vt + 0.016], [rAt(C.vt + 0.04) + 0.02, C.vt + 0.04], [rAt(C.vt + 0.07) + 0.01, C.vt + 0.07]]);
  },
  flat(C) { C.plate(C.M.primary, C.vt - 0.006, C.vt + 0.04, 0, 2 * C.vw + 26, 0.014, 0.03); },
  heavy(C) {
    C.plate(C.M.primary, C.vt - 0.012, C.vt + 0.05, 0, 2 * C.vw + 30, 0.022, 0.04);
    C.plate(C.M.dark, C.vt + 0.05, C.vt + 0.056, 0, 2 * C.vw + 20, 0.024, 0.008);
  },
  peak(C) {
    const r0 = rAt(C.vt);
    C.plate(C.M.primary, 0, 0, 0, 2 * C.vw + 24, 0, 0.026,
      [[r0 + 0.04, C.vt - 0.008], [r0 + 0.03, C.vt + 0.012], [rAt(C.vt + 0.03) + 0.016, C.vt + 0.03], [rAt(C.vt + 0.055) + 0.008, C.vt + 0.055]]);
  },
};

function cheeks(C) {
  const { M, vw, vt, vb, o } = C;
  const from = vw + 2, to = 152, w = to - from;
  for (const s of [1, -1]) {
    C.plate(M.primary, vb - 0.095, vt - 0.002, s * (from + w / 2), w, 0.01, 0.03);
    if (o.cheek === 'layered') {
      C.plate(M.secondary, vb - 0.07, vt - 0.02, s * (from + 22), 40, 0.024, 0.02);
    }
    if (o.cheek === 'vented' || o.cheek === 'layered') {
      for (let i = 0; i < 3; i++) C.put(rbox(0.028, 0.006, 0.012, 0.002, M.dark), s * (from + 14), vb - 0.04 - i * 0.014, o.cheek === 'layered' ? 0.032 : 0.04);
    }
    // gasket framing the visor edge
    C.plate(M.dark, vb - 0.004, vt - 0.002, s * (vw + 1), 3, 0.0, 0.012);
  }
  // rear plate with a lower neck flare
  C.plate(M.primary, -0.12, vt - 0.002, 180, 360 - 2 * to - 4, 0.012, 0.03);
  C.plate(M.secondary, -0.175, -0.11, 180, 120, 0.0, 0.022, [[0.125, -0.18], [0.14, -0.14], [rAt(-0.11) + 0.015, -0.11]]);
}

const JAW = {
  none() {},
  round(C) {
    C.plate(C.M.primary, -0.17, C.vb - 0.006, 0, 2 * C.vw + 6, 0.016, 0.03);
    C.put(rbox(0.05, 0.022, 0.012, 0.004, C.M.dark), 0, C.vb - 0.04, 0.03);
  },
  square(C) {
    JAW.round(C);
    C.put(rbox(0.09, 0.05, 0.03, 0.01, C.M.secondary), 0, -0.13, 0.03, 0.2);
  },
  pointed(C) {
    const r = (y) => rAt(y);
    C.plate(C.M.primary, 0, 0, 0, 2 * C.vw - 4, 0, 0.03,
      [[r(-0.175) + 0.01, -0.175], [r(-0.13) + 0.05, -0.13], [r(-0.08) + 0.03, -0.08], [r(C.vb - 0.006) + 0.016, C.vb - 0.006]]);
    for (const s of [1, -1]) C.plate(C.M.secondary, -0.16, C.vb - 0.01, s * (C.vw - 4), 22, 0.02, 0.02);
  },
  heavy(C) {
    JAW.round(C);
    C.plate(C.M.secondary, -0.185, -0.11, 0, 2 * C.vw + 20, 0.03, 0.026);
    for (const s of [1, -1]) C.put(cyl(0.022, 0.026, 0.05, C.M.metal, 12), s * 24, -0.12, 0.05, Math.PI / 2);
  },
  grille(C) {
    C.plate(C.M.primary, -0.17, C.vb - 0.006, 0, 2 * C.vw + 6, 0.016, 0.03);
    C.put(rbox(0.07, 0.06, 0.02, 0.008, C.M.dark), 0, -0.095, 0.016, 0.3);
    for (let i = 0; i < 5; i++) C.put(rbox(0.006, 0.045, 0.012, 0.002, C.M.metal), (i - 2) * 5, -0.095, 0.024, 0.3);
  },
};

// The visor is always a single recessed pane. Its outline comes from the
// armor that overlaps it: stepped plates that cut its corners, dip the brow
// into a V, raise the chin into it, or taper its sides.
const N = 7;
function visor(C) { C.plate(C.M.visor, C.vb - 0.012, C.vt + 0.012, 0, 2 * C.vw + 8, -0.012, 0.008); }

const FRAME = {
  // brow dips down toward the centre in a V
  browV(C, h = 0.03, w = 30) {
    for (let i = 0; i < N; i++) C.plate(C.M.primary, C.vt - h * (1 - i / N), C.vt + 0.01, 0, 2 * w * (i + 1) / N, 0.012, 0.026);
  },
  // brow with a short flat centre drop (helmet "nose" bridge)
  browBridge(C, h = 0.026, w = 9) { C.plate(C.M.primary, C.vt - h, C.vt + 0.01, 0, 2 * w, 0.012, 0.026); FRAME.browV(C, h * 0.5, w + 18); },
  // chin plate rises into the visor centre
  chinPeak(C, h = 0.03, w = 28) {
    for (let i = 0; i < N; i++) C.plate(C.M.primary, C.vb - 0.01, C.vb + h * (1 - i / N), 0, 2 * w * (i + 1) / N, 0.014, 0.028);
  },
  // flat raised chin step across the bottom
  chinStep(C, h = 0.014, w = 40) { C.plate(C.M.primary, C.vb - 0.01, C.vb + h, 0, 2 * w, 0.014, 0.028); },
  // cheek plates cut the lower outer corners diagonally
  cornerLow(C, h = 0.045, w = 26) {
    for (const s of [1, -1]) for (let i = 0; i < N; i++) {
      const a = C.vw - w * (1 - i / N);
      C.plate(C.M.primary, C.vb - 0.008, C.vb + h * (i + 1) / N, s * (a + (C.vw + 3 - a) / 2), C.vw + 3 - a, 0.01, 0.03);
    }
  },
  // brow plates cut the upper outer corners diagonally
  cornerHigh(C, h = 0.035, w = 22) {
    for (const s of [1, -1]) for (let i = 0; i < N; i++) {
      const a = C.vw - w * (1 - i / N);
      C.plate(C.M.primary, C.vt - h * (i + 1) / N, C.vt + 0.008, s * (a + (C.vw + 3 - a) / 2), C.vw + 3 - a, 0.012, 0.026);
    }
  },
  // side blinders narrow the visor's upper half, making a trapezoid
  taper(C, w = 14) {
    for (const s of [1, -1]) C.plate(C.M.secondary, (C.vt + C.vb) / 2, C.vt + 0.006, s * (C.vw - w / 2 + 1), w + 2, 0.016, 0.022);
  },
  // heavy hood: deep brow overhang shading the whole visor
  hood(C) { C.plate(C.M.secondary, C.vt - 0.012, C.vt + 0.02, 0, 2 * C.vw + 10, 0.03, 0.03); },
};

const EARS = {
  none() {},
  pods(C) {
    for (const s of [1, -1]) {
      const grp = group(null);
      add(grp, cyl(0.04, 0.045, 0.024, C.M.secondary, 20), 0, 0, 0, Math.PI / 2);
      add(grp, cyl(0.028, 0.028, 0.03, C.M.dark, 16), 0, 0, 0.003, Math.PI / 2);
      add(grp, cyl(0.008, 0.008, 0.034, C.M.accentBlue, 8), 0.0, 0.012, 0.004, Math.PI / 2);
      C.put(grp, s * 92, -0.02, 0.026);
    }
  },
  box(C) {
    for (const s of [1, -1]) {
      const grp = group(null);
      add(grp, rbox(0.06, 0.07, 0.024, 0.008, C.M.secondary), 0, 0, 0);
      for (let i = 0; i < 3; i++) add(grp, rbox(0.04, 0.006, 0.006, 0.002, C.M.dark), 0, 0.02 - i * 0.016, 0.013);
      C.put(grp, s * 95, -0.03, 0.028);
    }
  },
  lights(C) {
    EARS.box(C);
    for (const s of [1, -1]) for (const dy of [0.018, -0.002]) C.put(rbox(0.012, 0.008, 0.006, 0.002, C.M.accentBlue), s * 80, -0.03 + dy, 0.04);
  },
};

const EXTRA = {
  stripe(C) { for (const a of [0, 180]) C.plate(C.M.secondary, C.vt + 0.035, 0.196, a, a ? 34 : 30, 0.018, 0.014); },
  ribs(C) { for (const s of [1, -1]) for (let i = 0; i < 3; i++) C.plate(C.M.primary, C.vt + 0.05, 0.17 - i * 0.01, s * (24 + i * 9), 4, 0.024, 0.01); },
  lampbar(C) { C.put(rbox(0.05, 0.009, 0.01, 0.003, C.M.accentWhite), 0, C.vt + 0.04, 0.032, -0.3); },
  topblock(C) { add(C.g, rbox(0.07, 0.045, 0.17, 0.012, C.M.dark), 0, 0.2 * C.S[1], 0.0); add(C.g, rbox(0.08, 0.02, 0.05, 0.006, C.M.dark), 0, 0.2 * C.S[1], 0.1, 0.4); },
  darkcrown(C) { C.plate(C.M.dark, 0.1, 0.197, 0, 360, 0.02, 0.012); for (const s of [1, -1]) C.plate(C.M.primary, C.vt + 0.03, 0.16, s * 60, 40, 0.024, 0.016); },
  sideboxes(C) { for (const s of [1, -1]) { C.put(rbox(0.07, 0.05, 0.03, 0.01, C.M.secondary), s * 98, -0.05, 0.035); C.put(rbox(0.05, 0.04, 0.03, 0.01, C.M.secondary), s * 118, 0.03, 0.03); } },
  bubble(C) {
    // full-face visor bulging slightly proud, held by an armored frame ring
    const y0 = C.vb - 0.1, y1 = C.vt + 0.03, prof = [];
    for (let i = 0; i <= 8; i++) { const t = i / 8, y = y0 + (y1 - y0) * t; prof.push([rAt(y) + 0.008 + Math.sin(t * Math.PI) * 0.03, y]); }
    C.plate(C.M.visor, 0, 0, 0, 2 * C.vw + 10, 0, 0.012, prof);
    for (const s of [1, -1]) C.plate(C.M.primary, C.vb - 0.11, C.vt + 0.03, s * (C.vw + 6), 8, 0.024, 0.02);
    C.plate(C.M.primary, C.vt + 0.022, C.vt + 0.045, 0, 2 * C.vw + 20, 0.024, 0.02);
    C.plate(C.M.primary, -0.18, C.vb - 0.1, 0, 2 * C.vw + 20, 0.02, 0.022);
  },
  antenna(C) { const [x, y, z] = C.at(120, 0.05, 0.03); add(C.g, cyl(0.004, 0.003, 0.22, C.M.metal, 5), x, y + 0.1, z, -0.25); add(C.g, cyl(0.014, 0.016, 0.02, C.M.dark, 10), x, y, z); },
  lamp(C) { const g2 = group(null); add(g2, rbox(0.03, 0.03, 0.05, 0.008, C.M.metal), 0, 0, 0); add(g2, cyl(0.011, 0.011, 0.006, C.M.accentBlue, 10), 0, 0, 0.026, Math.PI / 2); C.put(g2, -70, C.vt + 0.03, 0.04); },
  range(C) { const g2 = group(null); add(g2, rbox(0.028, 0.04, 0.08, 0.01, C.M.metal), 0, 0, 0); add(g2, cyl(0.01, 0.01, 0.012, C.M.visor, 10), 0, 0, 0.042, Math.PI / 2); C.put(g2, 70, 0.02, 0.05); },
  sensor(C) { const g2 = group(null); add(g2, rbox(0.03, 0.016, 0.014, 0.005, C.M.dark), 0, 0, 0); add(g2, rbox(0.018, 0.006, 0.004, 0.002, C.M.accentBlue), 0, 0, 0.008); C.put(g2, 0, C.vt + 0.06, 0.024, -0.5); },
  rebreather(C) { for (const s of [1, -1]) { const g2 = group(null); add(g2, cyl(0.024, 0.028, 0.06, C.M.metal, 14), 0, 0, 0, Math.PI / 2); add(g2, cyl(0.017, 0.017, 0.064, C.M.dark, 10), 0, 0, 0.003, Math.PI / 2); C.put(g2, s * 38, -0.12, 0.04, 0.3); } },
  bolts(C) { for (const s of [1, -1]) for (const y of [C.vb - 0.03, C.vt - 0.02]) C.put(cyl(0.006, 0.006, 0.008, C.M.metal, 6), s * (C.vw + 18), y, 0.04, Math.PI / 2); },
};

function helmet(o) {
  return (g, M) => {
    const C = ctx(g, M, o);
    inner(C);
    if (!o.bubble) visor(C); else EXTRA.bubble(C);
    CROWN[o.crown || 'smooth'](C);
    BROW[o.brow || 'flat'](C);
    cheeks(C);
    JAW[o.jaw || 'round'](C);
    for (const f of o.frame || []) {
      const [name, ...args] = Array.isArray(f) ? f : [f];
      FRAME[name](C, ...args);
    }
    EARS[o.ears || 'none'](C);
    for (const e of o.extra || []) EXTRA[e](C);
  };
}

const R = (frame, brow, jaw, cheek, crown, ears, extra = [], more = {}, desc) => ({ o: { frame, brow, jaw, cheek, crown, ears, extra, ...more }, desc });
const RECIPES = {
  // ---- from the user's armor concept sheets
  sentrymk: R(['cornerLow', 'chinStep'], 'bigpeak', 'round', 'vented', 'ridge', 'pods', [], { vw: 60 }, 'Peaked assault helmet with vented cheeks and ear discs.'),
  paragon: R(['cornerLow'], 'peak', 'round', 'layered', 'smooth', 'pods', [], { vw: 62, vt: 0.072 }, 'Smooth-crowned helmet with a wide sunk visor and layered cheeks.'),
  lighthouse: R(['browBridge', ['chinPeak', 0.03, 24], ['cornerLow', 0.05, 26]], 'flat', 'pointed', 'layered', 'smooth', 'pods', ['stripe', 'ribs', 'lampbar'], {}, 'Ribbed accent-striped helmet with a brow lamp and nose bridge.'),
  seal: R([], 'flat', 'none', 'plain', 'smooth', 'box', [], { bubble: true, vw: 70, vt: 0.08, vb: -0.02 }, 'Vacuum-sealed helmet with a full-face visor dome.'),
  breaker: R([['browV', 0.02, 30], ['chinPeak', 0.025, 22]], 'heavy', 'square', 'layered', 'smooth', 'none', ['darkcrown'], { vw: 46, vt: 0.045, vb: -0.012, seg: 10 }, 'Faceted close-combat helmet with a dark crown and narrow visor.'),
  overwatch: R(['cornerLow'], 'bigpeak', 'round', 'vented', 'smooth', 'pods', ['darkcrown', 'topblock'], { vw: 62 }, 'Dark-crowned helmet with a mounted top module.'),
  strider: R(['chinStep', ['cornerLow', 0.04, 22]], 'bigpeak', 'pointed', 'plain', 'split', 'none', ['stripe', 'lampbar'], { vw: 58, sz: 1.06 }, 'Swept, striped helmet with a forward peak and brow light.'),
  bulb: R([], 'flat', 'none', 'plain', 'armored', 'none', ['sideboxes'], { bubble: true, vw: 76, vt: 0.09, vb: -0.03, sx: 1.04 }, 'Pressurized pilot helmet with a bulbous visor and side modules.'),
  trooper: R(['cornerLow', 'chinStep'], 'flat', 'round', 'vented', 'smooth', 'pods', ['lampbar'], { vw: 60, sy: 1.02 }, 'Rounded drop-trooper helmet with ear discs.'),
  riptide: R([['cornerLow', 0.04, 24]], 'bigpeak', 'pointed', 'plain', 'smooth', 'none', ['stripe'], { vw: 56, sz: 1.05 }, 'Peaked helmet with a broad accent stripe.'),

  vanguard: R(['cornerLow', 'chinStep'], 'flat', 'round', 'plain', 'ridge', 'pods', [], {}, 'Standard assault helmet. Wide visor set deep inside the cheek and chin plates.'),
  rook: R([['browBridge'], ['cornerLow', 0.05, 30], 'taper'], 'heavy', 'square', 'layered', 'split', 'box', ['antenna'], { seg: 12 }, 'Faceted command helmet; a bridged brow splits the visor.'),
  nomad: R(['hood', ['cornerHigh', 0.03, 18]], 'peak', 'grille', 'plain', 'smooth', 'lights', ['range'], {}, 'Recon helmet with a hooded brow over a shaded visor.'),
  kestrel: R([['browV', 0.03, 26], ['chinPeak', 0.02, 22]], 'peak', 'pointed', 'plain', 'ridge', 'none', ['sensor'], { vw: 46, vt: 0.064, vb: -0.024, sz: 1.06 }, 'Jump-trooper helmet; brow and chin pinch the visor into a diamond.'),
  bulwark: R(['hood', ['chinStep', 0.03, 46], ['cornerLow', 0.05, 30]], 'heavy', 'heavy', 'layered', 'armored', 'box', ['rebreather', 'bolts'], { sx: 1.07, seg: 14 }, 'Heavy breacher helmet; thick plates leave a narrow armored view-port.'),
  harrier: R([['cornerHigh', 0.04, 28], ['chinPeak', 0.03, 30]], 'heavy', 'pointed', 'vented', 'split', 'pods', [], { vw: 62, vt: 0.066 }, 'Aggressive helm; angled brow plates sweep down over the visor.'),
  paladin: R(['browBridge', 'cornerLow'], 'flat', 'heavy', 'layered', 'armored', 'pods', ['bolts'], { vw: 55 }, 'Ceremonial guard helmet with a central nose bridge.'),
  lancer: R([['browV', 0.022, 30], ['cornerLow', 0.03, 18]], 'peak', 'pointed', 'plain', 'smooth', 'none', ['sensor'], { vw: 42, vt: 0.058, vb: -0.016, sz: 1.08 }, 'Interceptor helm with a narrow, swept visor.'),
  corsair: R([['chinStep', 0.03, 60], 'hood'], 'flat', 'grille', 'vented', 'ridge', 'box', [], {}, 'Boarding helmet; chin and hood squeeze the visor to a band.'),
  ranger: R([['cornerHigh', 0.025, 20], 'chinStep'], 'peak', 'round', 'plain', 'smooth', 'lights', ['range', 'lamp'], { vw: 64 }, 'Long-patrol helmet with rangefinder and lamp.'),
  reaper: R([['browV', 0.04, 34], ['chinPeak', 0.035, 34]], 'heavy', 'square', 'layered', 'split', 'none', [], { seg: 10 }, 'Faceted helmet; deep V-brow and chin spike.'),
  hoplite: R(['browBridge', ['cornerLow', 0.05, 28], 'taper'], 'peak', 'pointed', 'layered', 'ridge', 'pods', [], {}, 'Line-infantry helmet with nose bridge and cheek guards.'),
  centurion: R(['hood', ['cornerLow', 0.04, 22]], 'heavy', 'grille', 'layered', 'armored', 'box', ['bolts'], { vw: 50 }, 'Officer helmet with reinforced hood.'),
  gladius: R([['browV', 0.03, 22], ['cornerLow', 0.045, 26]], 'peak', 'pointed', 'vented', 'split', 'pods', [], { seg: 10 }, 'Faceted duelist helmet with angular visor cuts.'),
  basilisk: R(['taper', ['chinPeak', 0.028, 26], 'hood'], 'heavy', 'grille', 'plain', 'ridge', 'none', ['rebreather'], { sz: 1.06 }, 'Filtered helmet with a tapered, hooded visor.'),
  cyclops: R([['chinStep', 0.025, 52], ['cornerHigh', 0.03, 26]], 'flat', 'heavy', 'layered', 'armored', 'box', ['lamp'], { sx: 1.05, seg: 14 }, 'Blocky siege helmet; plates frame a low wide view-port.'),
  trident: R(['browBridge', ['chinPeak', 0.02, 20]], 'flat', 'round', 'vented', 'ridge', 'lights', ['antenna'], {}, 'Sensor helmet; bridge and chin divide the visor into two lobes.'),
  valkyrie: R([['cornerHigh', 0.035, 24], ['cornerLow', 0.035, 24]], 'peak', 'pointed', 'plain', 'split', 'pods', ['sensor'], { vw: 50 }, 'Honor-guard helmet; all four corners cut into a hexagon.'),
  ironclad: R(['hood', ['chinStep', 0.03, 50], 'taper'], 'heavy', 'heavy', 'layered', 'armored', 'box', ['bolts', 'rebreather'], { sx: 1.08, seg: 8 }, 'Armored-box helmet with a deeply sheltered view-port.'),
  outrider: R([['browV', 0.02, 40], 'cornerLow'], 'flat', 'grille', 'vented', 'smooth', 'lights', ['antenna'], {}, 'Scout helmet with a shallow V-brow.'),
  vigil: R(['chinStep'], 'heavy', 'square', 'layered', 'armored', 'none', ['lamp'], { vw: 84, vt: 0.05, vb: 0.0, seg: 12 }, 'Watch helmet with a thin panoramic band.'),
  frostbite: R(['hood', ['chinPeak', 0.025, 30]], 'peak', 'grille', 'layered', 'smooth', 'pods', ['rebreather'], { sy: 1.03 }, 'Cold-world helmet; hooded and sealed.'),
  sabre: R([['cornerHigh', 0.045, 30], ['cornerLow', 0.02, 14]], 'flat', 'pointed', 'vented', 'ridge', 'none', [], { vw: 54, sz: 1.06 }, 'Strike helmet; swept brow plates angle the visor.'),
  kodiak: R(['hood', ['chinStep', 0.02, 50]], 'heavy', 'heavy', 'plain', 'armored', 'pods', [], { sx: 1.1, sy: 0.97 }, 'Broad heavy helmet for big frames.'),
  marauder: R([['browV', 0.035, 30], ['cornerLow', 0.05, 30]], 'heavy', 'grille', 'vented', 'split', 'box', ['bolts'], { seg: 10 }, 'Faceted raider helmet with an aggressive V-brow.'),
  templar: R(['browBridge', ['chinPeak', 0.035, 14], 'taper'], 'flat', 'square', 'layered', 'ridge', 'none', ['bolts'], {}, 'Crusader helmet; bridge, chin and blinders divide the visor.'),
};

export const SPARTAN_HELMETS = Object.fromEntries(Object.entries(RECIPES).map(([id, r]) => [id, helmet(r.o)]));
export const SPARTAN_HELMET_DESC = Object.fromEntries(Object.entries(RECIPES).map(([id, r]) => [id, r.desc]));
