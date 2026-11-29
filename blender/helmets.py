# Spartan helmets modelled in Blender with a hard-surface carve workflow:
# a shaped base shell (dark under-layer) is covered by armor plates cut from
# an outer skin with front/side/top-view outlines. Gaps between plates read as
# panel seams; the visor sits recessed behind the plates.
#   blender -b --factory-startup -P helmets.py -- <out_dir> <id,...|all> [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
from lib import *
from mathutils import Vector
from cage import loft, full_ring

G = 0.0025       # panel gap
BIG = 0.5
FRONT = (-BIG, -0.0)
BACK = (0.0, BIG)


# Default silhouette: cross-section rings from the jaw up to the crown.
# yf front depth, xf front half-width, xc/yc cheek corner, xs side half-width, yb back depth, xb back half-width
SIL = [
    (-0.162, dict(yf=0.112, xf=0.035, xc=0.078, yc=0.088, xs=0.1, yb=0.1, xb=0.065)),
    (-0.115, dict(yf=0.152, xf=0.048, xc=0.098, yc=0.118, xs=0.122, yb=0.128, xb=0.085)),
    (-0.055, dict(yf=0.158, xf=0.066, xc=0.116, yc=0.12, xs=0.138, yb=0.148, xb=0.105)),
    (0.005, dict(yf=0.148, xf=0.082, xc=0.128, yc=0.112, xs=0.148, yb=0.158, xb=0.115)),
    (0.07, dict(yf=0.168, xf=0.09, xc=0.138, yc=0.122, xs=0.153, yb=0.163, xb=0.12)),
    (0.12, dict(yf=0.15, xf=0.08, xc=0.124, yc=0.102, xs=0.14, yb=0.153, xb=0.112)),
    (0.163, dict(yf=0.112, xf=0.06, xc=0.09, yc=0.076, xs=0.105, yb=0.124, xb=0.085)),
    (0.192, dict(yf=0.055, xf=0.03, xc=0.046, yc=0.036, xs=0.055, yb=0.07, xb=0.045)),
]


def silhouette(o, subdiv=2):
    lv = []
    for i, (z, k) in enumerate(SIL):
        k = dict(k)
        for key, val in o.get('sil', {}).get(i, {}).items():
            k[key] = k[key] + val
        sx, sy, sz = o.get('sx', 1.0), o.get('sy', 1.0), o.get('sz', 1.0)
        for key in ('xf', 'xc', 'xs', 'xb'): k[key] *= sx
        for key in ('yf', 'yc', 'yb'): k[key] *= sz
        lv.append((z * sy, k))
    return loft('base', lv, crease_rings=o.get('creaseRings', (4,)), crease_cols=o.get('creaseCols', (1, 2, 5)), subdiv=subdiv, crease=o.get('crease', 0.85))


def peak_band(o, z0, z1, grow, bw):
    """A visor-cap ledge: a closed band swept along the brow outline, jutting forward."""
    import bmesh as _bm
    k = dict(SIL[4][1])
    for key in ('xf', 'xc', 'xs', 'xb'): k[key] *= o.get('sx', 1.0)
    for key in ('yf', 'yc', 'yb'): k[key] *= o.get('sz', 1.0)
    def grown(g, side):
        q = dict(k)
        q['yf'] += g; q['xf'] += g * 0.5; q['yc'] += g * 0.6; q['xc'] += g * 0.4
        q['xs'] += side; q['xb'] += side; q['yb'] += side
        return full_ring(q)
    inner = full_ring({kk: (v * 0.97 if kk != 'fr' else v) for kk, v in k.items()})
    rings = [(z0, inner), (z0, grown(grow, 0.012)), (z1, grown(grow * 0.55, 0.012)), (z1 + 0.006, inner)]
    bm = _bm.new()
    vs = [[bm.verts.new((x, y, z)) for (x, y) in r] for (z, r) in rings]
    n = len(inner)
    for i in range(4):
        a, b = vs[i], vs[(i + 1) % 4]
        for j in range(n):
            bm.faces.new((a[j], a[(j + 1) % n], b[(j + 1) % n], b[j]))
    _bm.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new('peak'); bm.to_mesh(me); bm.free()
    ob = link(bpy.data.objects.new('peak', me)); ob.data.materials.append(mat('primary'))
    sub = ob.modifiers.new('s', 'SUBSURF'); sub.levels = 1
    apply_mods(ob)
    # keep only the front part of the ledge
    cut(ob, prism([(-bw, z0 - 0.02), (bw, z0 - 0.02), (bw, z1 + 0.03), (-bw, z1 + 0.03)], 'XZ', -BIG, -0.06), 'INTERSECT')
    finish(ob, 0.002)
    return ob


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
    FLAT['on'] = True
    base = silhouette(o, 0)
    skin = shell_layer(base, 0.0, o.get('t', 0.012), 'skin')
    skin2 = shell_layer(base, 0.0, o.get('t', 0.012) + 0.007, 'skin2')
    for L in (skin, skin2):
        plane_cut(L, (0, 0, -0.152), (0, 0, -1))
    lo = silhouette(o, 0); lo.name = 'lo'
    under = shell_layer(lo, -0.008, 0.0, 'under', 'dark')
    plane_cut(under, (0, 0, -0.152), (0, 0, -1))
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
    flat(vis)
    parts += [under, vis]

    # ---- brow (front view): from the visor top up to browTop
    bt = vt + o.get('browH', 0.042)
    bw = vw + 0.045
    browEdge = o.get('browEdge') or [(-bw, vt), (-vw, vt)]          # left half of the lower edge, outer → centre
    B = [(-bw - 0.02, vt - 0.03)] + browEdge + [(-u, v) for (u, v) in reversed(browEdge)] + [(bw + 0.02, vt - 0.03), (bw + 0.03, bt - 0.012), (0.07, bt), (-0.07, bt), (-bw - 0.03, bt - 0.012)]
    brow_skin = skin
    brow = carve(brow_skin, B, 'XZ', -BIG, -0.03, 'brow', subtract=[(Vg, 'XZ', -BIG, 0)])
    parts.append(brow)
    if o.get('peak'):
        # visor-cap wedge: side profile extruded across, front view tapered at the ends
        pk = o['peak']; f0 = -SIL[4][1]['yf'] * o.get('sz', 1.0)
        prof = [(f0 + 0.04, vt + 0.055), (f0 - pk, vt + 0.022), (f0 - pk + 0.004, vt + 0.008), (f0 + 0.02, vt + 0.002), (f0 + 0.05, vt + 0.02)]
        w = bw + 0.012
        wedge = prism(prof, 'YZ', -w, w, 'peak')
        cut(wedge, prism([(-w, vt - 0.02), (w, vt - 0.02), (w * 0.75, vt + 0.07), (-w * 0.75, vt + 0.07)], 'XZ', -BIG, BIG), 'INTERSECT')
        wedge.data.materials.append(mat('primary'))
        finish(wedge, 0.002)
        parts.append(wedge)

    # ---- crown: everything above the brow line, split into a centre strip and side plates
    rw = o.get('ridgeW', 0.03)
    Bg = grow(B, G)
    above = [(-BIG, vt - 0.004), (BIG, vt - 0.004), (BIG, BIG), (-BIG, BIG)]
    strip = [(-rw, -BIG), (rw, -BIG), (rw, BIG), (-rw, BIG)]
    upper = [(-BIG, vt + 0.002), (BIG, vt + 0.002), (BIG, BIG), (-BIG, BIG)]
    ctr = carve(skin2, strip, 'XY', -BIG, BIG, 'crownC', material='secondary' if o.get('stripe') else 'primary',
                subtract=[(Bg, 'XZ', -BIG, 0.0)])
    if ctr:
        cut(ctr, prism([(-BIG, -BIG), (BIG, -BIG), (BIG, vt + 0.002), (-BIG, vt + 0.002)], 'YZ', -BIG, BIG), 'DIFFERENCE')
    parts.append(ctr)
    sides = carve(skin, upper, 'YZ', -BIG, BIG, 'crownS', subtract=[(Bg, 'XZ', -BIG, 0.0), ([(-rw - G, -BIG), (rw + G, -BIG), (rw + G, BIG), (-rw - G, BIG)], 'XY', -BIG, BIG)])
    parts.append(sides)
    for s in (1, -1):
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
        bl = shell_layer(base, 0.0, o.get('t', 0.012) + 0.01, 'bandL')
        bandO = [(-BIG, vt + 0.002), (BIG, vt + 0.002), (BIG, vt + 0.026), (-BIG, vt + 0.026)]
        bnd = carve(bl, bandO, 'YZ', -BIG, BIG, 'band', material='secondary' if o.get('bandAccent') else 'primary',
                    subtract=[(grow(B, 0.004), 'XZ', -BIG, 0.0), ([(-BIG, -BIG), (BIG, -BIG), (BIG, -0.06), (-BIG, -0.06)], 'XY', -BIG, BIG)])
        bpy.data.objects.remove(bl, do_unlink=True)
        parts.append(bnd)

    # ---- chin (front view): below the visor, tapering to the jaw
    cb = -0.165
    chinO = [(-vw - 0.014, vt - 0.012), (vw + 0.014, vt - 0.012), (vw + 0.004, vb - 0.05), (0.055, cb), (-0.055, cb), (-vw - 0.004, vb - 0.05)]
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


ROUND = dict(creaseCols=(5,), crease=0.5)
LONG = {1: dict(yf=0.012), 2: dict(yf=0.012), 4: dict(yf=0.01)}
RECIPES = {
    'sentrymk': dict(vw=0.088, vt=0.066, vb=-0.03, peak=0.03, browEdge=[(-0.133, 0.066), (-0.088, 0.066), (-0.03, 0.062)]),
    'paragon': dict(**ROUND, vw=0.096, vt=0.072, vb=-0.032, layered=True, V=V_wrap(0.096, 0.072, -0.032, 0.02, 0.02)),
    'lighthouse': dict(vw=0.085, vt=0.066, vb=-0.03, stripe=True, ribs=True, lamp=True, earMetal=True,
                       browEdge=[(-0.13, 0.066), (-0.085, 0.066), (-0.02, 0.066), (-0.016, 0.04), (0.0, 0.04)],
                       V=[(-0.085, 0.066), (-0.016, 0.066), (-0.016, 0.042), (0.016, 0.042), (0.016, 0.066), (0.085, 0.066), (0.085, 0.0), (0.045, -0.03), (0.0, -0.008), (-0.045, -0.03), (-0.085, 0.0)]),
    'seal': dict(creaseCols=(), crease=0.3, sil={3: dict(yf=0.022, xf=0.02), 4: dict(yf=0.005), 2: dict(yf=0.01, xf=0.02)}, vw=0.105, vt=0.085, vb=-0.06, bubble=True, vents=False, V=[(-0.105, 0.085), (0.105, 0.085), (0.11, 0.0), (0.07, -0.06), (-0.07, -0.06), (-0.11, 0.0)]),
    'breaker': dict(crease=0.85, creaseCols=(1, 2, 5), sil={4: dict(yf=0.012, xs=0.006), 1: dict(yf=0.01)}, vw=0.075, vt=0.046, vb=-0.012, ears=False, browH=0.05,
                    V=[(-0.075, 0.046), (0.0, 0.03), (0.075, 0.046), (0.07, 0.0), (0.035, -0.012), (0.0, 0.004), (-0.035, -0.012), (-0.07, 0.0)],
                    browEdge=[(-0.12, 0.046), (-0.075, 0.046), (0.0, 0.03)]),
    'overwatch': dict(vw=0.09, vt=0.066, vb=-0.03, peak=0.036, topBlock=True),
    'strider': dict(sil=LONG, sz=1.03, vw=0.086, vt=0.064, vb=-0.028, peak=0.034, stripe=True, ridgeW=0.042, lamp=True, ears=False,
                    V=V_wrap(0.086, 0.064, -0.028, 0.045, 0.012)),
    'bulb': dict(creaseCols=(), crease=0.3, sil={2: dict(yf=0.03, xf=0.04, xc=0.02), 3: dict(yf=0.04, xf=0.045, xc=0.02), 4: dict(yf=0.02, xf=0.03)}, vw=0.112, vt=0.092, vb=-0.065, bubble=True, vents=False, sideBoxes=True, ears=False, sx=1.04,
                 V=[(-0.112, 0.092), (0.112, 0.092), (0.118, 0.0), (0.08, -0.065), (-0.08, -0.065), (-0.118, 0.0)]),
    'trooper': dict(**ROUND, vw=0.09, vt=0.064, vb=-0.03, lamp=True, earMetal=True, V=V_wrap(0.09, 0.064, -0.03, 0.04, 0.04)),
    'riptide': dict(sil={4: dict(yf=0.012)}, vw=0.084, vt=0.064, vb=-0.03, peak=0.04, stripe=True, ridgeW=0.05, ears=False,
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
            for i, cp in enumerate([(0.5, -0.62, 0.12), (0.0, -0.75, 0.05), (0.76, 0.05, 0.08), (-0.45, 0.62, 0.3)]):
                preview(os.path.join(out_dir, f'{hid}_{i}.png'), cam_pos=cp, res=360, samples=20)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'helm_{hid}.glb'))
        print('BUILT', hid, sum(len(p.data.polygons) for p in parts))
