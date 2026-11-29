// Hard-surface Spartan helmets built from bent, chamfered panels.
// Every helmet is a smooth under-shell with raised armor panels on top:
// brow, crown ridge, side crown plates, cheek plates with inset vents, a chin
// guard, rear plate and ear discs. The recessed visor shows only through the
// gap these panels leave, so its outline is defined by the armor around it.
import { add, group, limb, shell, cyl, torus, rbox, sph } from './parts.js';
import { panel, profileFn } from './panel.js';
import { addModel, hasModel } from './models.js';

const D = Math.PI / 180;
const OP = [[0.112, -0.165], [0.136, -0.115], [0.149, -0.045], [0.153, 0.025], [0.148, 0.085], [0.128, 0.14], [0.088, 0.178], [0.035, 0.194], [0.0, 0.197]];
const R = profileFn(OP);
const strip = (y0, y1, d, n = 8) => Array.from({ length: n + 1 }, (_, i) => { const y = y0 + ((y1 - y0) * i) / n; return [Math.max(0.004, R(y) + d), y]; });
const mirror = (pts) => pts.map(([u, v]) => [-u, v]).reverse();

function H(g, M, o, id) {
  const root = add(g, group(null), 0, 0, -0.005, 0, 0, 0, [o.sx || 1, o.sy || 1, (o.sz || 1) * 1.1]);
  const P = (outline, mat, opt = {}) => add(root, panel(outline, mat, { r: R, key: `${id}:${opt.k || ''}`, depth: 0.014, bevel: 0.0045, maxEdge: 0.024, ...opt }));
  const vt = o.vt ?? 0.068, vb = o.vb ?? -0.032;
  const W = (o.vw ?? 56) * D * 0.152;          // visor half-width as arc length
  const cw = o.cornerW ?? 0.03, ch = o.cornerH ?? 0.03;

  // ---- core: dark inner head, neck seal, recessed visor, smooth under-shell
  add(root, limb(strip(-0.16, 0.19, -0.022, 12), M.dark, 28));
  add(root, torus(0.1, 0.018, M.dark, Math.PI * 2, 8, 24), 0, -0.168, -0.005, Math.PI / 2);
  if (o.bubble) {
    const prof = Array.from({ length: 9 }, (_, i) => { const t = i / 8, y = vb - 0.09 + (vt + 0.03 - vb + 0.09) * t; return [R(y) + 0.006 + Math.sin(t * Math.PI) * 0.028, y]; });
    add(root, shell(prof, 0.012, -(W / 0.152 + 6 * D), 2 * (W / 0.152 + 6 * D), M.visor, 40));
  } else {
    add(root, shell(strip(vb - 0.03, vt + 0.03, -0.016), 0.008, -(W / 0.15 + 8 * D), 2 * (W / 0.15 + 8 * D), M.visor, 40));
  }
  const open = (W / 0.15) + 4 * D;
  add(root, shell(strip(vt + 0.004, 0.197, -0.007), 0.02, 0, Math.PI * 2, M.primary, 48));
  add(root, shell(strip(-0.165, vt + 0.006, -0.007), 0.02, open, Math.PI * 2 - 2 * open, M.primary, 48));

  // ---- brow: lower edge shapes the top of the visor
  const be = o.browEdge || [[1, 0], [0, 0]];                // [fraction of W, dv] from the side to the centre
  const lower = be.map(([f, dv]) => [-W * f, vt + dv]);
  const lowerFull = [...lower, ...mirror(lower).slice(1)];
  const We = W + 0.03, top = vt + (o.browH ?? 0.05);
  const brow = [[-We, vt - 0.018], ...lowerFull.map(([u, v]) => [u, v]), [We, vt - 0.018], [We + 0.012, vt + 0.028], [W * 0.55, top], [-W * 0.55, top], [-We - 0.012, vt + 0.028]];
  const peak = o.peak || 0;
  P(brow, M.primary, { k: 'brow', depth: 0.02, lift: peak ? (u, v) => peak * Math.max(0, Math.min(1, (top - v) / (top - vt + 0.02))) ** 1.4 : null });
  // brow seam line
  P([[-W * 0.5, top + 0.004], [W * 0.5, top + 0.004], [W * 0.46, top + 0.009], [-W * 0.46, top + 0.009]], M.dark, { k: 'browseam', depth: 0.004, bevel: 0.0015, d: 0.008 });

  // ---- crown: centre ridge (front + back) and side plates
  const ridgeMat = o.stripe ? M.secondary : M.primary;
  const rw = o.ridgeW ?? 0.03;
  P([[-rw, top + 0.016], [rw, top + 0.016], [rw * 0.8, 0.186], [-rw * 0.8, 0.186]], ridgeMat, { k: 'ridgeF' + rw, depth: 0.016 });
  P([[-rw, 0.02], [rw, 0.02], [rw * 0.8, 0.186], [-rw * 0.8, 0.186]], ridgeMat, { k: 'ridgeB' + rw, depth: 0.016, phi0: Math.PI });
  for (const s of [1, -1]) {
    const side = [[0.0, top + 0.012], [0.11, top + 0.012], [0.14, 0.11], [0.12, 0.165], [0.0, 0.17]];
    P(s > 0 ? side : mirror(side), M.primary, { k: 'crownS' + s, depth: 0.014, phi0: s * (rw / 0.14 + 7 * D) });
    if (o.ribs) for (let i = 0; i < 3; i++) P([[0.012 + i * 0.03, top + 0.02], [0.03 + i * 0.03, top + 0.02], [0.045 + i * 0.03, 0.16], [0.027 + i * 0.03, 0.16]].map(([u, v]) => [u * s, v]), M.secondary, { k: `rib${s}${i}`, depth: 0.006, d: 0.013, phi0: s * (rw / 0.14 + 7 * D), bevel: 0.002 });
  }
  if (o.darkTop) P([[-0.1, 0.13], [0.1, 0.13], [0.07, 0.19], [-0.07, 0.19]], M.dark, { k: 'darkTop', depth: 0.022, d: 0.004 });

  // ---- cheeks: inner edge frames the visor sides, diagonal cut at the lower corner
  for (const s of [1, -1]) {
    const c = [[W + 0.004, vt - 0.02], [W + 0.004, vb + ch], [W - cw, vb - 0.004], [W - cw, vb - 0.03], [W + 0.06, -0.145], [W + 0.15, -0.12], [W + 0.19, -0.06], [W + 0.19, vt - 0.02]];
    P(s > 0 ? c : mirror(c), M.primary, { k: 'cheek' + s + W + cw + ch, depth: 0.022 });
    if (o.layered) {
      const l = [[W + 0.03, vt - 0.03], [W + 0.03, vb - 0.01], [W + 0.07, -0.11], [W + 0.13, -0.1], [W + 0.13, vt - 0.03]];
      P(s > 0 ? l : mirror(l), M.secondary, { k: 'cheekL' + s + W, depth: 0.012, d: 0.02 });
    }
    if (o.vents !== false) {
      const vx = W + 0.045, vy = vb - 0.045;
      P([[vx, vy], [vx + 0.06, vy], [vx + 0.06, vy + 0.032], [vx, vy + 0.032]].map(([u, v]) => [u * s, v]), M.dark, { k: 'vent' + s + W, depth: 0.006, d: 0.016, bevel: 0.002 });
      for (let i = 0; i < 3; i++) P([[vx + 0.006, vy + 0.005 + i * 0.009], [vx + 0.054, vy + 0.005 + i * 0.009], [vx + 0.054, vy + 0.009 + i * 0.009], [vx + 0.006, vy + 0.009 + i * 0.009]].map(([u, v]) => [u * s, v]), M.metal, { k: `slat${s}${i}${W}`, depth: 0.006, d: 0.02, bevel: 0.0015 });
    }
  }

  // ---- chin guard: top edge closes the visor from below
  const ce = o.chinEdge || [[1, 0], [0, 0]];
  const cTop = ce.map(([f, dv]) => [-(W - cw) * f, vb + dv]);
  const chin = [...cTop, ...mirror(cTop).slice(1), [W - cw, vb - 0.03], [0.05, -0.168], [-0.05, -0.168], [-(W - cw), vb - 0.03]];
  P(chin, M.primary, { k: 'chin' + W + cw + JSON.stringify(ce), depth: 0.024, lift: o.chinOut ? (u, v) => o.chinOut * Math.max(0, (-0.06 - v) / 0.1) : null });
  // mouth vent
  P([[-0.03, -0.11], [0.03, -0.11], [0.026, -0.075], [-0.026, -0.075]], M.dark, { k: 'mouth', depth: 0.006, d: 0.024, bevel: 0.002 });
  for (let i = 0; i < 3; i++) P([[-0.022, -0.104 + i * 0.01], [0.022, -0.104 + i * 0.01], [0.022, -0.1 + i * 0.01], [-0.022, -0.1 + i * 0.01]], M.metal, { k: 'mslat' + i, depth: 0.006, d: 0.028, bevel: 0.0015 });

  // ---- rear plate with a slot
  P([[-0.11, -0.13], [0.11, -0.13], [0.13, -0.02], [0.1, 0.06], [-0.1, 0.06], [-0.13, -0.02]], M.primary, { k: 'rear', depth: 0.02, phi0: Math.PI });
  P([[-0.035, -0.04], [0.035, -0.04], [0.035, -0.02], [-0.035, -0.02]], M.dark, { k: 'rearslot', depth: 0.006, d: 0.02, phi0: Math.PI, bevel: 0.002 });

  // ---- ear discs
  if (o.ears !== false) for (const s of [1, -1]) {
    const e = add(root, group(null), s * (R(-0.02) + 0.02), -0.02, -0.01, 0, 0, s * Math.PI / 2);
    add(e, cyl(0.042, 0.047, 0.02, M.primary, 32), 0, 0, 0);
    add(e, torus(0.037, 0.006, M.primary, Math.PI * 2, 8, 32), 0, 0.011, 0, Math.PI / 2);
    add(e, cyl(0.03, 0.03, 0.004, M.dark, 28), 0, 0.0115, 0);
    add(e, cyl(0.02, 0.022, 0.008, o.earMetal ? M.metal : M.secondary, 24), 0, 0.016, 0);
    add(e, cyl(0.008, 0.008, 0.004, M.dark, 12), 0, 0.0215, 0);
  }

  // ---- accents
  if (o.lamp) add(root, rbox(0.04, 0.008, 0.01, 0.003, M.accentWhite), 0, top - 0.012, R(top - 0.012) + 0.02, -0.4);
  if (o.topBlock) {
    add(root, rbox(0.075, 0.045, 0.15, 0.012, M.dark), 0, 0.205, -0.01);
    add(root, rbox(0.08, 0.03, 0.04, 0.008, M.dark), 0, 0.19, 0.09, 0.5);
  }
  if (o.sideBoxes) for (const s of [1, -1]) {
    add(root, rbox(0.03, 0.06, 0.08, 0.01, M.secondary), s * (R(-0.05) + 0.022), -0.05, 0.02, 0, s * 0.1, 0);
    add(root, rbox(0.028, 0.045, 0.06, 0.01, M.secondary), s * (R(0.04) + 0.02), 0.04, -0.04, 0, s * 0.2, 0);
  }
}

const RECIPES = {
  sentrymk: { vw: 56, peak: 0.05, browEdge: [[1, 0], [0.3, 0], [0, -0.006]], cornerW: 0.035, cornerH: 0.035, desc: 'Peaked assault helmet with vented cheeks and ear discs.' },
  paragon: { vw: 60, vt: 0.072, peak: 0.03, layered: true, chinEdge: [[1, 0], [0.4, 0.008], [0, 0.008]], desc: 'Wide sunk visor framed by layered cheek plates.' },
  lighthouse: { vw: 54, stripe: true, ribs: true, lamp: true, earMetal: true, browEdge: [[1, 0], [0.16, 0], [0.12, -0.035], [0, -0.035]], chinEdge: [[1, 0], [0.4, 0], [0, 0.03]], cornerW: 0.04, cornerH: 0.045, desc: 'Ribbed, striped helmet with a brow lamp and nose bridge.' },
  seal: { vw: 68, vt: 0.08, vb: -0.02, bubble: true, vents: false, cornerW: 0.0, cornerH: 0.0, ears: true, desc: 'Vacuum-sealed helmet with a full-face visor dome.' },
  breaker: { vw: 46, vt: 0.046, vb: -0.012, darkTop: true, browEdge: [[1, 0], [0, -0.02]], chinEdge: [[1, 0], [0, 0.02]], cornerW: 0.02, cornerH: 0.015, ears: false, desc: 'Close-combat helmet with a dark crown and pinched visor.' },
  overwatch: { vw: 58, peak: 0.06, darkTop: true, topBlock: true, cornerW: 0.035, cornerH: 0.035, desc: 'Peaked, dark-crowned helmet carrying a top module.' },
  strider: { vw: 56, sz: 1.05, peak: 0.055, stripe: true, lamp: true, ridgeW: 0.042, chinEdge: [[1, 0], [0.5, 0.012], [0, 0.012]], ears: false, desc: 'Swept helmet with a broad stripe, forward peak and brow light.' },
  bulb: { vw: 74, vt: 0.09, vb: -0.03, sx: 1.04, bubble: true, vents: false, sideBoxes: true, cornerW: 0, cornerH: 0, ears: false, darkTop: true, desc: 'Pressurized pilot helmet with a bulbous visor and side modules.' },
  trooper: { vw: 58, sy: 1.02, lamp: true, earMetal: true, browEdge: [[1, 0], [0.5, -0.006], [0, -0.006]], cornerW: 0.04, cornerH: 0.04, desc: 'Rounded drop-trooper helmet with steel ear discs.' },
  riptide: { vw: 54, sz: 1.05, peak: 0.065, stripe: true, ridgeW: 0.05, ears: false, cornerW: 0.04, cornerH: 0.04, desc: 'Peaked helmet with a wide accent stripe.' },
};

export const HS_HELMETS = Object.fromEntries(Object.entries(RECIPES).map(([id, o]) => [id, (g, M) => (hasModel('helm_' + id) ? addModel(g, 'helm_' + id, M) : H(g, M, o, id))]));
export const HS_HELMET_DESC = Object.fromEntries(Object.entries(RECIPES).map(([id, o]) => [id, o.desc]));
