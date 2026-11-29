# Metric grid over a reference sheet's front / side / top views (for reading coordinates).
# python3 gridview.py sheet.png boxes.json maskdir profile.json out.png
import sys, json
import numpy as np
from PIL import Image, ImageDraw
sheet, boxes, md, prof, out = sys.argv[1:6]
P = json.load(open(prof)); H, L = P['H'], P['L']
B = json.load(open(boxes)); im = Image.open(sheet).convert('RGB')
tiles = []
for view, mk, Hm in (('front', 'mask_front', H), ('side', 'mask_side', H), ('top', 'mask_top', L)):
    m = np.asarray(Image.open(f'{md}/{mk}.png').convert('L')) > 127
    ys, xs = np.nonzero(m); x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
    c = im.crop(tuple(B[view])).crop((x0, y0, x1 + 1, y1 + 1))
    sc = 520 / c.height; c = c.resize((int(c.width * sc), 520)); d = ImageDraw.Draw(c); ppm = 520 / Hm; W = c.width
    if view in ('front', 'top'):
        cx = W / 2
        for k in range(-10, 11):
            x = cx + k * 0.02 * ppm; d.line([(x, 0), (x, 520)], fill=(255, 255, 0) if k == 0 else (80, 80, 80))
            if k % 2 == 0: d.text((x + 2, 2), f'{k*2}', fill=(255, 255, 0))
    else:
        for k in range(0, 21):
            x = k * 0.02 * ppm; d.line([(x, 0), (x, 520)], fill=(80, 80, 80)); d.text((x + 2, 2), f'{round(k*0.02-0.46*L,2)}', fill=(255, 255, 0))
    for k in range(0, 21):
        y = 520 - k * 0.02 * ppm; d.line([(0, y), (W, y)], fill=(80, 80, 80))
        d.text((2, y - 11), f'{round((-0.165 if view != "top" else -0.46*L) + k*0.02, 2)}', fill=(0, 255, 255))
    tiles.append(c)
o = Image.new('RGB', (sum(t.width for t in tiles) + 40, 520)); x = 0
for t in tiles: o.paste(t, (x, 0)); x += t.width + 20
o.save(out)
