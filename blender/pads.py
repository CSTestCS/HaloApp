# Spartan pauldrons built from the concept sheets: outer-face outline (YZ, sheet "front") intersected with
# a side profile (XZ, sheet "side"), hollowed for the arm, then raised plates, slots and fittings.
# Pad space (Blender): +X out from the arm, Z up, -Y forward.  Exported for the app as pad_<id>.glb.
#   blender -b --factory-startup -P pads.py -- out_dir [ids|all] [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy
from lib import reset, link, mat, apply_mods, prism, finish, box, cyl, bake_ao, export_glb, preview, fix_normals

BIG = 0.6


def sym(half):
    """half outline (y >= 0, listed top to bottom) -> full closed YZ outline"""
    return [(-y, z) for (y, z) in half[::-1] if y != 0] + list(half)


def grow(pts, d):
    cx = sum(p[0] for p in pts) / len(pts); cy = sum(p[1] for p in pts) / len(pts)
    out = []
    for (x, y) in pts:
        dx, dy = x - cx, y - cy; L = math.hypot(dx, dy) or 1
        out.append((x + dx / L * d, y + dy / L * d))
    return out


def boolean(o, cutter, op, material=None):
    if material:
        cutter.data.materials.append(mat(material))
    before = o.data.copy(); n0 = len(o.data.vertices)
    cb = [(min(v.co[i] for v in cutter.data.vertices) - 0.002, max(v.co[i] for v in cutter.data.vertices) + 0.002) for i in range(3)]

    def inside():
        return all(cb[i][0] <= v.co[i] <= cb[i][1] for v in o.data.vertices for i in range(3))
    bpy.context.view_layer.objects.active = o
    for solver in ('EXACT', 'FAST'):
        m = o.modifiers.new('b', 'BOOLEAN'); m.operation = op; m.solver = solver; m.object = cutter
        if solver == 'EXACT':
            m.material_mode = 'TRANSFER'
        bpy.ops.object.modifier_apply(modifier=m.name)
        if op == 'DIFFERENCE' and len(o.data.vertices) > 0.3 * n0:
            break
        if op == 'INTERSECT' and len(o.data.vertices) > 8 and inside():
            break
        o.data = before.copy()
    else:
        if op == 'INTERSECT':
            o.data.clear_geometry()
    bpy.data.objects.remove(cutter, do_unlink=True)
    return o


def solid(out, prof, name, material='primary', ya=-BIG, yb=BIG):
    o = prism(out, 'YZ', -BIG, BIG, name)
    o.data.materials.append(mat(material))
    boolean(o, prism(prof, 'XZ', ya, yb), 'INTERSECT')
    return o


class Pad:
    def __init__(self, out, prof, cav, cav_w):
        self.out, self.prof = out, prof
        self.parts = []
        self.body = solid(out, prof, 'body')
        boolean(self.body, prism(cav, 'XZ', -cav_w, cav_w), 'DIFFERENCE', 'dark')
        self.parts.append(self.body)

    def plate(self, outline, d=0.012, material='primary', xmin=-BIG, prof=None, bevel=0.003):
        """raised panel: the pad grown by d, cut to `outline` (YZ, seen from outside), only where x > xmin"""
        g = solid(grow(self.out, d), grow(prof or self.prof, d), 'plate', material)
        boolean(g, prism(outline, 'YZ', xmin, BIG), 'INTERSECT')
        # keep only a skin over the pad so plates never fill the arm cavity
        inner = solid(grow(self.out, -0.004), grow(prof or self.prof, -0.004), 'inner')
        boolean(g, inner, 'DIFFERENCE')
        if len(g.data.vertices) < 8:
            bpy.data.objects.remove(g, do_unlink=True); return None
        finish(g, bevel, 2, 30); self.parts.append(g)
        return g

    def slot(self, outline, target=None, x0=0.0, plane='YZ'):
        boolean(target or self.body, prism(outline, plane, x0, BIG) if plane == 'YZ' else prism(outline, plane, -BIG, BIG), 'DIFFERENCE', 'dark')

    def add(self, o):
        self.parts.append(o); return o

    def done(self):
        finish(self.body, 0.003, 2, 30)
        for p in self.parts:
            apply_mods(p)
        return self.parts


def rect(y0, z0, y1, z1, c=0.004):
    return [(y0 + c, z0), (y1 - c, z0), (y1, z0 + c), (y1, z1 - c), (y1 - c, z1), (y0 + c, z1), (y0, z1 - c), (y0, z0 + c)]


# shared silhouettes --------------------------------------------------------------------------
PROF_STD = [(-0.07, 0.12), (0.02, 0.126), (0.08, 0.104), (0.116, 0.045), (0.138, -0.05), (0.146, -0.115), (-0.07, -0.115)]
CAV_STD = [(-BIG, 0.092), (0.01, 0.097), (0.062, 0.078), (0.092, 0.03), (0.113, -0.055), (0.12, -BIG), (-BIG, -BIG)]


def ribbed():
    out = sym([(0.07, 0.125), (0.12, 0.07), (0.13, 0.0), (0.125, -0.115), (0.0, -0.115)])
    p = Pad(out, PROF_STD, CAV_STD, 0.105)
    p.plate([(-0.075, 0.13), (0.075, 0.13), (0.075, 0.07), (-0.075, 0.07)], 0.014)
    p.plate([(-0.06, 0.06), (0.06, 0.06), (0.07, -0.05), (-0.07, -0.05)], 0.012, xmin=0.06)
    p.plate([(-0.05, -0.065), (0.05, -0.065), (0.05, -0.108), (-0.05, -0.108)], 0.012, xmin=0.06)
    for s in (1, -1):
        for z in (0.015, -0.025):
            p.slot(rect(s * 0.085 - 0.022, z, s * 0.085 + 0.022, z + 0.016, 0.004), x0=0.06)
    p.slot(rect(-0.03, -0.1, 0.03, -0.088, 0.003), target=p.parts[-1], x0=0.08)
    return p.done()


def tiered():
    out = sym([(0.06, 0.135), (0.11, 0.09), (0.125, 0.0), (0.12, -0.115), (0.0, -0.115)])
    prof = [(-0.06, 0.135), (0.04, 0.135), (0.11, 0.09), (0.138, 0.0), (0.136, -0.115), (-0.06, -0.115)]
    p = Pad(out, prof, CAV_STD, 0.1)
    p.plate([(-0.065, 0.14), (0.065, 0.14), (0.085, 0.06), (-0.085, 0.06)], 0.012)
    p.plate([(-0.04, 0.14), (0.04, 0.14), (0.05, 0.1), (-0.05, 0.1)], 0.024)
    p.plate([(-0.12, 0.05), (0.12, 0.05), (0.12, -0.02), (0.06, -0.045), (-0.06, -0.045), (-0.12, -0.02)], 0.01, xmin=0.06)
    p.slot(rect(-0.045, -0.1, 0.045, -0.084, 0.003), x0=0.08)
    return p.done()


def inset():
    out = sym([(0.06, 0.12), (0.13, 0.08), (0.14, -0.02), (0.11, -0.115), (0.0, -0.115)])
    p = Pad(out, PROF_STD, CAV_STD, 0.12)
    p.plate([(-0.05, 0.13), (0.05, 0.13), (0.05, 0.085), (-0.05, 0.085)], 0.016)
    fr = p.plate(rect(-0.075, -0.07, 0.075, 0.06, 0.016), 0.012, xmin=0.06)
    if fr:
        boolean(fr, prism(rect(-0.048, -0.045, 0.048, 0.036, 0.008), 'YZ', 0.08, BIG), 'DIFFERENCE')
    p.plate(rect(-0.04, -0.038, 0.04, 0.03, 0.006), 0.004, xmin=0.06)
    return p.done()


def device():
    out = sym([(0.06, 0.125), (0.11, 0.08), (0.125, 0.0), (0.115, -0.115), (0.0, -0.115)])
    p = Pad(out, PROF_STD, CAV_STD, 0.1)
    p.plate([(-0.06, 0.13), (0.06, 0.13), (0.06, 0.08), (-0.06, 0.08)], 0.014)
    for s in (1, -1):
        for z in (-0.01, -0.045):
            p.slot(rect(s * 0.09 - 0.018, z, s * 0.09 + 0.018, z + 0.014, 0.003), x0=0.06)
    p.add(box('device', (0.03, 0.09, 0.13), (0.15, 0.0, -0.01), material='dark', bevel=0.006))
    p.add(box('devlamp', (0.006, 0.03, 0.008), (0.166, 0.0, 0.045), material='accentWhite', bevel=0.002))
    for z in (0.02, -0.03):
        p.add(box('devrib', (0.006, 0.07, 0.006), (0.166, 0.0, z), material='metal', bevel=0.002))
    for y in (-0.045, 0.045):
        p.add(box('clip', (0.02, 0.012, 0.03), (0.15, y * 1.05, 0.03), material='metal', bevel=0.003))
    return p.done()


def beacon():
    out = sym([(0.05, 0.13), (0.12, 0.07), (0.135, -0.04), (0.12, -0.115), (0.0, -0.115)])
    p = Pad(out, PROF_STD, CAV_STD, 0.11)
    top = p.plate([(-0.045, 0.16), (0.045, 0.16), (0.055, 0.08), (-0.055, 0.08)], 0.026,
                  prof=[(-0.07, 0.15), (0.06, 0.15), (0.115, 0.08), (0.14, 0.0), (0.138, -0.115), (-0.07, -0.115)])
    if top:
        boolean(top, prism(rect(-0.03, 0.12, 0.03, 0.15, 0.004), 'XZ', -BIG, BIG), 'DIFFERENCE', 'dark')
    p.plate(sym([(0.1, 0.06), (0.11, -0.06), (0.09, -0.09), (0.0, -0.09)]), 0.008, xmin=0.08)
    p.slot(rect(0.025, -0.01, 0.06, 0.05, 0.006), x0=0.07)
    p.slot(rect(-0.035, -0.112, 0.035, -0.1, 0.003), x0=0.06)
    for y in (-0.11, 0.11):
        p.add(box('lamp', (0.012, 0.012, 0.01), (0.12, y, -0.1), material='glow', bevel=0.002))
    return p.done()


def peaked():
    out = sym([(0.03, 0.16), (0.07, 0.13), (0.12, 0.0), (0.12, -0.115), (0.0, -0.115)])
    prof = [(-0.05, 0.16), (0.0, 0.17), (0.06, 0.1), (0.13, -0.02), (0.135, -0.115), (-0.05, -0.115)]
    cav = [(-BIG, 0.08), (0.0, 0.09), (0.05, 0.05), (0.105, -0.03), (0.105, -BIG), (-BIG, -BIG)]
    p = Pad(out, prof, cav, 0.1)
    p.plate(sym([(0.03, 0.17), (0.045, 0.06), (0.06, -0.05), (0.0, -0.05)]), 0.012)
    for s in (1, -1):
        for (dy, dz) in ((0, 0.008), (0, -0.008), (0.008, 0), (-0.008, 0)):
            p.slot(rect(s * 0.085 + dy - 0.003, -0.02 + dz - 0.003, s * 0.085 + dy + 0.003, -0.02 + dz + 0.003, 0.001), x0=0.07)
    p.slot(rect(-0.035, -0.11, 0.035, -0.06, 0.006), x0=0.07)
    for i in range(3):
        p.add(box('vent', (0.008, 0.06, 0.006), (0.128, 0.0, -0.1 + i * 0.016), material='metal', bevel=0.001))
    return p.done()


def antenna():
    out = sym([(0.07, 0.12), (0.125, 0.07), (0.13, -0.03), (0.08, -0.115), (0.0, -0.115)])
    prof = [(-0.06, 0.12), (0.06, 0.12), (0.13, 0.04), (0.14, -0.06), (0.1, -0.115), (-0.06, -0.115)]
    p = Pad(out, prof, CAV_STD, 0.11)
    p.plate([(-0.05, 0.08), (0.05, 0.08), (0.05, -0.1), (-0.05, -0.1)], 0.01, xmin=0.06)
    for s in (1, -1):
        g = p.plate(rect(s * 0.095 - 0.025, -0.05, s * 0.095 + 0.025, 0.04, 0.006), 0.006, material='metal', xmin=0.06)
    p.slot(rect(-0.02, -0.07, 0.02, 0.04, 0.004), target=p.parts[1], x0=0.1)
    p.add(box('mast', (0.04, 0.04, 0.03), (0.0, 0.0, 0.135), material='dark', bevel=0.005))
    for a in (-20, 20):
        r = cyl('rod', 0.005, 0.12, (0.0, 0.0, 0.2), (0, 0, 0), 'metal', seg=8)
        r.rotation_euler = (math.radians(a), 0, 0); r.location = (0.0, math.sin(math.radians(-a)) * 0.06, 0.19)
        p.add(r)
    return p.done()


def handle():
    out = sym([(0.08, 0.12), (0.125, 0.06), (0.125, -0.06), (0.1, -0.115), (0.0, -0.115)])
    prof = [(-0.06, 0.12), (0.06, 0.12), (0.125, 0.06), (0.14, -0.04), (0.13, -0.115), (-0.06, -0.115)]
    p = Pad(out, prof, CAV_STD, 0.11)
    p.plate([(-0.13, -0.03), (0.13, -0.03), (0.13, -0.12), (0.03, -0.12), (0.03, -0.1), (-0.03, -0.1), (-0.03, -0.12), (-0.13, -0.12)], 0.01, xmin=0.06)
    for s in (1, -1):
        hexo = [(s * 0.075 + 0.03 * math.cos(a), 0.025 + 0.03 * math.sin(a)) for a in [i * math.pi / 3 + math.pi / 6 for i in range(6)]]
        p.plate(hexo if s > 0 else hexo[::-1], 0.008, material='dark', xmin=0.06)
    h = cyl('handleBase', 0.03, 0.06, (0.02, 0.0, 0.13), (90, 0, 0), 'dark', seg=6, bevel=0.003)
    p.add(h)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.028, minor_radius=0.006, location=(0.02, 0, 0.15), rotation=(0, math.radians(90), 0))
    t = bpy.context.object; t.data.materials.append(mat('dark'))
    bpy.ops.object.transform_apply(location=True, rotation=True)
    from lib import bisect_keep
    bisect_keep(t, (0, 0, 0.152), (0, 0, 1))
    p.add(t)
    return p.done()


def crimsonfacet():
    out = sym([(0.06, 0.13), (0.11, 0.1), (0.13, 0.02), (0.13, -0.08), (0.1, -0.115), (0.0, -0.115)])
    prof = [(-0.06, 0.13), (0.05, 0.13), (0.12, 0.07), (0.13, 0.02), (0.15, -0.02), (0.14, -0.115), (-0.06, -0.115)]
    p = Pad(out, prof, CAV_STD, 0.11)
    p.plate([(-0.05, 0.14), (0.05, 0.14), (0.06, 0.1), (-0.06, 0.1)], 0.012, material='metal')
    c = p.plate(sym([(0.03, 0.1), (0.045, 0.06), (0.04, 0.0), (0.0, 0.0)]), 0.02)
    if c:
        boolean(c, prism(rect(-0.01, 0.03, 0.01, 0.06, 0.002), 'YZ', 0.0, BIG), 'DIFFERENCE', 'dark')
    p.plate(sym([(0.12, -0.01), (0.12, -0.075), (0.09, -0.1), (0.0, -0.1)]), 0.01, xmin=0.08)
    p.plate(rect(-0.04, -0.11, 0.04, -0.075, 0.004), 0.022, material='metal', xmin=0.06)
    return p.done()


PADS = dict(ribbed=ribbed, tiered=tiered, inset=inset, device=device, beacon=beacon, peaked=peaked,
            antenna=antenna, handle=handle, crimsonfacet=crimsonfacet)

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir = argv[0]
    ids = list(PADS) if len(argv) < 2 or argv[1] == 'all' else argv[1].split(',')
    want_preview = len(argv) > 2 and argv[2] == 'preview'
    os.makedirs(out_dir, exist_ok=True)
    for pid in ids:
        reset()
        parts = PADS[pid]()
        print('TRIS', pid, sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
        if want_preview:
            # views like the sheets: outer face, 3/4, from the character's front, 3/4 back, inside
            for i, cp in enumerate([(0.75, 0.0, 0.03), (0.55, -0.5, 0.1), (0.0, -0.75, 0.03), (0.5, 0.55, 0.1), (-0.75, 0.0, 0.03)]):
                preview(os.path.join(out_dir, f'pad_{pid}_{i}.png'), cam_pos=cp, res=240, samples=12, lens=70)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'pad_{pid}.glb'))
