# Turn view masks into measured profiles (meters) for the Blender builder.
# python3 refprofile.py mask_front.png mask_side.png mask_top.png out.json [height_m]
import sys, json
import numpy as np
from PIL import Image


def load(p):
    m = np.asarray(Image.open(p).convert('L')) > 127
    ys, xs = np.nonzero(m)
    return m[ys.min():ys.max() + 1, xs.min():xs.max() + 1]


def rows(m, n):
    h = m.shape[0]
    out = []
    for i in range(n):
        r = m[min(h - 1, int(i * (h - 1) / (n - 1)))]
        xs = np.nonzero(r)[0]
        out.append((int(xs.min()), int(xs.max())) if len(xs) else None)
    return out


if __name__ == '__main__':
    fr, sd, tp, out = load(sys.argv[1]), load(sys.argv[2]), load(sys.argv[3]), sys.argv[4]
    H = float(sys.argv[5]) if len(sys.argv) > 5 else 0.36
    N = 49
    # side: rows from top to bottom -> front (min x) and back (max x)
    s_scale = H / sd.shape[0]
    side = rows(sd, N)
    f_scale = H / fr.shape[0]
    front = rows(fr, N)
    cx = fr.shape[1] / 2
    L = sd.shape[1] * s_scale                           # helmet length front-to-back
    t_scale = L / tp.shape[0]                           # top view: vertical axis = front-back (front at bottom)
    plan = []
    for i in range(33):
        r = tp[min(tp.shape[0] - 1, int(i * (tp.shape[0] - 1) / 32))]
        xs = np.nonzero(r)[0]
        plan.append(((xs.max() - xs.min()) / 2 * t_scale) if len(xs) else 0.0)
    plan = plan[::-1]                                    # index 0 = front
    levels = []
    for i in range(N):
        z = H * (1 - i / (N - 1))                        # from top to bottom
        if side[i] is None or front[i] is None:
            continue
        f = side[i][0] * s_scale; b = side[i][1] * s_scale
        w = max(abs(front[i][0] - cx), abs(front[i][1] - cx)) * f_scale
        levels.append({'z': z, 'front': f, 'back': b, 'half': w})
    json.dump({'H': H, 'L': L, 'levels': levels[::-1], 'plan': plan, 'planMax': max(plan)}, open(out, 'w'), indent=1)
    print('levels', len(levels), 'L', round(L, 3), 'planMax', round(max(plan), 3))
