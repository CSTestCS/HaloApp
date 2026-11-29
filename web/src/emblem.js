// Draws two-layer emblems (background shape + foreground glyph) onto a canvas.

function poly(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

function reg(ctx, n, r, off) { const p = []; for (let i = 0; i < n; i++) { const a = off + (i * Math.PI * 2) / n; p.push([64 + Math.cos(a) * r, 64 + Math.sin(a) * r]); } poly(ctx, p); }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function cut(c, fn) { c.globalCompositeOperation = 'destination-out'; fn(); c.globalCompositeOperation = 'source-over'; }

function star(ctx, cx, cy, r1, r2, n) {
  const pts = [];
  for (let i = 0; i < n * 2; i++) {
    const r = i % 2 ? r2 : r1;
    const a = -Math.PI / 2 + (i * Math.PI) / n;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  poly(ctx, pts);
}

const BG = {
  none() {},
  circle(c) { c.beginPath(); c.arc(64, 64, 58, 0, Math.PI * 2); c.fill(); },
  shield(c) {
    c.beginPath(); c.moveTo(14, 12); c.lineTo(114, 12); c.lineTo(114, 60);
    c.quadraticCurveTo(110, 100, 64, 122); c.quadraticCurveTo(18, 100, 14, 60); c.closePath(); c.fill();
  },
  hex(c) {
    const p = []; for (let i = 0; i < 6; i++) { const a = Math.PI / 6 + (i * Math.PI) / 3; p.push([64 + Math.cos(a) * 60, 64 + Math.sin(a) * 60]); }
    poly(c, p); c.fill();
  },
  diamond(c) { poly(c, [[64, 4], [124, 64], [64, 124], [4, 64]]); c.fill(); },
  square(c) { c.fillRect(10, 10, 108, 108); },
  burst(c) { star(c, 64, 64, 62, 40, 12); c.fill(); },
  ring(c) { c.beginPath(); c.arc(64, 64, 58, 0, Math.PI * 2); c.arc(64, 64, 44, 0, Math.PI * 2, true); c.fill(); },
  octagon(c) { reg(c, 8, 60, Math.PI / 8); c.fill(); },
  triangle(c) { poly(c, [[64, 6], [122, 112], [6, 112]]); c.fill(); },
  invtri(c) { poly(c, [[6, 16], [122, 16], [64, 122]]); c.fill(); },
  pentagon(c) { reg(c, 5, 60, -Math.PI / 2); c.fill(); },
  star4(c) { star(c, 64, 64, 62, 22, 4); c.fill(); },
  star6(c) { star(c, 64, 64, 62, 36, 6); c.fill(); },
  cross(c) { c.fillRect(44, 6, 40, 116); c.fillRect(6, 44, 116, 40); },
  rsquare(c) { rr(c, 10, 10, 108, 108, 24); c.fill(); },
  oval(c) { c.beginPath(); c.ellipse(64, 64, 44, 60, 0, 0, Math.PI * 2); c.fill(); },
  dring(c) { c.beginPath(); c.arc(64, 64, 60, 0, 7); c.arc(64, 64, 50, 0, 7, true); c.fill(); c.beginPath(); c.arc(64, 64, 44, 0, 7); c.arc(64, 64, 36, 0, 7, true); c.fill(); },
  banner(c) { poly(c, [[16, 6], [112, 6], [112, 122], [64, 96], [16, 122]]); c.fill(); },
  chevbg(c) { poly(c, [[6, 10], [64, 50], [122, 10], [122, 78], [64, 120], [6, 78]]); c.fill(); },
  gear(c) { c.beginPath(); for (let i = 0; i < 24; i++) { const a = (i / 24) * Math.PI * 2; const r = i % 2 ? 50 : 62; c.lineTo(64 + Math.cos(a) * r, 64 + Math.sin(a) * r); } c.closePath(); c.fill(); },
  heater(c) { c.beginPath(); c.moveTo(10, 8); c.lineTo(118, 8); c.lineTo(118, 50); c.bezierCurveTo(118, 90, 90, 110, 64, 124); c.bezierCurveTo(38, 110, 10, 90, 10, 50); c.closePath(); c.fill(); },
  kite(c) { poly(c, [[64, 4], [116, 40], [64, 124], [12, 40]]); c.fill(); },
  wreath(c) { for (let i = 0; i < 18; i++) { const a = (i / 18) * Math.PI * 2; c.save(); c.translate(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50); c.rotate(a + 0.8); c.beginPath(); c.ellipse(0, 0, 14, 6, 0, 0, 7); c.fill(); c.restore(); } },
  flag(c) { c.beginPath(); c.moveTo(8, 14); c.quadraticCurveTo(64, -6, 120, 14); c.lineTo(120, 104); c.quadraticCurveTo(64, 84, 8, 104); c.closePath(); c.fill(); },
  split(c) { c.beginPath(); c.arc(64, 64, 58, Math.PI / 2, Math.PI * 1.5); c.fill(); c.globalAlpha = 0.55; c.beginPath(); c.arc(64, 64, 58, -Math.PI / 2, Math.PI / 2); c.fill(); c.globalAlpha = 1; },
  crescent(c) { c.beginPath(); c.arc(64, 64, 60, 0, 7); c.arc(84, 52, 50, 0, 7, true); c.fill('evenodd'); },
  badge(c) { c.beginPath(); for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2; c.arc(64 + Math.cos(a) * 50, 64 + Math.sin(a) * 50, 12, 0, 7); } c.fill(); c.beginPath(); c.arc(64, 64, 52, 0, 7); c.fill(); },
};

const FG = {
  none() {},
  chevron(c) {
    poly(c, [[24, 40], [64, 66], [104, 40], [104, 60], [64, 86], [24, 60]]); c.fill();
    poly(c, [[34, 76], [64, 95], [94, 76], [94, 88], [64, 107], [34, 88]]); c.fill();
  },
  star(c) { star(c, 64, 66, 46, 19, 5); c.fill(); },
  bolt(c) { poly(c, [[72, 14], [34, 70], [60, 70], [50, 114], [94, 52], [68, 52], [80, 14]]); c.fill(); },
  crosshair(c) {
    c.lineWidth = 9; c.beginPath(); c.arc(64, 64, 34, 0, Math.PI * 2); c.stroke();
    c.fillRect(59, 14, 10, 32); c.fillRect(59, 82, 10, 32); c.fillRect(14, 59, 32, 10); c.fillRect(82, 59, 32, 10);
    c.beginPath(); c.arc(64, 64, 6, 0, Math.PI * 2); c.fill();
  },
  wings(c) {
    for (const s of [-1, 1]) {
      c.save(); c.translate(64, 60); c.scale(s, 1);
      poly(c, [[6, 0], [56, -26], [50, -12], [60, -10], [46, 4], [52, 8], [34, 16], [8, 14]]); c.fill();
      c.restore();
    }
    c.beginPath(); c.arc(64, 66, 10, 0, Math.PI * 2); c.fill();
  },
  flame(c) {
    c.beginPath(); c.moveTo(64, 10);
    c.bezierCurveTo(86, 40, 100, 58, 94, 84); c.bezierCurveTo(90, 106, 76, 116, 64, 116);
    c.bezierCurveTo(46, 116, 32, 102, 34, 82); c.bezierCurveTo(36, 66, 48, 60, 50, 44);
    c.bezierCurveTo(58, 54, 60, 62, 60, 70); c.bezierCurveTo(70, 56, 70, 32, 64, 10); c.fill();
  },
  fang(c) {
    poly(c, [[20, 28], [108, 28], [100, 44], [84, 44], [72, 112], [64, 58], [56, 112], [44, 44], [28, 44]]); c.fill();
  },
  eye(c) {
    c.beginPath(); c.moveTo(10, 64); c.quadraticCurveTo(64, 10, 118, 64); c.quadraticCurveTo(64, 118, 10, 64); c.closePath(); c.fill();
    c.globalCompositeOperation = 'destination-out';
    c.beginPath(); c.arc(64, 64, 22, 0, Math.PI * 2); c.fill();
    c.globalCompositeOperation = 'source-over';
    c.beginPath(); c.arc(64, 64, 11, 0, Math.PI * 2); c.fill();
  },
  crown(c) { poly(c, [[16, 96], [16, 40], [40, 64], [64, 26], [88, 64], [112, 40], [112, 96]]); c.fill(); c.fillRect(16, 102, 96, 12); },
  spear(c) { poly(c, [[64, 8], [92, 64], [72, 58], [72, 120], [56, 120], [56, 58], [36, 64]]); c.fill(); },
  atom(c) {
    c.lineWidth = 7;
    for (let i = 0; i < 3; i++) {
      c.save(); c.translate(64, 64); c.rotate((i * Math.PI) / 3);
      c.beginPath(); c.ellipse(0, 0, 52, 18, 0, 0, Math.PI * 2); c.stroke(); c.restore();
    }
    c.beginPath(); c.arc(64, 64, 10, 0, Math.PI * 2); c.fill();
  },
  skull(c) {
    c.beginPath(); c.arc(64, 54, 40, Math.PI, 0); c.lineTo(104, 74); c.quadraticCurveTo(100, 88, 86, 90); c.lineTo(86, 110); c.lineTo(42, 110); c.lineTo(42, 90); c.quadraticCurveTo(28, 88, 24, 74); c.closePath(); c.fill();
    cut(c, () => { c.beginPath(); c.ellipse(48, 64, 12, 14, 0, 0, 7); c.ellipse(80, 64, 12, 14, 0, 0, 7); c.fill(); poly(c, [[64, 76], [70, 88], [58, 88]]); c.fill(); for (let i = 0; i < 4; i++) c.fillRect(48 + i * 10, 96, 3, 14); });
  },
  swords(c) { for (const s of [1, -1]) { c.save(); c.translate(64, 64); c.rotate(s * Math.PI / 4); poly(c, [[-5, -56], [0, -64], [5, -56], [5, 26], [-5, 26]]); c.fill(); c.fillRect(-18, 26, 36, 7); c.fillRect(-4, 33, 8, 22); c.restore(); } },
  anchor(c) { c.lineWidth = 10; c.beginPath(); c.arc(64, 22, 10, 0, 7); c.stroke(); c.fillRect(59, 30, 10, 80); c.fillRect(36, 44, 56, 9); c.beginPath(); c.arc(64, 72, 42, 0.2, Math.PI - 0.2); c.stroke(); poly(c, [[20, 74], [14, 60], [30, 64]]); c.fill(); poly(c, [[108, 74], [114, 60], [98, 64]]); c.fill(); },
  heart(c) { c.beginPath(); c.moveTo(64, 112); c.bezierCurveTo(10, 72, 14, 20, 64, 40); c.bezierCurveTo(114, 20, 118, 72, 64, 112); c.fill(); },
  moon(c) { c.beginPath(); c.arc(60, 64, 50, 0, 7); c.fill(); cut(c, () => { c.beginPath(); c.arc(84, 52, 42, 0, 7); c.fill(); }); },
  sun(c) { c.beginPath(); c.arc(64, 64, 26, 0, 7); c.fill(); for (let i = 0; i < 12; i++) { c.save(); c.translate(64, 64); c.rotate(i * Math.PI / 6); poly(c, [[-6, -34], [0, -58], [6, -34]]); c.fill(); c.restore(); } },
  paw(c) { c.beginPath(); c.ellipse(64, 82, 28, 24, 0, 0, 7); c.fill(); for (const [x, y] of [[30, 50], [50, 32], [78, 32], [98, 50]]) { c.beginPath(); c.ellipse(x, y, 11, 14, 0, 0, 7); c.fill(); } },
  claws(c) { for (let i = 0; i < 3; i++) { c.save(); c.translate(36 + i * 28, 64); c.rotate(0.3); poly(c, [[0, -56], [8, -20], [6, 40], [0, 58], [-6, 40], [-8, -20]]); c.fill(); c.restore(); } },
  trident(c) { c.fillRect(59, 40, 10, 84); poly(c, [[64, 4], [72, 30], [56, 30]]); c.fill(); c.lineWidth = 9; c.beginPath(); c.moveTo(28, 14); c.quadraticCurveTo(28, 52, 64, 52); c.quadraticCurveTo(100, 52, 100, 14); c.stroke(); },
  hammer(c) { rr(c, 26, 14, 76, 34, 6); c.fill(); c.fillRect(57, 46, 14, 76); },
  compass(c) { star(c, 64, 64, 62, 14, 4); c.fill(); c.save(); c.translate(64, 64); c.rotate(Math.PI / 4); c.translate(-64, -64); star(c, 64, 64, 40, 10, 4); c.fill(); c.restore(); },
  feather(c) { c.beginPath(); c.moveTo(96, 8); c.bezierCurveTo(40, 20, 20, 70, 34, 104); c.lineTo(20, 122); c.lineTo(40, 108); c.bezierCurveTo(80, 100, 110, 50, 96, 8); c.fill(); },
  hourglass(c) { c.fillRect(24, 8, 80, 10); c.fillRect(24, 110, 80, 10); poly(c, [[32, 18], [96, 18], [70, 64], [96, 110], [32, 110], [58, 64]]); c.fill(); },
  infinity(c) { c.lineWidth = 14; c.beginPath(); c.moveTo(64, 64); c.bezierCurveTo(84, 30, 120, 40, 120, 64); c.bezierCurveTo(120, 88, 84, 98, 64, 64); c.bezierCurveTo(44, 30, 8, 40, 8, 64); c.bezierCurveTo(8, 88, 44, 98, 64, 64); c.stroke(); },
  shuriken(c) { star(c, 64, 64, 60, 16, 4); c.fill(); cut(c, () => { c.beginPath(); c.arc(64, 64, 9, 0, 7); c.fill(); }); },
  snowflake(c) { c.lineWidth = 8; for (let i = 0; i < 6; i++) { c.save(); c.translate(64, 64); c.rotate(i * Math.PI / 3); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -56); c.moveTo(0, -34); c.lineTo(-14, -48); c.moveTo(0, -34); c.lineTo(14, -48); c.stroke(); c.restore(); } },
  leaf(c) { c.beginPath(); c.moveTo(64, 6); c.bezierCurveTo(120, 40, 110, 100, 64, 118); c.bezierCurveTo(18, 100, 8, 40, 64, 6); c.fill(); cut(c, () => c.fillRect(62, 20, 4, 96)); },
  gem(c) { poly(c, [[30, 20], [98, 20], [120, 50], [64, 120], [8, 50]]); c.fill(); cut(c, () => { c.lineWidth = 4; c.beginPath(); c.moveTo(8, 50); c.lineTo(120, 50); c.moveTo(44, 50); c.lineTo(64, 118); c.lineTo(84, 50); c.stroke(); }); },
  arrows(c) { for (const s of [1, -1]) { c.save(); c.translate(64, 64); c.rotate(s * 0.5); c.fillRect(-4, -40, 8, 96); poly(c, [[0, -62], [14, -36], [-14, -36]]); c.fill(); c.restore(); } },
  tower(c) { c.fillRect(34, 40, 60, 80); for (let i = 0; i < 4; i++) c.fillRect(30 + i * 19, 18, 12, 24); c.fillRect(30, 34, 68, 10); cut(c, () => { c.beginPath(); c.arc(64, 120, 14, Math.PI, 0); c.fill(); c.fillRect(56, 60, 16, 22); }); },
};

/** Draw an emblem into ctx in a 128x128 box at (x, y) scaled by s. */
export function drawEmblem(ctx, { fg, bg, fgColor, bgColor }, x = 0, y = 0, s = 1) {
  ctx.save();
  ctx.translate(x, y); ctx.scale(s, s);
  ctx.fillStyle = bgColor; ctx.strokeStyle = bgColor;
  (BG[bg] || BG.none)(ctx);
  ctx.fillStyle = fgColor; ctx.strokeStyle = fgColor;
  // draw glyph on its own layer so destination-out only cuts the glyph
  const layer = document.createElement('canvas'); layer.width = layer.height = 128;
  const l = layer.getContext('2d'); l.fillStyle = fgColor; l.strokeStyle = fgColor;
  const inset = bg === 'none' ? 1 : 0.72;
  l.translate(64, 64); l.scale(inset, inset); l.translate(-64, -64);
  (FG[fg] || FG.none)(l);
  ctx.drawImage(layer, 0, 0);
  ctx.restore();
}

export function emblemCanvas(opts, size = 128) {
  const c = document.createElement('canvas'); c.width = c.height = size;
  drawEmblem(c.getContext('2d'), opts, 0, 0, size / 128);
  return c;
}
