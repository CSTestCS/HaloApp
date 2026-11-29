# Compare rendered silhouettes against reference masks: IoU per view + overlay image.
# python3 refcompare.py ref_dir render_dir prefix out.png
import sys
import numpy as np
from PIL import Image


def crop(m):
    ys, xs = np.nonzero(m)
    return m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def norm(m, h=200, w=None):
    c = crop(m)
    scale = h / c.shape[0]
    ww = w or max(1, int(round(c.shape[1] * scale)))
    return np.asarray(Image.fromarray((c * 255).astype(np.uint8)).resize((ww, h))) > 127


ref, ren, prefix, out = sys.argv[1:5]
views = [('front', 'mask_front'), ('side', 'mask_sil'), ('top', 'mask_top')]
tiles = []
for v, rm in views:
    R = np.asarray(Image.open(f'{ref}/{rm}.png').convert('L')) > 127
    M = np.asarray(Image.open(f'{ren}/{prefix}_{v}.png').convert('L')) > 127
    if v == 'top':
        M = M[::-1]          # reference top view has the front at the bottom
    Rn = norm(R); Mn = norm(M, 200, Rn.shape[1])
    iou = (Rn & Mn).sum() / max(1, (Rn | Mn).sum())
    # aspect error: compare natural widths at equal height
    Mw = norm(M).shape[1]
    print(f'{v}: IoU {iou:.3f}  width ref {Rn.shape[1]} vs model {Mw}')
    t = np.zeros(Rn.shape + (3,), np.uint8)
    t[Rn & Mn] = (200, 200, 200); t[Rn & ~Mn] = (255, 60, 60); t[~Rn & Mn] = (60, 160, 255)
    tiles.append(Image.fromarray(t))
W = sum(t.width for t in tiles) + 20 * len(tiles)
o = Image.new('RGB', (W, 200)); x = 0
for t in tiles:
    o.paste(t, (x, 0)); x += t.width + 20
o.save(out)
