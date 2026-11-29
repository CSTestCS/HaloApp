# Spartan chest armour fitted to the app torso. Layout follows each concept sheet in broad strokes
# (plate placement, collar height, arm openings); the detailing is original.
# Chest space (Blender): X = character's left/right, Z up (same units as the app chest group), -Y forward.
#   blender -b --factory-startup -P chests.py -- out_dir [ids|all] [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from lib import reset, link, mat, apply_mods, prism, finish, box, cyl, bake_ao, export_glb, preview, smooth, fix_normals
from pads import boolean, BIG

# torso radius profile (r, height) from the app, and its x / depth scale
TORSO = [(0.125, -0.09), (0.13, -0.02), (0.118, 0.08), (0.122, 0.16), (0.138, 0.26), (0.15, 0.34), (0.148, 0.4),
         (0.13, 0.45), (0.09, 0.49), (0.055, 0.51)]
SX, SY = 1.32, 0.86
N = 40


def torso_solid(t, name, material='primary', z0=-0.09, z1=0.51):
    bm = bmesh.new(); rings = []
    pts = [(r, z) for (r, z) in TORSO if z0 - 1e-6 <= z <= z1 + 1e-6]
    for (r, z) in pts:
        rr = r + t
        rings.append([bm.verts.new((math.sin(a) * rr * SX, -math.cos(a) * rr * SY, z)) for a in [i * 2 * math.pi / N for i in range(N)]])
    for i in range(len(rings) - 1):
        for j in range(N):
            bm.faces.new((rings[i][j], rings[i][(j + 1) % N], rings[i + 1][(j + 1) % N], rings[i + 1][j]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me)); o.data.materials.append(mat(material))
    sub = o.modifiers.new('s', 'SUBSURF'); sub.levels = 1; apply_mods(o)
    return o


def ext_top(t, name, material='primary'):
    """torso solid extended upward so collar plates have something to cut from above the shoulders"""
    o = torso_solid(t, name, material)
    return o


def mirror(half):
    return [(-x, z) for (x, z) in half[::-1] if x != 0] + list(half)


def rect(x0, z0, x1, z1, c=0.006):
    return [(x0 + c, z0), (x1 - c, z0), (x1, z0 + c), (x1, z1 - c), (x1 - c, z1), (x0 + c, z1), (x0, z1 - c), (x0, z0 + c)]


FRONT = [(-BIG, -BIG), (BIG, -BIG), (BIG, 0.0), (-BIG, 0.0)]      # XY: y < 0 (front half)
BACK = [(-BIG, 0.0), (BIG, 0.0), (BIG, BIG), (-BIG, BIG)]


class Chest:
    def __init__(self):
        self.parts = []
        # dark undersuit with a neck ring
        self.parts.append(torso_solid(0.004, 'suit', 'dark'))
        self.parts.append(cyl('neck', 0.062, 0.07, (0, 0.005, 0.52), material='dark', seg=24, bevel=0.004))

    def plate(self, t, xz=None, yz=None, xy=None, material='primary', depth=0.014, bevel=0.003, z0=-0.09):
        g = torso_solid(t, 'plate', material, z0=z0)
        for pts, plane in ((xz, 'XZ'), (yz, 'YZ'), (xy, 'XY')):
            if pts:
                boolean(g, prism(pts, plane, -BIG, BIG), 'INTERSECT')
                if len(g.data.vertices) < 8:
                    bpy.data.objects.remove(g, do_unlink=True); return None
        boolean(g, torso_solid(t - depth, 'inner'), 'DIFFERENCE')
        finish(g, bevel, 2, 30); self.parts.append(g)
        return g

    def cut(self, target, pts, plane, a=-BIG, b=BIG):
        if target:
            boolean(target, prism(pts, plane, a, b), 'DIFFERENCE', 'dark')

    def yokes(self, t, x0, x1, h, material='primary', slots=True):
        """raised collar towers over each collarbone: thick plates that follow the torso, sloping
        up from the chest and back down over the shoulder blades"""
        out = []
        prof = [(-0.2, 0.36), (-0.12, 0.4), (-0.06, 0.47), (0.06, 0.47), (0.12, 0.4), (0.2, 0.36), (0.2, BIG), (-0.2, BIG)]
        for s in (1, -1):
            xs = sorted((s * x0, s * x1))
            o = self.plate(t + h * 0.5, xz=[(xs[0], 0.3), (xs[1], 0.3), (xs[1], BIG), (xs[0], BIG)], yz=prof, material=material,
                           depth=0.02 + h * 0.5, bevel=0.004)
            if o and slots:
                self.cut(o, rect(xs[0] + 0.02, 0.43, xs[1] - 0.02, 0.442, 0.003), 'XZ', -BIG, 0)
            out.append(o)
        return out

    def add(self, o):
        self.parts.append(o); return o

    def done(self):
        for p in self.parts:
            apply_mods(p); fix_normals(p)
        return self.parts


# common outlines (front view, XZ)
SIDES = mirror([(0.21, 0.32), (0.22, 0.18), (0.17, 0.1), (0.0, 0.1)])


def bastionplate():
    c = Chest()
    c.plate(0.026, xz=mirror([(0.06, 0.47), (0.13, 0.46), (0.2, 0.4), (0.21, 0.26), (0.15, 0.2), (0.0, 0.2)]), xy=FRONT, depth=0.02)
    lb = c.plate(0.042, xz=mirror([(0.05, 0.28), (0.07, 0.24), (0.05, 0.19), (0.0, 0.19)]), xy=FRONT, material='metal')
    c.plate(0.02, xz=mirror([(0.1, 0.19), (0.1, 0.1), (0.0, 0.1)]), xy=FRONT, depth=0.014)
    for s in (1, -1):
        g = c.plate(0.03, xz=[(s * 0.15, 0.37), (s * 0.205, 0.37), (s * 0.205, 0.28), (s * 0.15, 0.28)], xy=FRONT)
        for z in (0.29, 0.315, 0.34):
            c.cut(g, [(min(s * 0.16, s * 0.2), z), (max(s * 0.16, s * 0.2), z), (max(s * 0.16, s * 0.2), z + 0.01), (min(s * 0.16, s * 0.2), z + 0.01)], 'XZ', -BIG, 0)
    c.plate(0.024, xz=mirror([(0.18, 0.47), (0.2, 0.3), (0.16, 0.16), (0.0, 0.16)]), xy=BACK)
    c.yokes(0.03, 0.07, 0.15, 0.07)
    return c.done()


def rockslide():
    c = Chest()
    for i, (z0, z1, w) in enumerate(((0.36, 0.46, 0.2), (0.27, 0.36, 0.2), (0.19, 0.27, 0.17), (0.11, 0.19, 0.12))):
        for s in (1, -1):
            pts = [(s * 0.008, z0), (s * w, z0 + 0.01), (s * (w + 0.01), z1 - 0.012), (s * (w - 0.03), z1), (s * 0.008, z1)]
            c.plate(0.03 - i * 0.003, xz=pts if s > 0 else pts[::-1], xy=FRONT, depth=0.018)
    c.plate(0.028, xz=mirror([(0.2, 0.46), (0.21, 0.24), (0.15, 0.14), (0.0, 0.14)]), xy=BACK)
    c.plate(0.04, xz=mirror([(0.2, 0.5), (0.19, 0.44), (0.0, 0.44)]), material='primary', depth=0.03)
    return c.done()


def carrier():
    c = Chest()
    for s in (1, -1):
        pts = [(s * 0.03, 0.2), (s * 0.18, 0.21), (s * 0.205, 0.3), (s * 0.18, 0.44), (s * 0.08, 0.465), (s * 0.03, 0.44)]
        c.plate(0.026, xz=pts if s > 0 else pts[::-1], xy=FRONT)
    c.plate(0.036, xz=rect(-0.022, 0.12, 0.022, 0.5, 0.004), xy=FRONT, material='dark', depth=0.02)
    for z in (0.22, 0.3, 0.38):
        c.add(box('buckle', (0.06, 0.02, 0.026), (0, -0.172 + (0.02 if z > 0.35 else 0.0), z), material='metal', bevel=0.004))
    c.plate(0.024, xz=mirror([(0.19, 0.46), (0.2, 0.26), (0.15, 0.15), (0.0, 0.15)]), xy=BACK)
    c.yokes(0.03, 0.08, 0.16, 0.05)
    for s in (1, -1):
        c.plate(0.024, xz=[(s * 0.17, 0.3), (s * 0.23, 0.3), (s * 0.23, 0.14), (s * 0.17, 0.14)])
    return c.done()


def sensorrig():
    c = Chest()
    for s in (1, -1):
        pts = [(s * 0.01, 0.27), (s * 0.17, 0.25), (s * 0.205, 0.32), (s * 0.19, 0.44), (s * 0.08, 0.465), (s * 0.01, 0.44)]
        c.plate(0.028, xz=pts if s > 0 else pts[::-1], xy=FRONT)
    c.plate(0.022, xz=mirror([(0.13, 0.25), (0.11, 0.12), (0.0, 0.12)]), xy=FRONT)
    c.add(box('sensorbar', (0.2, 0.05, 0.05), (0, -0.148, 0.215), material='dark', bevel=0.008))
    for x in (-0.06, 0.0, 0.06):
        c.add(cyl('lens', 0.017, 0.02, (x, -0.175, 0.215), (90, 0, 0), 'metal', seg=16, bevel=0.002))
        c.add(cyl('glass', 0.011, 0.02, (x, -0.181, 0.215), (90, 0, 0), 'glow', seg=16))
    c.plate(0.024, xz=mirror([(0.19, 0.46), (0.2, 0.26), (0.15, 0.15), (0.0, 0.15)]), xy=BACK)
    c.yokes(0.03, 0.07, 0.15, 0.07)
    return c.done()


def wedge():
    c = Chest()
    c.plate(0.03, xz=mirror([(0.085, 0.47), (0.2, 0.47), (0.2, 0.3), (0.11, 0.16), (0.05, 0.12), (0.0, 0.12)]), xy=FRONT, depth=0.02)
    c.cut(c.parts[-1], mirror([(0.03, 0.47), (0.0, 0.36)]) + [(0.0, 0.36)], 'XZ', -BIG, 0)
    for s in (1, -1):
        c.add(box('light', (0.024, 0.012, 0.01), (s * 0.16, -0.155, 0.27), material='glow', bevel=0.002))
    c.add(box('clight', (0.05, 0.012, 0.014), (0, -0.16, 0.15), material='glow', bevel=0.003))
    c.plate(0.026, xz=mirror([(0.2, 0.47), (0.2, 0.26), (0.13, 0.13), (0.0, 0.13)]), xy=BACK)
    c.yokes(0.034, 0.08, 0.17, 0.1)
    return c.done()


def desertcarrier():
    c = Chest()
    c.plate(0.026, xz=mirror([(0.07, 0.46), (0.17, 0.45), (0.2, 0.38), (0.2, 0.22), (0.0, 0.22)]), xy=FRONT)
    p = c.plate(0.04, xz=mirror([(0.06, 0.34), (0.07, 0.27), (0.04, 0.24), (0.0, 0.24)]), xy=FRONT)
    for (x, z) in ((-0.02, 0.3), (0.02, 0.3), (0.0, 0.28), (0.0, 0.32)):
        c.cut(p, rect(x - 0.005, z - 0.005, x + 0.005, z + 0.005, 0.001), 'XZ', -BIG, 0)
    for s in (1, -1):
        c.plate(0.036, xz=[(s * 0.09, 0.44), (s * 0.15, 0.44), (s * 0.15, 0.36), (s * 0.09, 0.36)] if s > 0 else
                [(s * 0.15, 0.44), (s * 0.09, 0.44), (s * 0.09, 0.36), (s * 0.15, 0.36)], xy=FRONT, material='secondary')
        c.add(box('clip', (0.03, 0.05, 0.05), (s * 0.205, -0.03, 0.27), material='dark', bevel=0.006))
    c.plate(0.02, xz=mirror([(0.12, 0.22), (0.1, 0.12), (0.0, 0.12)]), xy=FRONT)
    c.plate(0.026, xz=mirror([(0.2, 0.47), (0.2, 0.24), (0.14, 0.15), (0.0, 0.15)]), xy=BACK)
    c.plate(0.03, xz=mirror([(0.16, 0.5), (0.18, 0.45), (0.0, 0.45)]), depth=0.024)
    return c.done()


def bracerplate():
    c = Chest()
    for s in (1, -1):
        pts = [(s * 0.012, 0.26), (s * 0.17, 0.26), (s * 0.2, 0.34), (s * 0.18, 0.45), (s * 0.07, 0.47), (s * 0.012, 0.44)]
        g = c.plate(0.028, xz=pts if s > 0 else pts[::-1], xy=FRONT)
        for k in range(3):
            x = s * (0.05 + k * 0.025)
            c.cut(g, rect(min(x, x + s * 0.01), 0.3, max(x, x + s * 0.01), 0.4, 0.002), 'XZ', -BIG, 0)
    c.plate(0.022, xz=mirror([(0.15, 0.26), (0.12, 0.12), (0.0, 0.12)]), xy=FRONT)
    for s in (1, -1):
        c.add(box('bclip', (0.04, 0.014, 0.03), (s * 0.13, -0.142, 0.2), material='metal', bevel=0.004))
        c.add(box('blamp', (0.02, 0.006, 0.01), (s * 0.13, -0.15, 0.2), material='accentWhite', bevel=0.002))
    c.plate(0.026, xz=mirror([(0.2, 0.47), (0.2, 0.25), (0.14, 0.14), (0.0, 0.14)]), xy=BACK)
    c.yokes(0.03, 0.06, 0.14, 0.045, slots=False)
    return c.done()


def shadowplate():
    c = Chest()
    c.plate(0.024, xz=mirror([(0.08, 0.46), (0.18, 0.45), (0.21, 0.36), (0.2, 0.2), (0.0, 0.2)]), xy=FRONT)
    c.plate(0.04, xz=rect(-0.075, 0.24, 0.075, 0.37, 0.012), xy=FRONT, depth=0.02)
    # diagonal sling strap from the right shoulder to the left hip
    strap = [(-0.2, 0.14), (-0.15, 0.12), (0.16, 0.46), (0.11, 0.48)]
    c.plate(0.05, xz=strap, xy=FRONT, material='dark', depth=0.012)
    c.plate(0.05, xz=strap, xy=BACK, material='dark', depth=0.012)
    c.add(box('slingbox', (0.05, 0.03, 0.05), (0.11, -0.155, 0.42), material='metal', bevel=0.005))
    c.plate(0.02, xz=mirror([(0.11, 0.2), (0.1, 0.11), (0.0, 0.11)]), xy=FRONT)
    c.plate(0.026, xz=mirror([(0.2, 0.47), (0.2, 0.24), (0.14, 0.14), (0.0, 0.14)]), xy=BACK)
    c.plate(0.032, xz=mirror([(0.18, 0.51), (0.2, 0.44), (0.0, 0.44)]), depth=0.026)
    return c.done()


CHESTS = dict(bastionplate=bastionplate, rockslide=rockslide, carrier=carrier, sensorrig=sensorrig, wedge=wedge,
              desertcarrier=desertcarrier, bracerplate=bracerplate, shadowplate=shadowplate)

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir = argv[0]
    ids = list(CHESTS) if len(argv) < 2 or argv[1] == 'all' else argv[1].split(',')
    want_preview = len(argv) > 2 and argv[2] == 'preview'
    os.makedirs(out_dir, exist_ok=True)
    for cid in ids:
        reset()
        parts = CHESTS[cid]()
        print('TRIS', cid, sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
        if want_preview:
            for i, cp in enumerate([(0.0, -1.1, 0.33), (0.75, -0.8, 0.4), (1.1, 0.0, 0.33), (0.75, 0.8, 0.4), (0.0, 1.1, 0.33)]):
                preview(os.path.join(out_dir, f'chest_{cid}_{i}.png'), cam_pos=cp, target=(0, 0, 0.3), res=240, samples=12, lens=60)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'chest_{cid}.glb'))
