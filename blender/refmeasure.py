# Measure a turnaround reference sheet: silhouettes per view and coloured regions.
# Run with system python (needs Pillow + numpy):  python3 refmeasure.py sheet.png boxes.json out_dir
import sys, json
import numpy as np
from PIL import Image


def mask_of(crop, thresh=38):
    a = np.asarray(crop.convert('RGB')).astype(np.float32)
    border = np.concatenate([a[0], a[-1], a[:, 0], a[:, -1]])
    bg = np.median(border, axis=0)
    d = np.sqrt(((a - bg) ** 2).sum(-1))
    m = d > thresh
    # fill holes: anything not reachable from the border through background is foreground
    h, w = m.shape
    reach = np.zeros_like(m)
    stack = [(0, x) for x in range(w)] + [(h - 1, x) for x in range(w)] + [(y, 0) for y in range(h)] + [(y, w - 1) for y in range(h)]
    while stack:
        y, x = stack.pop()
        if y < 0 or x < 0 or y >= h or x >= w or reach[y, x] or m[y, x]:
            continue
        reach[y, x] = True
        stack += [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    full = ~reach
    # keep the largest connected blob (drop labels / stray stars)
    lab = np.zeros(full.shape, np.int32); n = 0; best = (0, 0)
    for y in range(h):
        for x in range(w):
            if full[y, x] and not lab[y, x]:
                n += 1; cnt = 0; st = [(y, x)]
                while st:
                    yy, xx = st.pop()
                    if yy < 0 or xx < 0 or yy >= h or xx >= w or lab[yy, xx] or not full[yy, xx]:
                        continue
                    lab[yy, xx] = n; cnt += 1
                    st += [(yy + 1, xx), (yy - 1, xx), (yy, xx + 1), (yy, xx - 1)]
                if cnt > best[1]:
                    best = (n, cnt)
    return lab == best[0]


def colour_mask(crop, fn):
    a = np.asarray(crop.convert('RGB')).astype(np.float32)
    return fn(a[..., 0], a[..., 1], a[..., 2])


if __name__ == '__main__':
    sheet, boxes, out = sys.argv[1], json.load(open(sys.argv[2])), sys.argv[3]
    im = Image.open(sheet)
    res = {}
    for view, box in boxes.items():
        crop = im.crop(tuple(box))
        m = mask_of(crop)
        ys, xs = np.nonzero(m)
        bb = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
        Image.fromarray((m * 255).astype(np.uint8)).save(f'{out}/mask_{view}.png')
        res[view] = {'box': box, 'bbox': bb, 'mask': f'{out}/mask_{view}.png'}
        # coloured regions
        regions = {
            'gold': lambda r, g, b: (r > 150) & (g > 80) & (g < 200) & (b < 90) & (r > g + 30),
            'blue': lambda r, g, b: (b > r + 15) & (b > g) & (b > 70) & (r < 110),
            'white': lambda r, g, b: (r > 215) & (g > 215) & (b > 215),
            'grey': lambda r, g, b: (abs(r - g) < 14) & (abs(g - b) < 14) & (r > 110) & (r < 210),
        }
        for name, fn in regions.items():
            cm = colour_mask(crop, fn) & m
            Image.fromarray((cm * 255).astype(np.uint8)).save(f'{out}/{name}_{view}.png')
    json.dump(res, open(f'{out}/measure.json', 'w'), indent=1)
    print(json.dumps({k: v['bbox'] for k, v in res.items()}))
