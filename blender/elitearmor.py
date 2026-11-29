# Elite helmets, harnesses and pauldrons. Shapes follow the concept sheets in broad strokes
# (swept crests, layered two-tone plates, hooded spike pad); detailing is original.
# Built in the app's frames (Blender X = app x, Z = app y/up, -Y = app +z/forward):
#   helmets  - head group space (head runs forward along -Y, snout at Y = -0.142)
#   harness  - chest-anchor space (squashed sphere, centre Z = -0.02)
#   pads     - pauldron root space (dome of radius 0.15 round Z, +X outward)
#   blender -b --factory-startup -P elitearmor.py -- out_dir [ids|all] [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from lib import reset, link, mat, apply_mods, prism, finish, box, cyl, bake_ao, export_glb, preview, fix_normals
from pads import boolean, BIG

HEAD = [(0.0, -0.095), (0.08, -0.08), (0.105, -0.04), (0.11, 0.0), (0.1, 0.05), (0.08, 0.092), (0.052, 0.12), (0.026, 0.136), (0.004, 0.142)]
N = 36


def loft(rings, name, material):
    """rings: list of lists of (x, y, z); closed tube with end caps"""
    bm = bmesh.new()
    vs = [[bm.verts.new(p) for p in r] for r in rings]
    n = len(vs[0])
    for i in range(len(vs) - 1):
        for j in range(n):
            bm.faces.new((vs[i][j], vs[i][(j + 1) % n], vs[i + 1][(j + 1) % n], vs[i + 1][j]))
    bm.faces.new(vs[0][::-1]); bm.faces.new(vs[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me)); o.data.materials.append(mat(material))
    s = o.modifiers.new('s', 'SUBSURF'); s.levels = 1; apply_mods(o)
    return o


def head_solid(t, name='head', material='primary'):
    rings = []
    for (r, v) in HEAD:
        rr = r + t
        rings.append([(math.sin(a) * rr * 1.2, -v, math.cos(a) * rr * 0.594) for a in [i * 2 * math.pi / N for i in range(N)]])
    return loft(rings, name, material)


def ellipsoid(rx, ry, rz, cz, name, material='primary'):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=20, radius=1)
    o = bpy.context.object; o.name = name
    o.scale = (rx, ry, rz); o.location = (0, 0, cz)
    bpy.ops.object.transform_apply(location=True, scale=True)
    o.data.materials.append(mat(material))
    return o


class Carver:
    def __init__(self, solid):
        self.solid = solid      # solid(t, name, material) -> grown base shape
        self.parts = []

    def plate(self, t, xz=None, yz=None, xy=None, material='primary', depth=0.016, bevel=0.003, zr=None):
        g = self.solid(t, 'plate', material)
        for pts, plane in ((xz, 'XZ'), (yz, 'YZ'), (xy, 'XY')):
            if pts:
                a, b = (zr if (plane == 'XY' and zr) else (-BIG, BIG))
                boolean(g, prism(pts, plane, a, b), 'INTERSECT')
                if len(g.data.vertices) < 8:
                    bpy.data.objects.remove(g, do_unlink=True); return None
        boolean(g, self.solid(t - depth, 'inner', 'primary'), 'DIFFERENCE')
        finish(g, bevel, 2, 30); self.parts.append(g)
        return g

    def blade(self, prof, x, width, material='primary', tilt=0.0, plane='YZ', bevel=0.004):
        """flat swept blade: a side-view polygon extruded `width` across X, tapered by a bevel"""
        o = prism(prof, plane, x - width / 2, x + width / 2, 'blade')
        o.data.materials.append(mat(material))
        o.rotation_euler = (0, tilt, 0); bpy.context.view_layer.objects.active = o
        o.select_set(True); bpy.ops.object.transform_apply(rotation=True); o.select_set(False)
        finish(o, bevel, 2, 30); self.parts.append(o)
        return o

    def cut(self, target, pts, plane, a=-BIG, b=BIG):
        if target:
            boolean(target, prism(pts, plane, a, b), 'DIFFERENCE', 'dark')

    def add(self, o):
        self.parts.append(o); return o

    def done(self):
        for p in self.parts:
            apply_mods(p); fix_normals(p)
        return self.parts


def mirror(half):
    return [(-x, z) for (x, z) in half[::-1] if x != 0] + list(half)


def side(pts, s):
    q = [(s * x, y) for (x, y) in pts]
    return q if s > 0 else q[::-1]


TOP = [(-BIG, 0.0), (BIG, 0.0), (BIG, BIG), (-BIG, BIG)]   # XZ: z > 0


# ------------------------------------------------------------------------------------ helmets
def bloodfang():
    c = Carver(head_solid)
    c.plate(0.02, xz=[(-BIG, -0.01), (BIG, -0.01), (BIG, BIG), (-BIG, BIG)], material='primary', depth=0.018)
    c.plate(0.032, xy=mirror([(0.03, -0.15), (0.05, -0.06), (0.03, 0.0), (0.0, 0.0)]), xz=TOP, material='primary')
    for s in (1, -1):
        b = c.plate(0.036, xy=side([(0.07, -0.08), (0.15, -0.04), (0.15, 0.02), (0.1, 0.03), (0.06, -0.02)], s), xz=[(-BIG, 0.0), (BIG, 0.0), (BIG, BIG), (-BIG, BIG)])
        c.add(box('eye', (0.012, 0.03, 0.007), (s * 0.15, -0.035, 0.012), (0, 0, s * -25), material='glow', bevel=0.002))
        jg = c.plate(0.03, xy=side([(0.1, -0.1), (0.17, -0.06), (0.17, 0.04), (0.1, 0.04)], s), xz=[(-BIG, -0.07), (BIG, -0.07), (BIG, 0.012), (-BIG, 0.012)])
        for k, y in enumerate((-0.09, -0.06)):
            bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=0.008 - k * 0.001, depth=0.045 - k * 0.008, location=(s * 0.13, y, -0.055))
            t = bpy.context.object; t.rotation_euler = (math.pi, 0, 0); bpy.ops.object.transform_apply(rotation=True)
            t.data.materials.append(mat('tooth')); c.add(t)
    # swept blades rising back off the crown
    for x, sc, tilt in ((0.0, 1.0, 0.0), (0.06, 0.8, -0.3), (-0.06, 0.8, 0.3)):
        prof = [(-0.09 * sc, 0.03), (0.04, 0.035), (0.12 + 0.16 * sc, 0.06 + 0.12 * sc), (0.08 + 0.14 * sc, 0.07 + 0.13 * sc), (0.0, 0.1 * sc + 0.02)]
        c.blade(prof, x, 0.036 * sc, 'primary', tilt, bevel=0.008)
        c.blade([(-0.04 * sc, 0.05), (0.05, 0.055), (0.1 + 0.14 * sc, 0.07 + 0.11 * sc), (0.0, 0.09 * sc + 0.03)], x, 0.04 * sc, 'secondary', tilt, bevel=0.006)
    return c.done()


def stormcrest():
    c = Carver(head_solid)
    c.plate(0.02, xz=[(-BIG, -0.01), (BIG, -0.01), (BIG, BIG), (-BIG, BIG)], material='secondary', depth=0.018)
    c.plate(0.034, xy=mirror([(0.04, -0.16), (0.07, -0.05), (0.05, 0.1), (0.0, 0.1)]), xz=TOP, material='primary')
    for s in (1, -1):
        c.plate(0.03, xy=side([(0.06, -0.09), (0.15, -0.05), (0.16, 0.06), (0.08, 0.02)], s), xz=TOP, material='secondary')
        c.add(box('eye', (0.012, 0.028, 0.007), (s * 0.15, -0.04, 0.01), (0, 0, s * -25), material='glow', bevel=0.002))
        for y in (-0.07, -0.04, -0.01):
            c.add(box('bar', (0.014, 0.016, 0.07), (s * 0.15, y, -0.05), material='primary', bevel=0.004))
    # tall two-tone cowl fin swept back over the head
    c.blade([(-0.13, 0.03), (0.04, 0.05), (0.26, 0.15), (0.3, 0.2), (0.1, 0.16), (-0.08, 0.1)], 0.0, 0.09, 'primary', bevel=0.012)
    c.blade([(-0.09, 0.07), (0.06, 0.09), (0.25, 0.17), (0.09, 0.15), (-0.05, 0.11)], 0.0, 0.096, 'secondary', bevel=0.01)
    for s in (1, -1):
        c.blade([(-0.04, 0.03), (0.08, 0.04), (0.22, 0.1), (0.06, 0.075)], s * 0.09, 0.035, 'secondary', s * -0.35, bevel=0.008)
    return c.done()


# ------------------------------------------------------------------------------------ harnesses
def harness_solid(t, name='h', material='primary'):
    r = 0.25 + t
    return ellipsoid(r * 1.08, r * 0.8, r * 0.85, -0.02, name, material)


def harness_base(c, two=False):
    c.add(harness_solid(0.004, 'suit', 'dark'))
    for s in (1, -1):
        pec = side([(0.015, -0.1), (0.2, -0.05), (0.25, 0.05), (0.2, 0.15), (0.06, 0.18), (0.015, 0.13)], s)
        p = c.plate(0.03, xz=pec, xy=[(-BIG, -BIG), (BIG, -BIG), (BIG, 0.0), (-BIG, 0.0)], depth=0.022)
        c.add(box('slit', (0.08, 0.01, 0.01), (s * 0.12, -0.215, 0.035), (0, 0, 0), material='glow', bevel=0.003)).rotation_euler = (0.15, 0, s * 0.35)
    c.plate(0.04, xz=[(-0.018, -0.17), (0.018, -0.17), (0.022, 0.16), (-0.022, 0.16)], xy=[(-BIG, -BIG), (BIG, -BIG), (BIG, 0.0), (-BIG, 0.0)],
            material='secondary' if two else 'dark', depth=0.02)
    c.plate(0.03, xz=mirror([(0.21, 0.17), (0.24, 0.05), (0.2, -0.12), (0.0, -0.12)]), xy=[(-BIG, 0.0), (BIG, 0.0), (BIG, BIG), (-BIG, BIG)])
    for i in range(2):
        w = 0.13 - i * 0.02
        c.plate(0.026, xz=[(-w, -0.24 + i * 0.045), (w, -0.24 + i * 0.045), (w, -0.2 + i * 0.045), (-w, -0.2 + i * 0.045)],
                xy=[(-BIG, -BIG), (BIG, -BIG), (BIG, 0.02), (-BIG, 0.02)], material='secondary' if (two and i == 0) else 'primary')


def bloodplate():
    c = Carver(harness_solid)
    harness_base(c)
    # high collar: a thick raised ring round the neck opening, open at the front
    col = cyl('collar', 0.165, 0.11, (0, 0.02, 0.17), material='primary', seg=10, bevel=0.0)
    col.rotation_euler = (math.radians(-12), 0, 0); bpy.context.view_layer.objects.active = col
    col.select_set(True); bpy.ops.object.transform_apply(rotation=True); col.select_set(False)
    col.scale = (1.15, 0.95, 1.0); apply_mods(col)
    bpy.context.view_layer.objects.active = col; col.select_set(True); bpy.ops.object.transform_apply(scale=True); col.select_set(False)
    boolean(col, cyl('neckhole', 0.12, 0.5, (0, 0.03, 0.2), material='dark', seg=28), 'DIFFERENCE', 'dark')
    boolean(col, prism([(-0.06, -BIG), (0.06, -BIG), (0.03, -0.1), (-0.03, -0.1)], 'XY', -BIG, BIG), 'DIFFERENCE', 'dark')
    boolean(col, harness_solid(-0.01, 'hin'), 'DIFFERENCE')
    finish(col, 0.005, 2, 30); c.add(col)
    for s in (1, -1):
        c.plate(0.045, xz=side([(0.06, 0.1), (0.19, 0.08), (0.22, 0.15), (0.08, 0.19)], s), xy=[(-BIG, -BIG), (BIG, -BIG), (BIG, 0.04), (-BIG, 0.04)])
    return c.done()


def tidewall():
    c = Carver(harness_solid)
    harness_base(c, two=True)
    for s in (1, -1):
        c.plate(0.05, xz=side([(0.05, 0.08), (0.2, 0.06), (0.24, 0.13), (0.07, 0.18)], s), xy=[(-BIG, -BIG), (BIG, -BIG), (BIG, 0.04), (-BIG, 0.04)], material='secondary')
        c.plate(0.045, xz=side([(0.12, -0.13), (0.25, -0.07), (0.27, -0.0), (0.14, -0.06)], s), material='secondary')
        c.add(box('seam', (0.1, 0.008, 0.008), (s * 0.15, -0.205, 0.075), material='glow', bevel=0.002)).rotation_euler = (0.2, 0, s * 0.2)
    c.plate(0.04, xz=mirror([(0.13, 0.22), (0.16, 0.17), (0.0, 0.15)]), material='secondary', depth=0.03)
    return c.done()


# ------------------------------------------------------------------------------------ pauldrons
def pad_solid(t, name='p', material='primary'):
    r = 0.152 + t
    o = ellipsoid(r, r, r, -0.02, name, material)
    boolean(o, box('cut', (1, 1, 1), (0, 0, -0.52)), 'DIFFERENCE')
    return o


def hoodspike():
    c = Carver(pad_solid)
    c.add(pad_solid(0.002, 'liner', 'dark'))
    c.plate(0.024, xz=[(-BIG, -0.02), (BIG, -0.02), (BIG, BIG), (-BIG, BIG)], depth=0.02)
    # hood rising to a forward-hooked point
    bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=0.12, radius2=0.004, depth=0.26, location=(0, -0.02, 0.2))
    spike = bpy.context.object; spike.name = 'spike'
    spike.rotation_euler = (math.radians(-28), 0, math.radians(45)); spike.scale = (1.0, 1.3, 1.0)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    spike.data.materials.append(mat('primary'))
    boolean(spike, pad_solid(-0.01, 'pin'), 'DIFFERENCE')
    finish(spike, 0.005, 2, 30); c.add(spike)
    c.plate(0.04, xz=[(-0.035, 0.0), (0.035, 0.0), (0.02, BIG), (-0.02, BIG)], yz=[(-0.2, -0.02), (0.12, -0.02), (0.12, BIG), (-0.2, BIG)], material='secondary')
    bpy.ops.mesh.primitive_torus_add(major_radius=0.022, minor_radius=0.005, location=(0.172, -0.03, 0.04), rotation=(0, math.radians(90), 0))
    t = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True); t.data.materials.append(mat('secondary')); c.add(t)
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.012, location=(0.172, -0.03, 0.04)); e = bpy.context.object
    bpy.ops.object.transform_apply(location=True); e.data.materials.append(mat('glow')); c.add(e)
    return c.done()


def sweptcrown():
    c = Carver(pad_solid)
    c.add(pad_solid(0.002, 'liner', 'dark'))
    c.plate(0.026, xz=[(-BIG, -0.02), (BIG, -0.02), (BIG, BIG), (-BIG, BIG)], depth=0.022)
    c.plate(0.04, yz=[(-0.06, 0.06), (0.06, 0.06), (0.04, BIG), (-0.04, BIG)], material='secondary')
    for s in (1, -1):
        c.blade([(s * 0.02, 0.02), (s * 0.12, 0.03), (s * 0.24, 0.1), (s * 0.12, 0.08)] if s > 0 else
                [(s * 0.12, 0.08), (s * 0.24, 0.1), (s * 0.12, 0.03), (s * 0.02, 0.02)], 0.12, 0.03, 'secondary')
    c.plate(0.03, xz=[(-BIG, -0.005), (BIG, -0.005), (BIG, 0.006), (-BIG, 0.006)], material='glow', depth=0.008, bevel=0.001)
    return c.done()


PIECES = {'ehelm_bloodfang': bloodfang, 'ehelm_stormcrest': stormcrest, 'eharn_bloodplate': bloodplate,
          'eharn_tidewall': tidewall, 'epad_hoodspike': hoodspike, 'epad_sweptcrown': sweptcrown}
VIEWS = {'ehelm': ([(0.55, -0.55, 0.2), (0.0, -0.8, 0.1), (0.8, 0.0, 0.1), (0.4, 0.6, 0.35)], (0, 0, 0.03)),
         'eharn': ([(0.8, -1.0, 0.25), (0.0, -1.3, 0.1), (1.3, 0.0, 0.1), (0.0, 1.3, 0.2)], (0, 0, 0.0)),
         'epad': ([(0.8, -0.6, 0.3), (0.0, -0.9, 0.1), (0.9, 0.0, 0.1), (0.0, 0.9, 0.2)], (0, 0, 0.06))}

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir = argv[0]
    ids = list(PIECES) if len(argv) < 2 or argv[1] == 'all' else argv[1].split(',')
    want_preview = len(argv) > 2 and argv[2] == 'preview'
    os.makedirs(out_dir, exist_ok=True)
    for pid in ids:
        reset()
        parts = PIECES[pid]()
        print('TRIS', pid, sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
        if want_preview:
            cams, tgt = VIEWS[pid.split('_')[0]]
            for i, cp in enumerate(cams):
                preview(os.path.join(out_dir, f'{pid}_{i}.png'), cam_pos=cp, target=tgt, res=240, samples=12, lens=60)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'{pid}.glb'))
