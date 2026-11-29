# Spartan body segments (undersuit + armour plates), one model per rig bone, built in that bone's
# local frame: Blender Z = bone up, -Y = forward, +X = the limb's outer side (mirrored in the app
# for the right side). Original design.
#   blender -b --factory-startup -P bodies.py -- out_dir [ids|all] [preview]
import sys, os, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from lib import reset, link, mat, apply_mods, prism, finish, box, cyl, bake_ao, export_glb, preview, fix_normals, smooth
from pads import boolean, BIG

TORSO = [(0.125, -0.09), (0.13, -0.02), (0.118, 0.08), (0.122, 0.16), (0.138, 0.26), (0.15, 0.34), (0.148, 0.4), (0.13, 0.45), (0.09, 0.49), (0.055, 0.51)]
THIGH = [(0.055, -0.44), (0.062, -0.39), (0.074, -0.28), (0.084, -0.15), (0.088, -0.06), (0.08, 0.0), (0.06, 0.03)]
SHIN = [(0.038, -0.43), (0.042, -0.37), (0.058, -0.24), (0.066, -0.14), (0.06, -0.05), (0.052, 0.0)]
UPPER = [(0.044, -0.29), (0.05, -0.23), (0.058, -0.13), (0.062, -0.06), (0.062, 0.0)]
FORE = [(0.034, -0.26), (0.038, -0.22), (0.05, -0.12), (0.052, -0.05), (0.046, 0.0)]
PELVIS = [(0.1, -0.12), (0.135, -0.06), (0.14, 0.0), (0.13, 0.07)]


def rev(prof, t, name, material, n=24, sx=1.0, sy=1.0, subdiv=1, cz=0.0):
    """closed solid of revolution about Z: prof [(r, z)] ascending z, pushed out by t"""
    bm = bmesh.new(); rings = []
    for (r, z) in prof:
        rr = max(r + t, 0.002)
        rings.append([bm.verts.new((math.sin(a) * rr * sx, -math.cos(a) * rr * sy, z + cz)) for a in [i * 2 * math.pi / n for i in range(n)]])
    for i in range(len(rings) - 1):
        for j in range(n):
            bm.faces.new((rings[i][j], rings[i][(j + 1) % n], rings[i + 1][(j + 1) % n], rings[i + 1][j]))
    bm.faces.new(rings[0][::-1]); bm.faces.new(rings[-1])
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me)); o.data.materials.append(mat(material))
    if subdiv:
        s = o.modifiers.new('s', 'SUBSURF'); s.levels = subdiv; apply_mods(o)
    return o


def wedge(a0, a1, steps=12):
    """XY polygon covering angles a0..a1 (degrees; 0 = front -Y, +90 = outer +X)"""
    pts = [(0.0, 0.0)]
    for i in range(steps + 1):
        a = math.radians(a0 + (a1 - a0) * i / steps)
        pts.append((math.sin(a) * 0.6, -math.cos(a) * 0.6))
    return pts


class Seg:
    def __init__(self, prof, sx=1.0, sy=1.0, cz=0.0):
        self.prof, self.sx, self.sy, self.cz = prof, sx, sy, cz
        self.parts = []

    def suit(self, ribs=()):
        o = rev(self.prof, 0.0, 'suit', 'suit', 24, self.sx, self.sy, 1, self.cz)
        smooth(o, 50); self.parts.append(o)
        for z in ribs:
            r = rev(self.prof, 0.003, 'rib', 'dark', 24, self.sx, self.sy, 1, self.cz)
            boolean(r, prism([(-BIG, -BIG), (BIG, -BIG), (BIG, BIG), (-BIG, BIG)], 'XY', z, z + 0.008), 'INTERSECT')
            boolean(r, rev(self.prof, -0.004, 'in', 'dark', 24, self.sx, self.sy, 1, self.cz), 'DIFFERENCE')
            smooth(r, 50); self.parts.append(r)
        return o

    def plate(self, t, a0, a1, z0, z1, material='primary', depth=None, n=14, prof=None, bevel=0.003, grooves=()):
        """faceted plate: the limb grown by t (n facets round), cut to an angle range and a height band"""
        g = rev(prof or self.prof, t, 'plate', material, n, self.sx, self.sy, 0, self.cz)
        boolean(g, prism(wedge(a0, a1), 'XY', z0, z1), 'INTERSECT')
        if len(g.data.vertices) < 8:
            bpy.data.objects.remove(g, do_unlink=True); return None
        boolean(g, rev(prof or self.prof, t - (depth or t + 0.002), 'in', 'primary', 24, self.sx, self.sy, 1, self.cz), 'DIFFERENCE')
        for gz in grooves:
            boolean(g, prism([(-BIG, -BIG), (BIG, -BIG), (BIG, BIG), (-BIG, BIG)], 'XY', gz, gz + 0.006), 'DIFFERENCE', 'dark')
        finish(g, bevel, 2, 30); self.parts.append(g)
        return g

    def add(self, o):
        self.parts.append(o); return o

    def done(self):
        for p in self.parts:
            apply_mods(p); fix_normals(p)
        return self.parts


def thigh():
    s = Seg(THIGH, 1.0, 1.05)
    s.suit(ribs=(-0.42, -0.02))
    s.plate(0.018, -80, 70, -0.38, -0.05, grooves=(-0.3,))
    s.plate(0.032, 60, 120, -0.31, -0.08, 'secondary')
    s.add(box('pocket', (0.016, 0.07, 0.06), (0.118, -0.0, -0.2), material='dark', bevel=0.005))
    s.plate(0.013, 150, 215, -0.34, -0.12)
    return s.done()


def shin():
    s = Seg(SHIN)
    s.suit(ribs=(-0.41,))
    k = cyl('kneeJ', 0.05, 0.08, (0, 0, 0), (0, 90, 0), 'suit', seg=16); s.add(k)
    s.plate(0.018, -112, 108, -0.38, -0.05, grooves=(-0.28,))
    s.plate(0.03, -14, 14, -0.36, -0.1, 'secondary', depth=0.016, n=10)
    s.plate(0.013, 140, 220, -0.27, -0.08, 'secondary')
    s.plate(0.024, 70, 110, -0.36, -0.3, 'metal', n=10)
    return s.done()


def boot():
    s = Seg([(0.04, 0.0), (0.04, 0.01)])
    side_prof = [(0.065, 0.05), (0.07, -0.02), (0.06, -0.064), (-0.16, -0.064), (-0.19, -0.046), (-0.185, -0.022), (-0.11, 0.0),
                 (-0.06, 0.03), (-0.05, 0.075), (0.055, 0.085)]
    top = [(-0.052, 0.075), (0.052, 0.075), (0.056, -0.08), (0.045, -0.17), (0.02, -0.195), (-0.02, -0.195), (-0.045, -0.17), (-0.056, -0.08)]
    b = prism(side_prof, 'YZ', -BIG, BIG, 'boot'); b.data.materials.append(mat('primary'))
    boolean(b, prism(top, 'XY', -BIG, BIG), 'INTERSECT')
    boolean(b, prism([(-0.07, 0.07), (0.07, 0.07), (0.07, -0.05), (-0.07, -0.05)], 'XY', -0.05, BIG), 'INTERSECT') if False else None
    finish(b, 0.005, 2, 30); s.add(b)
    sole = prism([(0.07, -0.062), (-0.18, -0.062), (-0.2, -0.074), (-0.17, -0.088), (0.072, -0.088)], 'YZ', -0.056, 0.056, 'sole')
    sole.data.materials.append(mat('dark')); finish(sole, 0.004, 2, 30); s.add(sole)
    toe = prism([(-0.11, -0.005), (-0.185, -0.024), (-0.19, -0.046), (-0.15, -0.05), (-0.09, -0.03)], 'YZ', -0.05, 0.05, 'toe')
    toe.data.materials.append(mat('secondary'))
    boolean(toe, prism([(-0.054, -0.06), (0.054, -0.06), (0.046, -0.17), (0.02, -0.2), (-0.02, -0.2), (-0.046, -0.17)], 'XY', -BIG, BIG), 'INTERSECT')
    finish(toe, 0.004, 2, 30); s.add(toe)
    for x in (-0.056, 0.056):
        s.add(cyl('anklebolt', 0.02, 0.012, (x, 0.005, 0.0), (0, 90, 0), 'metal', seg=10, bevel=0.002))
    bpy.ops.mesh.primitive_torus_add(major_radius=0.045, minor_radius=0.012, location=(0, 0, 0.012), major_segments=18, minor_segments=6)
    t = bpy.context.object; t.data.materials.append(mat('dark')); bpy.ops.object.transform_apply(location=True); s.add(t)
    return s.done()


def upperarm():
    s = Seg(UPPER)
    s.suit(ribs=(-0.27,))
    s.plate(0.016, -5, 185, -0.25, -0.03, grooves=(-0.16,))
    s.plate(0.028, 75, 105, -0.22, -0.05, 'secondary', n=10)
    return s.done()


def forearm():
    s = Seg(FORE)
    s.suit(ribs=(-0.2, -0.24))
    bpy.ops.mesh.primitive_uv_sphere_add(radius=0.046, segments=16, ring_count=10); e = bpy.context.object
    e.data.materials.append(mat('suit')); s.add(e)
    g = s.plate(0.03, 120, 240, -0.06, 0.05, 'secondary', prof=[(0.03, -0.06), (0.046, -0.03), (0.048, 0.0), (0.04, 0.03), (0.02, 0.05)], n=10)
    return s.done()


def pelvis():
    s = Seg(PELVIS, 1.25, 0.92)
    s.suit()
    s.plate(0.006, -180, 180, 0.0, 0.056, 'secondary', depth=0.02, n=24, prof=[(0.14, 0.0), (0.143, 0.03), (0.14, 0.056)])
    s.plate(0.012, -28, 28, -0.13, 0.0, prof=[(0.06, -0.13), (0.11, -0.085), (0.14, -0.025), (0.146, 0.0)], n=12)
    s.plate(0.012, 125, 235, -0.12, 0.0, prof=[(0.12, -0.12), (0.142, -0.05), (0.146, 0.0)], n=12)
    for a in (90, -90):
        s.plate(0.022, a - 28, a + 28, -0.15, -0.005, 'secondary', prof=[(0.14, -0.15), (0.146, -0.07), (0.14, -0.005)], n=12)
        s.add(cyl('hipbolt', 0.016, 0.02, (math.copysign(0.2, a), 0.0, -0.03), (0, 90, 0), 'metal', seg=10, bevel=0.002))
    s.add(box('buckle', (0.07, 0.02, 0.045), (0, -0.135, 0.028), material='metal', bevel=0.006))
    s.add(box('buckleSlot', (0.04, 0.01, 0.02), (0, -0.146, 0.028), material='dark', bevel=0.003))
    return s.done()


def torso():
    s = Seg(TORSO, 1.32, 0.86)
    s.suit(ribs=(0.0, 0.04, 0.08, 0.12, 0.16))
    return s.done()


# ---------------------------------------------------------------- Elite (original reptilian design)
E_TORSO = [(0.13, -0.06), (0.125, 0.06), (0.14, 0.18), (0.17, 0.3), (0.18, 0.4), (0.17, 0.48), (0.13, 0.54), (0.07, 0.58)]
E_THIGH = [(0.06, -0.47), (0.075, -0.4), (0.1, -0.26), (0.115, -0.12), (0.11, -0.02), (0.085, 0.04)]
E_SHIN = [(0.042, -0.43), (0.05, -0.34), (0.07, -0.2), (0.072, -0.1), (0.062, 0.0)]
E_ANKLE = [(0.07, -0.3), (0.068, -0.22), (0.072, -0.1), (0.06, 0.0)]
E_UPPER = [(0.06, -0.37), (0.072, -0.3), (0.092, -0.18), (0.1, -0.08), (0.095, 0.0)]
E_FORE = [(0.05, -0.33), (0.056, -0.28), (0.076, -0.15), (0.078, -0.06), (0.066, 0.0)]
E_PELVIS = [(0.11, -0.1), (0.145, -0.04), (0.15, 0.02), (0.14, 0.08)]


def ball(r, loc, material, sc=(1, 1, 1)):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=18, ring_count=12, location=loc)
    o = bpy.context.object; o.scale = sc; bpy.ops.object.transform_apply(location=True, scale=True)
    o.data.materials.append(mat(material)); smooth(o, 60)
    return o


def spike(r, h, loc, rot, material='tooth'):
    bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=r, depth=h, location=loc, rotation=rot)
    o = bpy.context.object; bpy.ops.object.transform_apply(location=True, rotation=True)
    o.data.materials.append(mat(material)); return o


def e_thigh():
    s = Seg(E_THIGH, 1.0, 1.15)
    s.suit(ribs=(-0.44, -0.4, -0.36, -0.06, -0.02))   # armour comes from the legs slot
    return s.done()


def e_shin():
    s = Seg(E_SHIN)
    s.suit(ribs=(-0.4, -0.36, -0.06))
    s.add(ball(0.075, (0, 0, 0), 'suit'))
    return s.done()


def e_ankle():
    s = Seg(E_ANKLE, 1.15, 1.05)
    o = rev(E_ANKLE, 0.0, 'skin', 'skin', 24, 1.15, 1.05, 1); smooth(o, 60); s.add(o)
    s.add(ball(0.058, (0, 0, 0), 'skin'))
    # scaled hide: overlapping ridges down the back of the leg
    for i in range(5):
        z = -0.04 - i * 0.05
        s.plate(0.01, 150, 210, z - 0.045, z, 'skin', depth=0.014, n=12, bevel=0.004)
    s.plate(0.018, 110, 250, -0.27, -0.08, 'secondary', n=12, grooves=(-0.18,))
    s.add(spike(0.02, 0.09, (0, 0.06, -0.03), (math.radians(-130), 0, 0)))
    return s.done()


def e_upper():
    s = Seg(E_UPPER)
    s.suit(ribs=(-0.34,))
    s.add(ball(0.1, (0, 0, 0), 'suit'))
    s.plate(0.018, -20, 200, -0.33, -0.08, grooves=(-0.2,))
    s.plate(0.032, 80, 100, -0.3, -0.12, 'secondary', n=10)
    return s.done()


def e_fore():
    s = Seg(E_FORE)
    s.suit(ribs=(-0.3,))
    s.add(ball(0.068, (0, 0, 0), 'suit'))
    s.plate(0.03, 130, 230, -0.08, 0.06, 'secondary', prof=[(0.03, -0.08), (0.07, -0.05), (0.072, 0.0), (0.06, 0.04), (0.03, 0.06)], n=10)
    s.add(spike(0.014, 0.06, (0, 0.085, 0.0), (math.radians(-90), 0, 0)))
    return s.done()


def e_pelvis():
    s = Seg(E_PELVIS, 1.3, 0.92)
    s.suit()
    s.plate(0.006, -180, 180, 0.02, 0.075, 'secondary', depth=0.02, n=24, prof=[(0.15, 0.02), (0.154, 0.05), (0.15, 0.075)])
    s.plate(0.012, -180, 180, 0.04, 0.05, 'glow', depth=0.004, n=24, prof=[(0.15, 0.04), (0.152, 0.05)], bevel=0.001)
    s.plate(0.016, -26, 26, -0.33, 0.0, prof=[(0.1, -0.33), (0.13, -0.18), (0.15, -0.06), (0.155, 0.0)], n=10)
    s.plate(0.016, 150, 210, -0.3, 0.0, prof=[(0.11, -0.3), (0.14, -0.15), (0.155, 0.0)], n=10)
    for a in (90, -90):
        s.plate(0.024, a - 30, a + 30, -0.16, 0.0, 'secondary', prof=[(0.16, -0.16), (0.168, -0.07), (0.162, 0.0)], n=12)
    s.add(ball(0.03, (0, -0.148, 0.048), 'glow'))
    return s.done()


def e_torso():
    s = Seg(E_TORSO, 1.45, 0.95)
    s.suit(ribs=(0.0, 0.05, 0.1, 0.15))
    return s.done()


SEGS = dict(el_thigh=e_thigh, el_shin=e_shin, el_ankle=e_ankle, el_upper=e_upper, el_fore=e_fore, el_pelvis=e_pelvis, el_torso=e_torso,
            sp_thigh=thigh, sp_shin=shin, sp_boot=boot, sp_upper=upperarm, sp_fore=forearm, sp_pelvis=pelvis, sp_torso=torso)

if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    out_dir = argv[0]
    ids = list(SEGS) if len(argv) < 2 or argv[1] == 'all' else argv[1].split(',')
    want_preview = len(argv) > 2 and argv[2] == 'preview'
    os.makedirs(out_dir, exist_ok=True)
    for sid in ids:
        reset()
        parts = SEGS[sid]()
        print('TRIS', sid, sum(sum(len(f.vertices) - 2 for f in p.data.polygons) for p in parts))
        if want_preview:
            zc = {'sp_boot': 0.0, 'sp_pelvis': -0.03, 'sp_torso': 0.2}.get(sid, -0.2)
            for i, cp in enumerate([(0.0, -0.9, zc), (0.65, -0.65, zc + 0.1), (0.9, 0.0, zc), (0.0, 0.9, zc)]):
                preview(os.path.join(out_dir, f'{sid}_{i}.png'), cam_pos=cp, target=(0, 0, zc), res=200, samples=10, lens=60)
        else:
            bake_ao(parts)
            export_glb(parts, os.path.join(out_dir, f'{sid}.glb'))
