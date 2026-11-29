# Build a helmet base shape directly from measured reference profiles and render
# orthographic silhouettes for a numeric comparison against the reference sheet.
#   blender -b --factory-startup -P refhelm.py -- profile.json out_dir [mode]
import sys, os, json, math
sys.path.insert(0, os.path.dirname(__file__))
import bpy, bmesh
from mathutils import Vector
from lib import reset, link, mat, apply_mods, smooth, bisect_keep

Z0 = -0.165          # helmet bottom in head space
CENTER = 0.46        # head centre sits this far back from the front (fraction of length)
U = [0.0, 0.012, 0.035, 0.07, 0.11, 0.16, 0.22, 0.29, 0.37, 0.45, 0.53, 0.61, 0.69, 0.77, 0.84, 0.9, 0.95, 0.985, 1.0]


def interp(arr, t):
    t = min(max(t, 0.0), 1.0) * (len(arr) - 1)
    i = int(t); f = t - i
    if i >= len(arr) - 1:
        return arr[-1]
    return arr[i] * (1 - f) + arr[i + 1] * f


U_COARSE = [0.0, 0.02, 0.07, 0.16, 0.3, 0.45, 0.6, 0.75, 0.88, 0.97, 1.0]
U_MID = [0.0, 0.012, 0.04, 0.09, 0.15, 0.23, 0.32, 0.42, 0.52, 0.62, 0.72, 0.81, 0.89, 0.95, 0.99, 1.0]


def ring(lv, P, plan, pmax, us=None):
    f, b, w = lv['front'], lv['back'], lv['half']
    yc = CENTER * P['L']
    right = []
    for u in (us or U):
        y = (f + (b - f) * u) - yc
        x = w * interp(plan, u) / pmax
        right.append((x, y))
    left = [(-x, y) for (x, y) in reversed(right[1:-1])]
    return right + left


def base_from_profile(P, step=2, name='base', material='primary', us=None, angle=45, relax=0):
    lv = P['levels'][::step]
    if lv[-1] is not P['levels'][-1]:
        lv.append(P['levels'][-1])
    plan, pmax = P['plan'], P['planMax']
    rings = [(Z0 + l['z'], ring(l, P, plan, pmax, us)) for l in lv]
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
    if relax:
        m = o.modifiers.new('relax', 'SMOOTH'); m.factor = 0.5; m.iterations = relax
        apply_mods(o)
    smooth(o, angle)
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


def layers(base, *ts):
    out = [shell_layer(base, -0.008, 0.0, 'under', 'dark')] + [shell_layer(base, 0.0, t, f's{i}') for i, t in enumerate(ts)]
    for L in out:
        plane_cut(L, (0, 0, -0.158), (0, 0, -1))
    return out


def visor_from(base, V, depth=0.9):
    inner = scaled_copy(base, depth, name='vin')
    vis = shell_layer(inner, 0.0, 0.006, 'visor', 'visor')
    bpy.data.objects.remove(inner, do_unlink=True)
    cut(vis, prism(grow(V, 0.012), 'XZ', -BIG, -0.02), 'INTERSECT')
    smooth(vis, 50)
    return vis


def mirror_xz(pts, s):
    q = [(s * x, z) for (x, z) in pts]
    return q if s > 0 else q[::-1]


def cleanup(parts, names=('s0', 's1', 's2', 's3', 'base')):
    for n in names:
        o = bpy.data.objects.get(n)
        if o: bpy.data.objects.remove(o, do_unlink=True)
    parts = [p for p in parts if p]
    for p in parts:
        apply_mods(p)
    return parts


def helm5(P):
    """SpartanHelm5 (breaker): boxy olive shell over a dark core. Dark crown strip on top,
    olive upper band carrying the forward brow, a narrow visor slot, a mid band running
    to the back, big slanted cheek blocks, a chin block and a dark lower back."""
    parts = []
    base = base_from_profile(P, step=3, us=U_MID, angle=34)
    under, s1, s2, s3 = layers(base, 0.006, 0.014, 0.022)
    for L in (s1,):
        L.data.materials.clear(); L.data.materials.append(mat('dark'))
    V = [(-0.105, 0.022), (0.105, 0.022), (0.1, -0.012), (0.076, -0.032), (-0.076, -0.032), (-0.1, -0.012)]
    cut(under, prism(grow(V, 0.006), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    cut(s1, prism(grow(V, 0.008), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.975)]
    Vg = grow(V, G)
    STRIP = ([(-0.094, -0.14), (0.094, -0.14), (0.094, 0.16), (-0.094, 0.16)], 'XY', 0.108, BIG)
    # upper band: forehead + brow + sides, up to the dark crown strip
    UPPER = [(-BIG, 0.035), (-0.035, 0.035), (0.055, 0.084), (BIG, 0.084), (BIG, 0.112), (0.13, 0.15), (0.0, 0.143), (-0.13, 0.11), (-BIG, 0.1)]
    for sg in (1, -1):
        half = mirror_xz([(0.094, -BIG), (BIG, -BIG), (BIG, BIG), (0.094, BIG)], sg)
        parts.append(carve(s2, UPPER, 'YZ', -BIG, BIG, 'upperSide', limit=0.5, also=[(half, 'XY', -BIG, BIG)],
                           subtract=[(Vg, 'XZ', -BIG, -0.05)]))
    parts.append(carve(s2, [(-0.096, -BIG), (0.096, -BIG), (0.096, -0.12), (-0.096, -0.12)], 'XY', 0.035, 0.118, 'upperFront',
                       subtract=[(Vg, 'XZ', -BIG, -0.05)]))
    parts.append(carve(s2, [(-0.096, 0.15), (0.096, 0.15), (0.096, BIG), (-0.096, BIG)], 'XY', 0.084, BIG, 'upperBack'))
    # forehead block with a dark slot, raised above the band
    tb = carve(s3, [(-0.042, 0.048), (0.042, 0.048), (0.038, 0.118), (-0.038, 0.118)], 'XZ', -BIG, -0.06, 'brow')
    if tb:
        cut(tb, prism([(-0.033, 0.062), (0.033, 0.062), (0.033, 0.076), (-0.033, 0.076)], 'XZ', -BIG, -0.1), 'DIFFERENCE')
        parts.append(tb)
    # raised side facet on the upper band (the lit wedge in the side view)
    for sg in (1, -1):
        half = mirror_xz([(0.1, -BIG), (BIG, -BIG), (BIG, BIG), (0.1, BIG)], sg)
        parts.append(carve(s3, [(-0.03, 0.04), (0.05, 0.1), (0.15, 0.1), (0.17, 0.115), (0.12, 0.13), (-0.02, 0.105), (-0.1, 0.08)],
                           'YZ', -BIG, BIG, 'facet', also=[(half, 'XZ', -BIG, BIG)]))
    # mid band running round the sides and back
    parts.append(carve(s2, [(-0.06, 0.0), (BIG, 0.0), (BIG, 0.036), (-0.06, 0.036)], 'YZ', -BIG, BIG, 'mid', limit=0.5,
                       subtract=[(grow(V, 0.02), 'XZ', -BIG, -0.04)]))
    # stepped cheeks: an upper plate angled up toward the brow and a lower block below it
    for sg in (1, -1):
        up = mirror_xz([(0.056, -0.036), (0.1, -0.026), (0.168, -0.018), (0.168, -0.082), (0.056, -0.09)], sg)
        lo = mirror_xz([(0.052, -0.1), (0.15, -0.092), (0.17, -0.11), (0.15, -0.162), (0.052, -0.162)], sg)
        sd = [(-BIG, -0.028), (-0.12, -0.034), (0.045, -0.002), (0.05, -0.125), (-0.12, -0.168), (-BIG, -0.17)]
        parts.append(carve(s3, up, 'XZ', -BIG, BIG, 'cheekUp', also=[(sd, 'YZ', -BIG, BIG)]))
        parts.append(carve(s2, lo, 'XZ', -BIG, BIG, 'cheekLo', also=[(sd, 'YZ', -BIG, BIG)]))
    parts.append(carve(s3, [(-0.038, -0.05), (0.038, -0.05), (0.038, -0.17), (-0.038, -0.17)], 'XZ', -BIG, -0.06, 'chin'))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm7(P):
    """SpartanHelm7 (strider): smooth olive shell; wide wraparound visor; blue crown stripe with a dark
    recess at its front; recessed dark side windows; dark mouth and lower back; flared chin band."""
    parts = []
    base = base_from_profile(P)
    under, s1, s2, s3 = layers(base, 0.009, 0.016, 0.024)
    V = [(-0.11, 0.036), (0.11, 0.036), (0.12, 0.0), (0.104, -0.028), (0.06, -0.04), (-0.06, -0.04), (-0.104, -0.028), (-0.12, 0.0)]
    cut(under, prism(grow(V, 0.005), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    parts += [under, visor_from(base, V, 0.95)]
    MOUTH = [(-0.09, -0.03), (0.09, -0.03), (0.062, -0.085), (0.036, -0.1), (-0.036, -0.1), (-0.062, -0.085)]
    # main olive shell with the dark openings cut through it
    cut(s1, prism(grow(V, 0.012), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    cut(s1, prism(MOUTH, 'XZ', -BIG, -0.05), 'DIFFERENCE')
    cut(s1, prism([(-0.115, 0.09), (-0.095, 0.078), (-0.04, 0.074), (0.06, 0.078), (0.1, 0.088), (0.112, 0.105), (0.098, 0.124), (0.0, 0.132), (-0.09, 0.124), (-0.115, 0.108)], 'YZ', -BIG, BIG), 'DIFFERENCE')
    cut(s1, prism([(0.0, -BIG), (BIG, -BIG), (BIG, -0.03), (0.03, -0.03), (0.0, -0.06)], 'YZ', -BIG, BIG), 'DIFFERENCE')
    cut(s1, prism([(-0.034, 0.098), (0.034, 0.098), (0.034, 0.142), (-0.034, 0.142)], 'XZ', -BIG, -0.08), 'DIFFERENCE')
    cut(s1, prism([(-0.036, 0.088), (0.036, 0.088), (0.03, 0.17), (-0.03, 0.17)], 'XY', 0.02, BIG), 'DIFFERENCE')
    parts.append(s1)
    # blue crown stripe
    parts.append(carve(s2, [(-0.046, -BIG), (0.046, -BIG), (0.036, 0.09), (-0.036, 0.09)], 'XY', 0.136, BIG, 'stripe', 'secondary'))
    # brow lamp
    parts.append(carve(s2, [(-0.034, 0.059), (0.034, 0.059), (0.034, 0.07), (-0.034, 0.07)], 'XZ', -BIG, -0.1, 'lamp', 'accentWhite'))
    # visor frame lip (raised rim round the top of the visor)
    vf = carve(s3, grow(V, 0.022), 'XZ', -BIG, -0.04, 'vframe', subtract=[(grow(V, 0.006), 'XZ', -BIG, -0.03), (grow(MOUTH, 0.004), 'XZ', -BIG, -0.03)])
    if vf: parts.append(vf)
    # flared chin band and back step
    parts.append(carve(s3, [(-BIG, -0.094), (0.02, -0.098), (0.04, -0.13), (-BIG, -0.17)], 'YZ', -BIG, BIG, 'chinband', limit=0.5,
                       subtract=[([(-0.03, -0.098), (0.03, -0.098), (0.03, -0.13), (-0.03, -0.13)], 'XZ', -BIG, -0.05)]))
    parts.append(carve(s2, [(0.1, -0.062), (BIG, -0.062), (BIG, -0.03), (0.1, -0.03)], 'YZ', -BIG, BIG, 'backstep'))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm8(P):
    """SpartanHelm8 (bulb): a large bulging visor that is part of the measured shell, ringed by a dark
    frame; grey crown stripe; olive rear side shells with an inset dark panel; side pod; chin block."""
    parts = []
    base = base_from_profile(P, relax=6)
    under, s1, s2, s3 = layers(base, 0.007, 0.014, 0.022)
    s1.data.materials.clear(); s1.data.materials.append(mat('dark'))
    VIS = [(-0.08, 0.062), (0.08, 0.062), (0.1, 0.1), (0.13, 0.086), (0.15, 0.04), (0.152, -0.04), (0.13, -0.09), (0.1, -0.114),
           (0.062, -0.1), (-0.062, -0.1), (-0.1, -0.114), (-0.13, -0.09), (-0.152, -0.04), (-0.15, 0.04), (-0.13, 0.086), (-0.1, 0.1)]
    VSIDE = [(-BIG, -BIG), (-0.07, -BIG), (-0.058, -0.1), (-0.026, -0.04), (-0.022, 0.04), (-0.06, 0.092), (-0.09, 0.14), (-BIG, 0.14)]
    vis = carve(s2, VIS, 'XZ', -BIG, 0.02, 'visor', 'visor', also=[(VSIDE, 'YZ', -BIG, BIG)], bevel=0.004)
    parts += [under, s1, vis]
    VG = (grow(VIS, 0.014), 'XZ', -BIG, 0.02)
    SIDE = [(-0.04, -BIG), (BIG, -BIG), (BIG, BIG), (0.0, BIG), (-0.05, 0.13), (0.0, 0.05), (-0.01, -0.04), (-0.05, -0.11)]
    INSET = ([(0.005, -0.09), (0.14, -0.09), (0.14, -0.02), (0.005, -0.02)], 'YZ', -BIG, BIG)
    sides = carve(s2, SIDE, 'YZ', -BIG, BIG, 'side', limit=0.5, subtract=[VG, INSET])
    if sides:
        other = sides.copy(); other.data = sides.data.copy(); link(other)
        bisect_keep(sides, (0.074, 0, 0), (1, 0, 0)); bisect_keep(other, (-0.074, 0, 0), (-1, 0, 0))
        parts += [sides, other]
    for sg in (1, -1):
        pod = mirror_xz([(0.1, -BIG), (BIG, -BIG), (BIG, BIG), (0.1, BIG)], sg)
        parts.append(carve(s3, [(-0.026, -0.004), (0.086, -0.004), (0.086, 0.066), (-0.026, 0.066)], 'YZ', -BIG, BIG, 'pod', 'secondary',
                           also=[(pod, 'XY', -BIG, BIG)], bevel=0.004))
    parts.append(carve(s3, [(-0.068, -BIG), (0.068, -BIG), (0.068, BIG), (-0.068, BIG)], 'XY', 0.112, BIG, 'crown', 'secondary', limit=0.5,
                       subtract=[VG]))
    parts.append(carve(s3, [(-0.062, -0.104), (0.062, -0.104), (0.07, -0.175), (-0.07, -0.175)], 'XZ', -BIG, -0.07, 'chin', 'secondary'))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm9(P):
    """SpartanHelm9 layout (trooper) with original detailing: heavy brow ledge over a visor that wraps
    down toward the chin, raised crown plate, ledge band to the back, hex side module, slotted cheek vents."""
    parts = []
    base = base_from_profile(P, relax=3)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.024)
    V = [(-0.14, 0.034), (0.14, 0.034), (0.138, -0.012), (0.11, -0.058), (0.062, -0.092), (0.0, -0.104),
         (-0.062, -0.092), (-0.11, -0.058), (-0.138, -0.012)]
    for L in (under, s1):
        cut(L, prism(grow(V, 0.004 if L is under else 0.012), 'XZ', -BIG, -0.04), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.965)]
    # brow ledge: thick shelf over the visor that runs back along the side as a band
    parts.append(carve(s3, [(-BIG, 0.034), (-0.04, 0.034), (0.02, 0.044), (0.1, 0.044), (0.13, 0.06), (0.02, 0.066), (-0.1, 0.062), (-BIG, 0.066)],
                       'YZ', -BIG, BIG, 'ledge', limit=0.5))
    # raised crown plate with a dark slot at its front edge
    cp = carve(s2, [(-0.082, 0.1), (0.082, 0.1), (0.074, BIG), (-0.074, BIG)], 'XZ', -BIG, BIG, 'crown', limit=0.5,
               also=[([(-0.09, -BIG), (0.09, -BIG), (0.07, 0.12), (-0.07, 0.12)], 'XY', -BIG, BIG)])
    if cp:
        cut(cp, prism([(-0.05, 0.104), (0.05, 0.104), (0.046, 0.114), (-0.046, 0.114)], 'XZ', -BIG, -0.1), 'DIFFERENCE')
        parts.append(cp)
    # jaw band under the visor, running back to the module
    parts.append(carve(s2, [(-BIG, -0.104), (0.04, -0.09), (0.06, -0.12), (0.05, -0.17), (-BIG, -0.17)], 'YZ', -BIG, BIG, 'jaw',
                       subtract=[(grow(V, 0.01), 'XZ', -BIG, -0.04)]))
    for sg in (1, -1):
        # hex module on the side of the head
        hx = cyl('module', 0.04, 0.03, (sg * 0.165, 0.075, -0.03), (0, 90, 0), 'secondary', seg=6, bevel=0.003)
        hx.rotation_euler = (math.radians(30), 0, 0); apply_mods(hx)
        bpy.context.view_layer.objects.active = hx; hx.select_set(True); bpy.ops.object.transform_apply(rotation=True); hx.select_set(False)
        cap = cyl('moduleCap', 0.022, 0.036, (sg * 0.168, 0.075, -0.03), (0, 90, 0), 'dark', seg=6, bevel=0.002)
        parts += [hx, cap]
        # slotted cheek vents
        vz = mirror_xz([(0.118, -0.05), (0.158, -0.036), (0.158, -0.1), (0.124, -0.112)], sg)
        vent = carve(s3, vz, 'XZ', -BIG, 0.0, 'vent', subtract=[(grow(V, 0.014), 'XZ', -BIG, -0.04)])
        if vent:
            for k in range(3):
                z0 = -0.058 - k * 0.017
                cut(vent, prism(mirror_xz([(0.128, z0), (0.15, z0 + 0.006), (0.15, z0 - 0.002), (0.128, z0 - 0.008)], sg), 'XZ', -BIG, 0.0), 'DIFFERENCE')
            parts.append(vent)
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm4(P):
    """Seal: measured outline with a full-face canopy visor; original detailing - a crown spine that runs
    forward to a notched brow, a raised frame round the canopy, stepped side pods and a dark jaw band."""
    parts = []
    base = base_from_profile(P, relax=4)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.023)
    CF = [(-0.135, 0.15), (-0.06, 0.172), (0.06, 0.172), (0.135, 0.15), (0.148, 0.05), (0.13, -0.05), (0.07, -0.12), (0.0, -0.134),
          (-0.07, -0.12), (-0.13, -0.05), (-0.148, 0.05)]
    CS = [(-BIG, -BIG), (-0.15, -BIG), (-0.1, -0.06), (-0.04, 0.03), (0.06, 0.05), (0.08, 0.15), (0.06, BIG), (-BIG, BIG)]
    SPINE = ([(-0.05, -0.1), (0.05, -0.1), (0.056, BIG), (-0.056, BIG)], 'XY', 0.06, BIG)
    canopy = carve(s1, CF, 'XZ', -BIG, BIG, 'canopy', 'visor', also=[(CS, 'YZ', -BIG, BIG)], subtract=[SPINE], limit=0.5, bevel=0.004)
    for L in (under, s1):
        cut(L, prism(CF, 'XZ', -BIG, BIG), 'DIFFERENCE') if False else None
    # remove the canopy region from the base shells so the visor sits in an opening
    for L in (s1,):
        o = carve(L, [(-BIG, -BIG), (BIG, -BIG), (BIG, BIG), (-BIG, BIG)], 'XZ', -BIG, BIG, 'shell', limit=0.6,
                  subtract=[(grow(CF, 0.004), 'XZ', -BIG, 0.075)])
        if o: parts.append(o)
    parts += [under, canopy]
    frame = carve(s2, grow(CF, 0.016), 'XZ', -BIG, BIG, 'frame', limit=0.5, also=[(CS, 'YZ', -BIG, BIG)],
                  subtract=[(grow(CF, 0.002), 'XZ', -BIG, 0.04)])
    if frame: parts.append(frame)
    sp = carve(s3, SPINE[0], 'XY', 0.05, BIG, 'spine', 'secondary', limit=0.5)
    if sp:
        cut(sp, prism([(-0.02, 0.1), (0.02, 0.1), (0.012, 0.13), (-0.012, 0.13)], 'XZ', -BIG, -0.05), 'DIFFERENCE')
        parts.append(sp)
    parts.append(carve(s2, [(-BIG, -0.12), (0.0, -0.09), (BIG, -0.08), (BIG, -0.17), (-BIG, -0.17)], 'YZ', -BIG, BIG, 'jaw', 'dark', limit=0.5,
                       subtract=[(grow(CF, 0.016), 'XZ', -BIG, 0.04)]))
    for sg in (1, -1):
        half = mirror_xz([(0.11, -BIG), (BIG, -BIG), (BIG, BIG), (0.11, BIG)], sg)
        parts.append(carve(s3, [(0.03, -0.08), (0.135, -0.08), (0.135, 0.04), (0.03, 0.04)], 'YZ', -BIG, BIG, 'pod',
                           also=[(half, 'XY', -BIG, BIG)], bevel=0.004))
        p2 = box('podCap', (0.012, 0.07, 0.07), (sg * 0.172, 0.085, -0.02), material='secondary', bevel=0.003)
        parts.append(p2)
    return cleanup(parts, names=('s0', 's1', 's2', 'base'))


def helm10(P):
    """Riptide: measured outline; original detailing - tapered secondary crown plate, hex-cornered visor
    under a brow ledge, dark mouth, cheek plates and two angled vent slots per side."""
    parts = []
    base = base_from_profile(P, step=3, us=U_MID, angle=34)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.023)
    V = [(-0.1, 0.042), (0.1, 0.042), (0.13, 0.0), (0.104, -0.058), (-0.104, -0.058), (-0.13, 0.0)]
    MOUTH = [(-0.08, -0.06), (0.08, -0.06), (0.06, -0.1), (-0.06, -0.1)]
    cut(under, prism(grow(V, 0.005), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    cut(s1, prism(grow(V, 0.012), 'XZ', -BIG, -0.03), 'DIFFERENCE')
    cut(s1, prism(MOUTH, 'XZ', -BIG, -0.05), 'DIFFERENCE')
    for sg in (1, -1):
        for (y0, z0) in ((-0.03, 0.12), (0.05, 0.1)):
            cut(s1, prism([(y0, z0), (y0 + 0.05, z0 + 0.008), (y0 + 0.045, z0 + 0.024), (y0 + 0.004, z0 + 0.02)], 'YZ',
                          (0.06 if sg > 0 else -BIG), (BIG if sg > 0 else -0.06)), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.96)]
    parts.append(carve(s3, [(-0.055, -BIG), (0.055, -BIG), (0.055, -0.1), (0.036, -0.05), (0.036, BIG), (-0.036, BIG), (-0.036, -0.05), (-0.055, -0.1)],
                       'XY', 0.07, BIG, 'crown', 'secondary', limit=0.5))
    parts.append(carve(s3, [(-0.1, 0.044), (0.1, 0.044), (0.134, 0.004), (0.15, 0.03), (0.1, 0.08), (-0.1, 0.08), (-0.15, 0.03), (-0.134, 0.004)],
                       'XZ', -BIG, -0.06, 'brow'))
    cut(s1, prism([(0.02, -BIG), (BIG, -BIG), (BIG, -0.075), (0.02, -0.075)], 'YZ', -BIG, BIG), 'DIFFERENCE')
    for sg in (1, -1):
        half = mirror_xz([(0.07, -BIG), (BIG, -BIG), (BIG, BIG), (0.07, BIG)], sg)
        parts.append(carve(s2, [(-0.07, 0.0), (0.0, -0.004), (0.17, 0.0), (0.17, 0.09), (0.04, 0.1), (-0.03, 0.07)], 'YZ', -BIG, BIG, 'sideplate',
                           also=[(half, 'XY', -BIG, BIG)]))
        parts.append(carve(s3, [(0.02, -0.07), (BIG, -0.07), (BIG, -0.04), (0.04, -0.04)], 'YZ', -BIG, BIG, 'rearband',
                           also=[(half, 'XY', -BIG, BIG)]))
    for sg in (1, -1):
        ck = mirror_xz([(0.07, -0.064), (0.12, -0.06), (0.15, -0.02), (0.15, -0.12), (0.1, -0.15), (0.06, -0.15)], sg)
        parts.append(carve(s3, ck, 'XZ', -BIG, -0.02, 'cheek', subtract=[(grow(V, 0.012), 'XZ', -BIG, -0.03)]))
    parts.append(carve(s2, [(-0.05, -0.1), (0.05, -0.1), (0.06, -0.17), (-0.06, -0.17)], 'XZ', -BIG, -0.06, 'chin'))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm_sentry(P):
    """Original design: wide visor split into two panes by a centre bar, twin crown ridges,
    angular cheek guards and a rear sensor stub."""
    parts = []
    base = base_from_profile(P, relax=3)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.023)
    V = [(-0.13, 0.04), (0.13, 0.04), (0.14, 0.0), (0.12, -0.04), (-0.12, -0.04), (-0.14, 0.0)]
    for L, g in ((under, 0.004), (s1, 0.012)):
        cut(L, prism(grow(V, g), 'XZ', -BIG, -0.04), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.965)]
    parts.append(carve(s3, [(-0.012, -0.06), (0.012, -0.06), (0.012, 0.06), (-0.012, 0.06)], 'XZ', -BIG, -0.06, 'bar'))
    parts.append(carve(s2, [(-0.15, 0.04), (0.15, 0.04), (0.15, 0.07), (-0.15, 0.07)], 'XZ', -BIG, -0.02, 'brow'))
    for sg in (1, -1):
        parts.append(carve(s3, mirror_xz([(0.03, -0.11), (0.05, -0.11), (0.05, BIG), (0.03, BIG)], sg), 'XY', 0.07, BIG, 'ridge', 'secondary', limit=0.5))
        parts.append(carve(s3, mirror_xz([(0.05, -0.044), (0.15, -0.044), (0.16, -0.1), (0.1, -0.16), (0.05, -0.16)], sg), 'XZ', -BIG, 0.0, 'cheek'))
    parts.append(carve(s2, [(-0.03, -0.05), (0.03, -0.05), (0.03, -0.17), (-0.03, -0.17)], 'XZ', -BIG, -0.05, 'chin', 'dark'))
    parts.append(carve(s2, [(0.06, -0.1), (BIG, -0.1), (BIG, -0.05), (0.06, -0.05)], 'YZ', -BIG, BIG, 'rearband', 'secondary', limit=0.5))
    parts.append(cyl('stub', 0.012, 0.05, (0.07, 0.17, 0.06), (70, 0, 0), 'metal', seg=12, bevel=0.002))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm_paragon(P):
    """Original design: chevron visor pointing down, forehead plate with three grooves,
    louvered side plates and a squared chin guard."""
    parts = []
    base = base_from_profile(P, step=3, us=U_MID, angle=34)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.023)
    V = [(-0.13, 0.03), (0.13, 0.03), (0.12, -0.0), (0.03, -0.05), (0.0, -0.06), (-0.03, -0.05), (-0.12, 0.0)]
    for L, g in ((under, 0.004), (s1, 0.012)):
        cut(L, prism(grow(V, g), 'XZ', -BIG, -0.04), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.965)]
    fp = carve(s2, [(-0.08, 0.04), (0.08, 0.04), (0.055, 0.13), (-0.055, 0.13)], 'XZ', -BIG, -0.06, 'forehead', 'secondary')
    if fp:
        for x in (-0.03, 0.0, 0.03):
            cut(fp, prism([(x - 0.004, 0.06), (x + 0.004, 0.06), (x + 0.004, 0.12), (x - 0.004, 0.12)], 'XZ', -BIG, -0.1), 'DIFFERENCE')
        parts.append(fp)
    for sg in (1, -1):
        half = mirror_xz([(0.08, -BIG), (BIG, -BIG), (BIG, BIG), (0.08, BIG)], sg)
        sp = carve(s2, [(-0.08, -0.03), (0.12, -0.03), (0.14, 0.09), (-0.04, 0.09)], 'YZ', -BIG, BIG, 'side', also=[(half, 'XY', -BIG, BIG)])
        if sp:
            for k in range(4):
                z = -0.01 + k * 0.025
                cut(sp, prism([(-0.03, z), (0.1, z), (0.1, z + 0.006), (-0.03, z + 0.006)], 'YZ', -BIG, BIG), 'DIFFERENCE')
            parts.append(sp)
        parts.append(carve(s3, mirror_xz([(0.04, -0.06), (0.14, -0.03), (0.15, -0.12), (0.04, -0.15)], sg), 'XZ', -BIG, -0.02, 'cheek'))
    parts.append(carve(s3, [(-0.04, -0.07), (0.04, -0.07), (0.04, -0.17), (-0.04, -0.17)], 'XZ', -BIG, -0.05, 'chin', 'secondary'))
    return cleanup(parts, names=('s1', 's2', 'base'))


def helm_overwatch(P):
    """Original design: narrow visor slit, monocular sensor pod on the right, crest fin,
    and overlapping hood plates down the back."""
    parts = []
    base = base_from_profile(P)
    under, s1, s2, s3 = layers(base, 0.008, 0.015, 0.023)
    V = [(-0.12, 0.02), (0.12, 0.02), (0.13, 0.0), (0.11, -0.02), (-0.11, -0.02), (-0.13, 0.0)]
    for L, g in ((under, 0.004), (s1, 0.01)):
        cut(L, prism(grow(V, g), 'XZ', -BIG, -0.04), 'DIFFERENCE')
    parts += [under, s1, visor_from(base, V, 0.97)]
    parts.append(carve(s3, [(-0.012, -BIG), (0.012, -BIG), (0.008, BIG), (-0.008, BIG)], 'XY', 0.1, BIG, 'fin', 'secondary', limit=0.5))
    for k, (z0, z1) in enumerate(((0.06, 0.1), (0.0, 0.05), (-0.07, -0.01))):
        parts.append(carve(s2 if k % 2 else s3, [(0.02 + k * 0.01, z0), (BIG, z0 - 0.02), (BIG, z1), (0.02 + k * 0.01, z1)], 'YZ', -BIG, BIG,
                           f'hood{k}', limit=0.5))
    for sg in (1, -1):
        parts.append(carve(s3, mirror_xz([(0.05, -0.03), (0.15, -0.03), (0.15, -0.14), (0.06, -0.16)], sg), 'XZ', -BIG, -0.02, 'cheek'))
    pod = cyl('pod', 0.03, 0.05, (0.1, -0.15, 0.05), (90, 0, 0), 'dark', seg=16, bevel=0.003)
    lens = cyl('lens', 0.018, 0.01, (0.1, -0.177, 0.05), (90, 0, 0), 'glow', seg=16)
    parts += [pod, lens]
    parts.append(carve(s2, [(-0.15, 0.03), (0.15, 0.03), (0.15, 0.065), (-0.15, 0.065)], 'XZ', -BIG, -0.02, 'brow'))
    return cleanup(parts, names=('s1', 's2', 'base'))


BUILDS = {'helm3': ('refs/helm3_profile.json', helm3), 'helm5': ('refs/helm5_profile.json', helm5), 'helm7': ('refs/helm7_profile.json', helm7), 'helm8': ('refs/helm8_profile.json', helm8), 'helm9': ('refs/helm9_profile.json', helm9),
          'helm4': ('refs/helm4_profile.json', helm4), 'helm10': ('refs/helm10_profile.json', helm10),
          'sentry': ('refs/helm9_profile.json', helm_sentry), 'paragon': ('refs/helm5_profile.json', helm_paragon),
          'overwatch': ('refs/helm7_profile.json', helm_overwatch)}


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
