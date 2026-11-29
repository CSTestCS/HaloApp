# Cage modelling: shapes are lofted from designed cross-section rings, then
# smoothed with a subdivision surface while creased edges stay crisp.
# This gives authored silhouettes (flat planes, hard breaks) instead of spheres.
import bpy, bmesh, math
from mathutils import Vector
from lib import link, mat, apply_mods


def half_ring_pts(k):
    """k: dict of ring parameters -> list of (x, y) for the right half (x >= 0), front (-y) to back (+y).
    keys: yf front depth, xf front half width, xc cheek x, yc cheek y, xs side x, yb back depth, xb back half width."""
    return [
        (0.0, -k['yf']),
        (k['xf'], -k['yf'] + k.get('fr', 0.006)),
        (k['xc'], -k['yc']),
        (k['xs'], -k['yc'] * 0.35),
        (k['xs'] * 0.98, k['yb'] * 0.35),
        (k['xb'], k['yb'] * 0.85),
        (0.0, k['yb']),
    ]


def full_ring(k):
    h = half_ring_pts(k)
    # mirror (skip the two centre points when mirroring)
    left = [(-x, y) for (x, y) in reversed(h[1:-1])]
    return h + left            # front centre, right side ..., back centre, left side ... (closed)


def lerp_ring(a, b, t):
    return {key: a[key] + (b[key] - a[key]) * t for key in a if key in b}


def loft(name, levels, material='primary', cap_top=True, cap_bottom=True, crease_rings=(), crease_cols=(), subdiv=2, crease=0.9):
    """levels: list of (z, ringparams) ascending. Returns subdivided object.
    crease_rings: ring indices whose horizontal edges are creased; crease_cols: column indices
    (points along each ring) whose vertical edges are creased."""
    rings = [full_ring(k) for _, k in levels]
    n = len(rings[0])
    bm = bmesh.new()
    vs = []
    for (z, _), ring in zip(levels, rings):
        vs.append([bm.verts.new((x, y, z)) for (x, y) in ring])
    faces = []
    for i in range(len(vs) - 1):
        for j in range(n):
            f = bm.faces.new((vs[i][j], vs[i][(j + 1) % n], vs[i + 1][(j + 1) % n], vs[i + 1][j]))
            faces.append(f)
    if cap_top:
        # close the top with a fan around a centre vertex (subdivides cleanly, unlike one n-gon)
        top = vs[-1]
        cx = sum(v.co.x for v in top) / n; cy = sum(v.co.y for v in top) / n; cz = top[0].co.z + 0.006
        c = bm.verts.new((cx, cy, cz))
        for j in range(n):
            bm.faces.new((top[j], top[(j + 1) % n], c))
    if cap_bottom:
        bot = vs[0]
        cx = sum(v.co.x for v in bot) / n; cy = sum(v.co.y for v in bot) / n; cz = bot[0].co.z - 0.004
        c = bm.verts.new((cx, cy, cz))
        for j in range(n):
            bm.faces.new((bot[(j + 1) % n], bot[j], c))
    bm.normal_update()
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    cl = bm.edges.layers.float.new('crease_edge')
    for e in bm.edges:
        a, b = e.verts
        ia = next((i for i, ring in enumerate(vs) if a in ring), -1); ib = next((i for i, ring in enumerate(vs) if b in ring), -1)
        if ia < 0 or ib < 0:
            continue
        ja = vs[ia].index(a); jb = vs[ib].index(b)
        if ia == ib and ia in crease_rings:
            e[cl] = crease
        if ia != ib and ja == jb and (ja in crease_cols or (n - ja) % n in crease_cols):
            e[cl] = crease
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me); bm.free()
    o = link(bpy.data.objects.new(name, me))
    o.data.materials.append(mat(material))
    if subdiv:
        s = o.modifiers.new('sub', 'SUBSURF'); s.levels = subdiv; s.render_levels = subdiv
        apply_mods(o)
    return o
