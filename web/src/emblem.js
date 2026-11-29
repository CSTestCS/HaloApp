// Draws two-layer emblems (background shape + foreground glyph) onto a canvas.

function poly(ctx, pts) {
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  ctx.closePath();
}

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
