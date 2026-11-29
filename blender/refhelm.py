# Build a helmet base shape directly from measured reference profiles and render
# orthographic silhouettes for a numeric comparison against the reference sheet.
#   blender -b --factory-startup -P refhelm.py -- profile.json out_dir [mode]
import sys, os, json, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from mathutils import Vector
from lib import reset, link, mat, apply_mods, smooth

Z0 = -0.165          # helmet bottom in head space
CENTER = 0.46        # head centre sits this far back from the front (fraction of length)
U = [0.0, 0.012, 0.035, 0.07, 0.11, 0.16, 0.22, 0.29, 0.37, 0.45, 0.53, 0.61, 0.69, 0.77, 0.84, 0.9, 0.95, 0.985, 1.0]


def interp(arr, t):
    t = min(max(t, 0.0), 1.0) * (len(arr) - 1)
    i = int(t); f = t - i
    if i >= len(arr) - 1:
        return arr[-1]
    return arr[i] * (1 - f) + arr[i + 1] * f


def ring(lv, P, plan, pmax):
    f, b, w = lv['front'], lv['back'], lv['half']
    yc = CENTER * P['L']
    right = []
    for u in U:
        y = (f + (b - f) * u) - yc
        x = w * interp(plan, u) / pmax
        right.append((x, y))
    left = [(-x, y) for (x, y) in reversed(right[1:-1])]
    return right + left


def base_from_profile(P, step=2, name='base', material='primary'):
    lv = P['levels'][::step]
    if lv[-1] is not P['levels'][-1]:
        lv.append(P['levels'][-1])
    plan, pmax = P['plan'], P['planMax']
    rings = [(Z0 + l['z'], ring(l, P, plan, pmax)) for l in lv]
    bm = bmesh.new()
    vs = [[bm.verts.new((x, y, z)) for (x, y) in r] for (z, r) in rings]
    n = len(vs[0])
    for i in range(len(vs) - 1):
        for j in range(n):
            bm.faces.new((vs[i][j], vs[i][(j + 1) % n], vs[i + 1][(j + 1) % n], vs[i + 1][j]))
    for ringv, dz, rev in ((vs[-1], 0.002, False), (vs[0], -0.002, True)):
        c = bm.verts.new((sum(v.co.x for v in ringv) / n, sum(v.co.y for v in ringv) / n, ringv[0].co.z + dz))
        for j in range(n):
            a, b2 = ringv[j], ringv[(j + 1) % n]
            bm.faces.new((b2, a, c) if rev else (a, b2, c))
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me))
    o.data.materials.append(mat(material))
    smooth(o, 45)
    return o


def ortho_silhouettes(out_dir, prefix, size=0.46, res=300):
    """White-on-black orthographic renders: front (from -Y), side (from +X), top (from +Z)."""
    sc = bpy.context.scene
    white = bpy.data.materials.new('sil'); white.use_nodes = True
    nt = white.node_tree; nt.nodes.clear()
    em = nt.nodes.new('ShaderNodeEmission'); em.inputs[0].default_value = (1, 1, 1, 1)
    outn = nt.nodes.new('ShaderNodeOutputMaterial'); nt.links.new(em.outputs[0], outn.inputs[0])
    for o in sc.objects:
        if o.type == 'MESH':
            o.data.materials.clear(); o.data.materials.append(white)
    w = bpy.data.worlds.new('k'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0, 0, 0, 1)
    sc.render.engine = 'CYCLES'; sc.cycles.samples = 1; sc.cycles.device = 'CPU'
    sc.render.resolution_x = sc.render.resolution_y = res
    sc.view_settings.view_transform = 'Standard'
    cam = link(bpy.data.objects.new('ocam', bpy.data.cameras.new('ocam')))
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = size
    sc.camera = cam
    for view, loc, rot in (('front', (0, -1, 0.015), (90, 0, 0)), ('side', (1, 0, 0.015), (90, 0, 90)), ('top', (0, 0, 1), (0, 0, 0))):
        cam.location = loc; cam.rotation_euler = [math.radians(a) for a in rot]
        sc.render.filepath = os.path.join(out_dir, f'{prefix}_{view}.png')
        bpy.ops.render.render(write_still=True)


if __name__ == '__main__':
    argv = sys.argv[sys.argv.index('--') + 1:]
    P = json.load(open(argv[0])); out = argv[1]
    reset()
    base_from_profile(P)
    ortho_silhouettes(out, 'base')
    print('DONE')


# ---------------------------------------------------------------- full builds traced from the sheets
from lib import (shell_layer, carve, prism, cut, cutter_box, cyl, box, finish, plane_cut, inset_poly,
                 scaled_copy, flat, bake_ao, export_glb, preview, bisect_keep)

G = 0.003
BIG = 0.6


def grow(pts, d):
    return inset_poly(pts, -d)


def helm3(P):
    parts = []
    base = base_from_profile(P)
    under = shell_layer(base, -0.008, 0.0, 'under', 'dark')
    s1 = shell_layer(base, 0.0, 0.010, 's1')
    s2 = shell_layer(base, 0.0, 0.016, 's2')
    s3 = shell_layer(base, 0.0, 0.024, 's3')
    for L in (under, s1, s2, s3):
        plane_cut(L, (0, 0, -0.158), (0, 0, -1))
    parts.append(under)

    # visor: wide over the eyes, funnelling down into a narrow chin slot (front view)
    V = [(-0.125, 0.04), (0.125, 0.04), (0.128, 0.0), (0.062, -0.07), (0.04, -0.152), (-0.04, -0.152), (-0.062, -0.07), (-0.128, 0.0)]
    inner = scaled_copy(base, 0.9, name='vin')
    vis = shell_layer(inner, 0.0, 0.006, 'visor', 'visor')
    bpy.data.objects.remove(inner, do_unlink=True)
    cut(vis, prism(grow(V, 0.012), 'XZ', -BIG, -0.02), 'INTERSECT')
    flat(vis); smooth(vis, 50)
    parts.append(vis)
    Vg = grow(V, G)
    cut(under, prism(grow(V, 0.006), 'XZ', -BIG, -0.03), 'DIFFERENCE')

    # crown window (side view): the blue region in front of the big side plates' diagonal edge
    WIN = [(-BIG, 0.036), (-0.085, 0.036), (-0.01, 0.15), (0.01, BIG), (-BIG, BIG)]
    SPINE = [(-0.042, -BIG), (0.042, -BIG), (0.05, BIG), (-0.05, BIG)]
    for sgn in (1, -1):
        half = [(sgn * 0.045, -BIG), (sgn * BIG, -BIG), (sgn * BIG, BIG), (sgn * 0.045, BIG)]
        if sgn < 0: half = half[::-1]
        parts.append(carve(s1, WIN, 'YZ', -BIG, BIG, 'crownBlue', material='secondary',
                           also=[(half, 'XY', -BIG, BIG)], subtract=[(Vg, 'XZ', -BIG, 0.0)]))
    sp3 = s3.copy(); sp3.data = s3.data.copy(); link(sp3)
    bisect_keep(sp3, (0.05, 0, 0), (-1, 0, 0)); bisect_keep(sp3, (-0.05, 0, 0), (1, 0, 0)); bisect_keep(sp3, (0, 0, 0.046), (0, 0, 1))
    sp3.name = 'spine'; finish(sp3, 0.0025)
    spine = sp3
    if spine:
        cut(spine, prism([(-0.032, 0.058), (0.032, 0.058), (0.032, 0.078), (-0.032, 0.078)], 'XZ', -BIG, -0.1), 'DIFFERENCE')
        parts.append(spine)
    parts.append(box('lamp', (0.054, 0.012, 0.012), (0, -0.172, 0.068), (0, 0, 0), material='accentWhite', bevel=0.002))
    # ribs on the blue panels
    for s, rx in ((1, 0.09), (-1, 0.09), (1, 0.122), (-1, 0.122)):
        rib = [(s * (rx - 0.006), -0.15), (s * (rx + 0.006), -0.15), (s * (rx + 0.006), -0.03), (s * (rx - 0.006), -0.03)]
        if s < 0: rib = rib[::-1]
        r = carve(s3, rib, 'XY', 0.06, BIG, 'rib', material='metal', bevel=0.0015,
                  subtract=[([(0.0, -BIG), (BIG, -BIG), (BIG, BIG), (0.0, BIG)], 'YZ', -BIG, BIG)])
        parts.append(r)

    # big olive side/rear plates: everything outside the window, above the rising jaw line
    JAW = [(-BIG, -BIG), (BIG, -BIG), (BIG, -0.034), (0.12, -0.042), (-0.2, -0.158), (-BIG, -0.158)]
    vents = []
    for sg in (1, -1):
        dia = [(sg * 0.085, -0.092), (sg * 0.099, -0.106), (sg * 0.085, -0.12), (sg * 0.071, -0.106)]
        vents.append((dia if sg > 0 else dia[::-1], 'XZ', -BIG, -0.05))
    side = carve(s2, [(-BIG, -BIG), (BIG, -BIG), (BIG, BIG), (-BIG, BIG)], 'YZ', -BIG, BIG, 'sidePlates',
                 subtract=[(grow(WIN, G), 'YZ', -BIG, BIG), (Vg, 'XZ', -BIG, 0.0), (JAW, 'YZ', -BIG, BIG),
                           ([(-0.16, -0.113), (-0.128, -0.113), (-0.128, -0.099), (-0.16, -0.099)], 'YZ', -BIG, BIG)] + vents)
    parts.append(side)
    # rear ledges: two broad horizontal steps across the back
    for z0, z1 in ((0.028, 0.06), (-0.036, -0.008)):
        led = scaled_copy(base, 1.0 + 0.026 / 0.15, name='ledge')
        bisect_keep(led, (0, 0.1, 0), (0, 1, 0)); bisect_keep(led, (0, 0, z0), (0, 0, 1)); bisect_keep(led, (0, 0, z1), (0, 0, -1))
        bisect_keep(led, (0.1, 0, 0), (-1, 0, 0)); bisect_keep(led, (-0.1, 0, 0), (1, 0, 0))
        led.data.materials.clear(); led.data.materials.append(mat('primary'))
        finish(led, 0.003)
        parts.append(led)

    # fittings: ear discs, top sensor, rear module
    for s in (1, -1):
        x = s * 0.168
        parts.append(cyl('ear', 0.036, 0.018, (x, 0.045, 0.0), (0, 90, 0), material='metal', bevel=0.004))
        parts.append(cyl('earC', 0.024, 0.024, (x + s * 0.002, 0.045, 0.0), (0, 90, 0), material='metal', bevel=0.003))
    parts.append(cyl('sensor', 0.022, 0.022, (0, -0.07, 0.183), (0, 0, 0), material='metal', bevel=0.003))
    parts.append(cyl('sensorC', 0.011, 0.026, (0, -0.07, 0.185), (0, 0, 0), material='dark', bevel=0.002))
    parts.append(box('rearbox', (0.06, 0.04, 0.03), (0, 0.15, 0.135), (35, 0, 0), material='metal', bevel=0.005))

    for n in ('s1', 's2', 's3', 'base'):
        o = bpy.data.objects.get(n)
        if o: bpy.data.objects.remove(o, do_unlink=True)
    parts = [p for p in parts if p]
    for p in parts:
        apply_mods(p)
    return parts


BUILDS = {'helm3': ('refs/helm3_profile.json', helm3)}


def ortho_colour(out_dir, prefix, size=0.46, res=420):
    sc = bpy.context.scene
    cam = link(bpy.data.objects.new('ccam', bpy.data.cameras.new('ccam')))
    cam.data.type = 'ORTHO'; cam.data.ortho_scale = size; sc.camera = cam
    for view, loc, rot in (('front', (0, -1, 0.015), (90, 0, 0)), ('side', (1, 0, 0.015), (90, 0, 90)), ('top', (0, 0, 1), (0, 0, 180))):
        cam.location = loc; cam.rotation_euler = [math.radians(a) for a in rot]
        preview_setup = True
        sc.render.filepath = os.path.join(out_dir, f'{prefix}_c{view}.png')
        sc.render.resolution_x = sc.render.resolution_y = res
        bpy.ops.render.render(write_still=True)
