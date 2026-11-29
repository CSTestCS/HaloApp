# Spartan helmets modelled in Blender with a hard-surface carve workflow:
# a shaped base shell (dark under-layer) is covered by armor plates cut from
# an outer skin with front/side/top-view outlines. Gaps between plates read as
# panel seams; the visor sits recessed behind the plates.
#   blender -b --factory-startup -P helmets.py -- <out_dir> <id,...|all> [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
from mathutils import Vector

G = 0.0025       # panel gap
BIG = 0.5
FRONT = (-BIG, -0.0)
BACK = (0.0, BIG)


def shape_fn(o):
    sx, sy, sz = o.get('sx', 1.0), o.get('sy', 1.0), o.get('sz', 1.0)
    def f(x, y, z):
        x *= sx; y *= 1.12 * sz; z = z * 1.06 * sy + 0.012
        if y > 0: y *= 1.04
        ax = abs(x); lim = 0.116
        if ax > lim: x = math.copysign(lim + (ax - lim) * 0.38, x)
        if z < -0.02:
            t = min(1.0, (-0.02 - z) / 0.14)
            x *= 1 - 0.26 * t
            if y > 0: y *= 1 - 0.14 * t
        if z > 0.11: z = 0.11 + (z - 0.11) * 0.78
        if y < -0.118: y = -0.118 + (y + 0.118) * 0.38
        return (x, y, z)
    return f


def mirror2(pts):
    return pts + [(-u, v) for (u, v) in reversed(pts)]


def grow(pts, d):
    return inset_poly(pts, -d)


def build(o):
    vt, vb, vw = o['vt'], o['vb'], o['vw']
    parts = []
    base = shaped_shell('base', shape_fn(o), seg=48, rings=24)
    plane_cut(base, (0, 0, -0.158), (0, 0, -1))
    skin = layer(base, 'skin', 0.0, o.get('t', 0.012))
    skin2 = layer(base, 'skin2', 0.0, o.get('t', 0.012) + 0.007)
    lo = shaped_shell('lo', shape_fn(o), seg=32, rings=16)
    plane_cut(lo, (0, 0, -0.158), (0, 0, -1))
    under = layer(lo, 'under', -0.008, 0.0, 'dark')
    bpy.data.objects.remove(lo, do_unlink=True)

    # ---- visor opening (front view outline)
    V = o.get('V') or [(-vw, vt), (vw, vt), (vw, vb + 0.03), (vw - 0.03, vb), (-vw + 0.03, vb), (-vw, vb + 0.03)]
    Vg = grow(V, G)
    cut(under, prism(grow(V, 0.006), 'XZ', -BIG, -0.02), 'DIFFERENCE')
    if o.get('bubble'):
        vis = layer(base, 'visorL', -0.004, 0.004, 'visor')
    else:
        inner = base.copy(); inner.data = base.data.copy(); link(inner)
        for v in inner.data.vertices:
            v.co = Vector((v.co.x * 0.84, v.co.y * 0.86, (v.co.z - 0.012) * 0.86 + 0.012))
        inner.data.update()
        vis = layer(inner, 'visorL', 0.0, 0.006, 'visor')
        bpy.data.objects.remove(inner, do_unlink=True)
    cut(vis, prism(grow(V, 0.012), 'XZ', -BIG, -0.02), 'INTERSECT')
    if o.get('bubble'):
        # push the dome outward so it bulges proud of the frame
        for v in vis.data.vertices:
            v.co.y -= 0.02 * max(0.0, 1 - ((v.co.z - (vt + vb) / 2) / ((vt - vb) / 2 + 0.01)) ** 2)
    smooth(vis, 70)
    parts += [under, vis]

    # ---- brow (front view): from the visor top up to browTop
    bt = vt + o.get('browH', 0.042)
    bw = vw + 0.045
    browEdge = o.get('browEdge') or [(-bw, vt), (-vw, vt)]          # left half of the lower edge, outer → centre
    B = [(-bw - 0.02, vt - 0.03)] + browEdge + [(-u, v) for (u, v) in reversed(browEdge)] + [(bw + 0.02, vt - 0.03), (bw + 0.03, bt - 0.012), (0.07, bt), (-0.07, bt), (-bw - 0.03, bt - 0.012)]
    brow_skin = layer(base, 'skinB', 0.0, o.get('t', 0.013) + 0.006) if o.get('peak') else skin
    brow = carve(brow_skin, B, 'XZ', -BIG, -0.03, 'brow', subtract=[(Vg, 'XZ', -BIG, 0)])
    parts.append(brow)
    if o.get('peak'):
        lipT = layer(base, 'lip', 0.0, o['peak'])
        lip = carve(lipT, [(-bw + 0.01, vt + 0.006), (bw - 0.01, vt + 0.006), (bw - 0.02, vt + 0.02), (-bw + 0.02, vt + 0.02)], 'XZ', -BIG, -0.07, 'lip')
        parts.append(lip)

    # ---- crown: everything above the brow line, split into a centre strip and side plates
    rw = o.get('ridgeW', 0.03)
    Bg = grow(B, G)
    above = [(-BIG, vt - 0.004), (BIG, vt - 0.004), (BIG, BIG), (-BIG, BIG)]
    strip = [(-rw, -BIG), (rw, -BIG), (rw, BIG), (-rw, BIG)]
    ctr = carve(skin, strip, 'XY', -BIG, BIG, 'crownC', material='secondary' if o.get('stripe') else 'primary',
                subtract=[(Bg, 'XZ', -BIG, -0.0), ([(-BIG, -BIG), (BIG, -BIG), (BIG, vt + 0.002), (-BIG, vt + 0.002)], 'XZ', -BIG, BIG)])
    parts.append(ctr)
    for s in (1, -1):
        side = [(s * (rw + G), -BIG), (s * BIG, -BIG), (s * BIG, BIG), (s * (rw + G), BIG)]
        if s < 0: side = side[::-1]
        sc = carve(skin, side, 'XY', -BIG, BIG, 'crownS', subtract=[(Bg, 'XZ', -BIG, 0.0), ([(-BIG, -BIG), (BIG, -BIG), (BIG, vt + 0.002), (-BIG, vt + 0.002)], 'XZ', -BIG, BIG)])
        parts.append(sc)
        if o.get('ribs'):
            for i in range(3):
                xa = s * (rw + 0.012 + i * 0.018)
                rib = [(xa - 0.005, -0.15), (xa + 0.005, -0.15), (xa + 0.005, 0.05 - i * 0.03), (xa - 0.005, 0.05 - i * 0.03)]
                if s < 0: rib = rib[::-1]
                rl = layer(base, 'ribL', o.get('t', 0.013), o.get('t', 0.013) + 0.005, 'secondary')
                r = carve(rl, rib, 'XY', vt + 0.05, BIG, 'rib', material='secondary', bevel=0.0012)
                bpy.data.objects.remove(rl, do_unlink=True)
                parts.append(r)

    # ---- raised ridge band wrapping the sides and back at the brow line
    if o.get('band', True):
        bl = layer(base, 'bandL', 0.0, o.get('t', 0.012) + 0.01)
        bandO = [(-BIG, vt + 0.002), (BIG, vt + 0.002), (BIG, vt + 0.026), (-BIG, vt + 0.026)]
        bnd = carve(bl, bandO, 'YZ', -BIG, BIG, 'band', material='secondary' if o.get('bandAccent') else 'primary',
                    subtract=[(grow(B, 0.004), 'XZ', -BIG, 0.0), ([(-BIG, -BIG), (BIG, -BIG), (BIG, -0.06), (-BIG, -0.06)], 'XY', -BIG, BIG)])
        bpy.data.objects.remove(bl, do_unlink=True)
        parts.append(bnd)

    # ---- chin (front view): below the visor, tapering to the jaw
    cb = -0.165
    Cpts = [p for p in V if p[1] <= vb + 0.031]
    Cpts = sorted(Cpts, key=lambda p: p[0])
    chinO = [(-vw - 0.012, vb + 0.02)] + Cpts + [(vw + 0.012, vb + 0.02), (vw - 0.01, vb - 0.05), (0.055, cb), (-0.055, cb), (-vw + 0.01, vb - 0.05)]
    chin = carve(skin2, chinO, 'XZ', -BIG, -0.02, 'chin', subtract=[(Vg, 'XZ', -BIG, 0)] + [([(-0.03, -0.122 + i * 0.012), (0.03, -0.122 + i * 0.012), (0.03, -0.116 + i * 0.012), (-0.03, -0.116 + i * 0.012)], 'XZ', -BIG, -0.05) for i in range(4)])
    if chin:
        parts.append(chin)

    # ---- cheeks (side view) + rear plate
    Cg = grow(chinO, G)
    for s in (1, -1):
        cheekO = [(-BIG, -BIG), (o.get('cheekBack', 0.045), -BIG), (o.get('cheekBack', 0.045), vt - G), (-BIG, vt - G)]
        sub = [(Vg, 'XZ', -BIG, 0), (Cg, 'XZ', -BIG, 0), (Bg, 'XZ', -BIG, 0)]
        xs = (s * 0.0, s * BIG) if s > 0 else (-BIG, 0.0)
        if o.get('vents', True):
            sub += [([(-0.115, -0.07 + i * 0.015), (-0.06, -0.064 + i * 0.015), (-0.06, -0.058 + i * 0.015), (-0.115, -0.064 + i * 0.015)], 'YZ', xs[0], xs[1]) for i in range(3)]
        ch = carve(skin2, cheekO, 'YZ', xs[0], xs[1], 'cheek', subtract=sub)
        parts.append(ch)
        if o.get('layered'):
            ll = layer(base, 'll', o.get('t', 0.013), o.get('t', 0.013) + 0.008, 'secondary')
            lo = [(-0.12, -0.09), (-0.02, -0.11), (0.02, -0.06), (0.0, vt - 0.03), (-0.1, vt - 0.03)]
            l = carve(ll, lo, 'YZ', xs[0], xs[1], 'cheekL', material='secondary', subtract=[(grow(V, 0.02), 'XZ', -BIG, 0)])
            bpy.data.objects.remove(ll, do_unlink=True)
            parts.append(l)
        rear = [(o.get('cheekBack', 0.045) + G, -BIG), (BIG, -BIG), (BIG, vt - G), (o.get('cheekBack', 0.045) + G, vt - G)]
        r = carve(skin, rear, 'YZ', xs[0], xs[1], 'rear')
        if r:
            if s > 0: cut(r, cutter_box((0.07, 0.1, 0.012), (0, 0.17, -0.03)))
            else: cut(r, cutter_box((0.07, 0.1, 0.012), (0, 0.17, -0.03)))
            parts.append(r)

    # ---- ear discs
    if o.get('ears', True):
        for s in (1, -1):
            x = s * 0.152
            parts.append(cyl('ear', 0.042, 0.022, (x, 0.012, -0.02), (0, 90, 0), bevel=0.004))
            parts.append(cyl('earR', 0.03, 0.026, (x + s * 0.002, 0.012, -0.02), (0, 90, 0), material='dark', bevel=0.002))
            parts.append(cyl('earC', 0.018, 0.03, (x + s * 0.003, 0.012, -0.02), (0, 90, 0), material='metal' if o.get('earMetal') else 'secondary', bevel=0.003))
    # ---- accents
    if o.get('lamp'):
        parts.append(box('lamp', (0.045, 0.006, 0.008), (0, -0.17, bt - 0.018), (-30, 0, 0), material='accentWhite', bevel=0.002))
    if o.get('topBlock'):
        parts.append(box('top', (0.07, 0.15, 0.045), (0, 0.0, 0.18), (6, 0, 0), material='dark', bevel=0.008))
        parts.append(box('topf', (0.08, 0.045, 0.03), (0, -0.085, 0.165), (-30, 0, 0), material='dark', bevel=0.006))
    if o.get('sideBoxes'):
        for s in (1, -1):
            parts.append(box('sb', (0.03, 0.08, 0.06), (s * 0.155, -0.03, -0.07), (0, 0, s * 8), material='secondary', bevel=0.006))
            parts.append(box('sb2', (0.026, 0.06, 0.045), (s * 0.15, 0.04, 0.05), (0, 0, s * 15), material='secondary', bevel=0.006))

    for n in ('skin', 'skin2', 'skinB', 'lip', 'base'):
        ob = bpy.data.objects.get(n)
        if ob: bpy.data.objects.remove(ob, do_unlink=True)
    parts = [p for p in parts if p]
    for p in parts:
        apply_mods(p)
    return parts


def V_wrap(vw, vt, vb, cw=0.032, ch=0.03):
    return [(-vw, vt), (vw, vt), (vw, vb + ch), (vw - cw, vb), (-vw + cw, vb), (-vw, vb + ch)]


RECIPES = {
    'sentrymk': dict(vw=0.088, vt=0.066, vb=-0.03, peak=0.03, browEdge=[(-0.133, 0.066), (-0.088, 0.066), (-0.03, 0.062)]),
    'paragon': dict(vw=0.096, vt=0.072, vb=-0.032, layered=True, V=V_wrap(0.096, 0.072, -0.032, 0.02, 0.02)),
    'lighthouse': dict(vw=0.085, vt=0.066, vb=-0.03, stripe=True, ribs=True, lamp=True, earMetal=True,
                       browEdge=[(-0.13, 0.066), (-0.085, 0.066), (-0.02, 0.066), (-0.016, 0.04), (0.0, 0.04)],
                       V=[(-0.085, 0.066), (-0.016, 0.066), (-0.016, 0.042), (0.016, 0.042), (0.016, 0.066), (0.085, 0.066), (0.085, 0.0), (0.045, -0.03), (0.0, -0.008), (-0.045, -0.03), (-0.085, 0.0)]),
    'seal': dict(vw=0.105, vt=0.085, vb=-0.06, bubble=True, vents=False, V=[(-0.105, 0.085), (0.105, 0.085), (0.11, 0.0), (0.07, -0.06), (-0.07, -0.06), (-0.11, 0.0)]),
    'breaker': dict(vw=0.075, vt=0.046, vb=-0.012, ears=False, browH=0.05,
                    V=[(-0.075, 0.046), (0.0, 0.03), (0.075, 0.046), (0.07, 0.0), (0.035, -0.012), (0.0, 0.004), (-0.035, -0.012), (-0.07, 0.0)],
                    browEdge=[(-0.12, 0.046), (-0.075, 0.046), (0.0, 0.03)]),
    'overwatch': dict(vw=0.09, vt=0.066, vb=-0.03, peak=0.036, topBlock=True),
    'strider': dict(vw=0.086, vt=0.064, vb=-0.028, peak=0.034, stripe=True, ridgeW=0.042, lamp=True, ears=False,
                    V=V_wrap(0.086, 0.064, -0.028, 0.045, 0.012)),
    'bulb': dict(vw=0.112, vt=0.092, vb=-0.065, bubble=True, vents=False, sideBoxes=True, ears=False, sx=1.04,
                 V=[(-0.112, 0.092), (0.112, 0.092), (0.118, 0.0), (0.08, -0.065), (-0.08, -0.065), (-0.118, 0.0)]),
    'trooper': dict(vw=0.09, vt=0.064, vb=-0.03, lamp=True, earMetal=True, V=V_wrap(0.09, 0.064, -0.03, 0.04, 0.04)),
    'riptide': dict(vw=0.084, vt=0.064, vb=-0.03, peak=0.04, stripe=True, ridgeW=0.05, ears=False,
                    browEdge=[(-0.13, 0.064), (-0.084, 0.064), (-0.04, 0.058), (0.0, 0.058)]),
}


if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir, ids = argv[0], argv[1]
    want_preview = len(argv) > 2 and argv[2] == 'preview'
    ids = list(RECIPES) if ids == 'all' else ids.split(',')
    os.makedirs(out_dir, exist_ok=True)
    for hid in ids:
        reset()
        parts = build(dict(RECIPES[hid]))
        print('TRIS', hid, sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
        if want_preview:
            for i, cp in enumerate([(0.42, -0.5, 0.1), (0.0, -0.62, 0.05), (0.62, 0.05, 0.08), (-0.35, 0.5, 0.25)]):
                preview(os.path.join(out_dir, f'{hid}_{i}.png'), cam_pos=cp, res=360, samples=20)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'helm_{hid}.glb'))
        print('BUILT', hid, sum(len(p.data.polygons) for p in parts))
