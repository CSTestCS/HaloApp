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

// visor/face styles — all sit recessed behind brow, cheeks and jaw
const FACE = {
  wrap(C) { C.plate(C.M.visor, C.vb - 0.012, C.vt + 0.012, 0, 2 * C.vw + 8, -0.012, 0.008); },
  faceplate(C) { C.plate(C.M.dark, C.vb - 0.01, C.vt + 0.01, 0, 2 * C.vw + 8, -0.006, 0.012); },
  slit(C) {
    FACE.faceplate(C);
    const m = (C.vt + C.vb) / 2;
    C.plate(C.M.visor, m - 0.013, m + 0.013, 0, 2 * C.vw * 0.85, 0.0, 0.008);
  },
  tee(C) {
    FACE.slit(C);
    const m = (C.vt + C.vb) / 2;
    C.plate(C.M.visor, C.vb - 0.008, m, 0, 11, 0.0, 0.008);
  },
  cross(C) {
    FACE.slit(C);
    C.plate(C.M.visor, C.vb - 0.008, C.vt + 0.008, 0, 10, 0.001, 0.008);
  },
  lenses(C, list, r) {
    FACE.faceplate(C);
    for (const [phi, y] of list) {
      const grp = group(null);
      add(grp, cyl(r + 0.008, r + 0.01, 0.016, C.M.metal, 20), 0, 0, 0, Math.PI / 2);
      add(grp, cyl(r, r, 0.012, C.M.visor, 20), 0, 0, 0.004, Math.PI / 2);
      C.put(grp, phi, y, 0.0);
    }
  },
  twin(C) { const m = (C.vt + C.vb) / 2; FACE.lenses(C, [[-19, m], [19, m]], 0.024); },
  mono(C) { FACE.lenses(C, [[0, (C.vt + C.vb) / 2]], 0.036); },
  tri(C) { const m = (C.vt + C.vb) / 2; FACE.lenses(C, [[0, m + 0.02], [-17, m - 0.012], [17, m - 0.012]], 0.017); },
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
    (FACE[o.face || 'wrap'])(C);
    CROWN[o.crown || 'smooth'](C);
    BROW[o.brow || 'flat'](C);
    cheeks(C);
    JAW[o.jaw || 'round'](C);
    EARS[o.ears || 'none'](C);
    for (const e of o.extra || []) EXTRA[e](C);
  };
}

const R = (face, brow, jaw, cheek, crown, ears, extra = [], more = {}, desc) => ({ o: { face, brow, jaw, cheek, crown, ears, extra, ...more }, desc });
const RECIPES = {
  vanguard: R('wrap', 'flat', 'round', 'plain', 'ridge', 'pods', [], {}, 'Standard assault helmet. Wide visor set deep behind a sculpted brow.'),
  rook: R('slit', 'heavy', 'square', 'layered', 'split', 'box', ['antenna'], { seg: 12 }, 'Faceted command helmet with a recessed slit visor and comms mast.'),
  nomad: R('twin', 'peak', 'grille', 'plain', 'smooth', 'lights', ['range'], {}, 'Recon helmet with twin optics under a peaked brow.'),
  kestrel: R('wrap', 'peak', 'pointed', 'plain', 'ridge', 'none', ['sensor'], { vw: 45, vt: 0.06, vb: -0.02, sz: 1.06 }, 'Narrow-visor jump-trooper helmet with a pointed jaw.'),
  bulwark: R('slit', 'heavy', 'heavy', 'layered', 'armored', 'box', ['rebreather', 'bolts'], { sx: 1.07, seg: 14 }, 'Heavy breacher helmet with double-layer plating.'),
  harrier: R('wrap', 'heavy', 'pointed', 'vented', 'split', 'pods', [], { vw: 62, vt: 0.066 }, 'Aggressive vanguard helm with a heavy brow and wide visor.'),
  paladin: R('wrap', 'flat', 'heavy', 'layered', 'armored', 'pods', ['bolts'], { vw: 55 }, 'Ceremonial guard helmet with layered cheek armor.'),
  lancer: R('wrap', 'peak', 'pointed', 'plain', 'smooth', 'none', ['sensor'], { vw: 40, vt: 0.055, vb: -0.015, sz: 1.08 }, 'Interceptor helm with a narrow sunk visor.'),
  corsair: R('slit', 'flat', 'grille', 'vented', 'ridge', 'box', [], {}, 'Boarding helmet with a slit visor and filtered mouth grille.'),
  ranger: R('wrap', 'peak', 'round', 'plain', 'smooth', 'lights', ['range', 'lamp'], { vw: 64 }, 'Long-patrol helmet with rangefinder and lamp.'),
  reaper: R('tee', 'heavy', 'square', 'layered', 'split', 'none', [], { seg: 10 }, 'Faceted assault helmet with a T-shaped visor.'),
  hoplite: R('tee', 'peak', 'pointed', 'layered', 'ridge', 'pods', [], {}, 'Line-infantry helmet with a T-visor and peaked brow.'),
  centurion: R('wrap', 'heavy', 'grille', 'layered', 'armored', 'box', ['bolts'], { vw: 50 }, 'Officer helmet with reinforced crown and mouth grille.'),
  gladius: R('slit', 'peak', 'pointed', 'vented', 'split', 'pods', [], { seg: 10 }, 'Faceted duelist helmet with a narrow slit.'),
  basilisk: R('mono', 'heavy', 'grille', 'plain', 'ridge', 'none', ['rebreather'], { sz: 1.06 }, 'Single-optic helmet with twin filters.'),
  cyclops: R('mono', 'flat', 'heavy', 'layered', 'armored', 'box', ['lamp'], { sx: 1.05, seg: 14 }, 'Blocky siege helmet with one large optic.'),
  trident: R('tri', 'flat', 'round', 'vented', 'ridge', 'lights', ['antenna'], {}, 'Tri-optic sensor helmet.'),
  valkyrie: R('wrap', 'peak', 'pointed', 'plain', 'split', 'pods', ['sensor'], { vw: 48 }, 'Honor-guard helmet with a swept profile.'),
  ironclad: R('slit', 'heavy', 'heavy', 'layered', 'armored', 'box', ['bolts', 'rebreather'], { sx: 1.08, seg: 8 }, 'Armored-box breaching helmet.'),
  outrider: R('twin', 'flat', 'grille', 'vented', 'smooth', 'lights', ['antenna'], {}, 'Twin-lens scout helmet with comms mast.'),
  vigil: R('wrap', 'heavy', 'square', 'layered', 'armored', 'none', ['lamp'], { vw: 84, vt: 0.05, vb: 0.0, seg: 12 }, 'Watch helmet with a thin panoramic visor band.'),
  frostbite: R('wrap', 'peak', 'grille', 'layered', 'smooth', 'pods', ['rebreather'], { sy: 1.03 }, 'Cold-world helmet with sealed filters.'),
  sabre: R('wrap', 'flat', 'pointed', 'vented', 'ridge', 'none', [], { vw: 52, sz: 1.06 }, 'Sleek strike helmet.'),
  kodiak: R('slit', 'heavy', 'heavy', 'plain', 'armored', 'pods', [], { sx: 1.1, sy: 0.97 }, 'Broad heavy helmet for big frames.'),
  marauder: R('wrap', 'heavy', 'grille', 'vented', 'split', 'box', ['bolts'], { seg: 10 }, 'Faceted raider helmet with a vented grille.'),
  templar: R('cross', 'flat', 'square', 'layered', 'ridge', 'none', ['bolts'], {}, 'Cross-visor crusader helmet.'),
};

export const SPARTAN_HELMETS = Object.fromEntries(Object.entries(RECIPES).map(([id, r]) => [id, helmet(r.o)]));
export const SPARTAN_HELMET_DESC = Object.fromEntries(Object.entries(RECIPES).map(([id, r]) => [id, r.desc]));
