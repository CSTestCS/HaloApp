# Shared Blender helpers for building armor pieces (run inside Blender).
# Conventions: Z up, the character faces -Y, +X is the character's left.
# glTF export converts to three.js (Y up, facing +Z) automatically.
import bpy, bmesh, math
from mathutils import Vector, Matrix

MAT_COLORS = {
    'primary': (0.30, 0.36, 0.22), 'secondary': (0.18, 0.25, 0.55), 'dark': (0.03, 0.035, 0.04),
    'metal': (0.45, 0.47, 0.5), 'visor': (0.9, 0.55, 0.1), 'glow': (0.3, 0.8, 1.0),
    'accentWhite': (0.95, 0.95, 0.9), 'accentBlue': (0.3, 0.75, 1.0), 'tooth': (0.85, 0.82, 0.72), 'suit': (0.1, 0.11, 0.12), 'skin': (0.35, 0.33, 0.3),
}


def reset():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def mat(name):
    m = bpy.data.materials.get(name)
    if m:
        return m
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes['Principled BSDF']
    c = MAT_COLORS.get(name, (0.5, 0.5, 0.5))
    b.inputs['Base Color'].default_value = (*c, 1)
    b.inputs['Roughness'].default_value = 0.12 if name == 'visor' else 0.45
    b.inputs['Metallic'].default_value = 0.9 if name in ('visor', 'metal') else 0.3
    if name in ('glow', 'accentWhite', 'accentBlue'):
        b.inputs['Emission Color'].default_value = (*c, 1)
        b.inputs['Emission Strength'].default_value = 3.0
    return m


def link(obj):
    bpy.context.scene.collection.objects.link(obj)
    return obj


def mesh_obj(name, verts, faces, material='primary'):
    me = bpy.data.meshes.new(name)
    me.from_pydata(verts, [], faces)
    me.update()
    o = bpy.data.objects.new(name, me)
    o.data.materials.append(mat(material))
    return link(o)


def band(name, profile, a0, a1, seg=48, material='primary', ry=1.0, rx=1.0, cy=0.0):
    """Sweep a closed 2D profile [(r, z), ...] around the Z axis from angle a0 to a1 (degrees,
    0 = front (-Y), +90 = left (+X)). ry/rx stretch the sweep into an ellipse. Ends are capped."""
    verts, faces = [], []
    n = len(profile)
    for i in range(seg + 1):
        a = math.radians(a0 + (a1 - a0) * i / seg)
        for (r, z) in profile:
            verts.append((math.sin(a) * r * rx, -math.cos(a) * r * ry + cy, z))
    for i in range(seg):
        for j in range(n):
            a, b = i * n + j, i * n + (j + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range(n))[::-1])
    faces.append(tuple(seg * n + j for j in range(n)))
    o = mesh_obj(name, verts, faces, material)
    fix_normals(o)
    return o


def sweep_x(name, profile, a0, a1, seg=40, material='primary', rz=1.0, ry=1.0, cz=0.0):
    """Sweep a closed profile [(r, x), ...] around the X axis (front-to-back arc over the top).
    angle 0 = straight up, positive tilts toward the back (+Y)."""
    verts, faces = [], []
    n = len(profile)
    for i in range(seg + 1):
        a = math.radians(a0 + (a1 - a0) * i / seg)
        for (r, x) in profile:
            verts.append((x, math.sin(a) * r * ry, math.cos(a) * r * rz + cz))
    for i in range(seg):
        for j in range(n):
            a, b = i * n + j, i * n + (j + 1) % n
            faces.append((a, b, b + n, a + n))
    faces.append(tuple(range(n))[::-1])
    faces.append(tuple(seg * n + j for j in range(n)))
    o = mesh_obj(name, verts, faces, material)
    fix_normals(o)
    return o


def chamfer_profile(r0, r1, z0, z1, c=0.004):
    """rectangular cross-section (radial r0..r1, height z0..z1) with chamfered outer corners."""
    return [(r0, z0), (r1 - c, z0), (r1, z0 + c), (r1, z1 - c), (r1 - c, z1), (r0, z1)]


HELM_C = 0.012          # helmet ellipsoid centre height
HELM_R = 0.15
HELM_ZS = 1.06


def surf_r(z, r=HELM_R, cz=HELM_C, zs=HELM_ZS):
    t = (z - cz) / (r * zs)
    return r * math.sqrt(max(0.0, 1 - t * t))


def skin_profile(z0, z1, d0, d1, c=0.005, n=8, r=HELM_R):
    """closed cross-section that hugs the helmet ellipsoid between heights z0..z1,
    from offset d0 (inner) to d1 (outer), with chamfered outer corners."""
    zs = [z0 + (z1 - z0) * i / n for i in range(n + 1)]
    inner = [(surf_r(z, r) + d0, z) for z in zs]
    outer = [(surf_r(z, r) + d1, z) for z in zs]
    outer[0] = (outer[0][0] - c, outer[0][1]); outer[-1] = (outer[-1][0] - c, outer[-1][1])
    outer.insert(1, (surf_r(z0 + c, r) + d1, z0 + c)); outer.insert(-1, (surf_r(z1 - c, r) + d1, z1 - c))
    return inner + list(reversed(outer))


def fix_normals(o):
    bm = bmesh.new(); bm.from_mesh(o.data)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    bm.to_mesh(o.data); bm.free()


def box(name, size, loc=(0, 0, 0), rot=(0, 0, 0), material='primary', bevel=0.0):
    bpy.ops.mesh.primitive_cube_add(size=1)
    o = bpy.context.object
    o.name = name
    o.scale = size
    o.location = loc
    o.rotation_euler = [math.radians(r) for r in rot]
    apply_tf(o)
    o.data.materials.clear(); o.data.materials.append(mat(material))
    if bevel:
        bev(o, bevel, 2, angle=60)
    return o


def cyl(name, r, h, loc=(0, 0, 0), rot=(0, 0, 0), material='primary', seg=32, bevel=0.0):
    bpy.ops.mesh.primitive_cylinder_add(radius=r, depth=h, vertices=seg)
    o = bpy.context.object
    o.name = name
    o.location = loc
    o.rotation_euler = [math.radians(a) for a in rot]
    apply_tf(o)
    o.data.materials.clear(); o.data.materials.append(mat(material))
    if bevel:
        bev(o, bevel, 2, angle=60)
    return o


def sphere(name, r, scale=(1, 1, 1), loc=(0, 0, 0), material='primary', seg=64, rings=32):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, segments=seg, ring_count=rings)
    o = bpy.context.object
    o.name = name
    o.scale = scale
    o.location = loc
    apply_tf(o)
    o.data.materials.clear(); o.data.materials.append(mat(material))
    return o


def apply_tf(o):
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    o.select_set(False)


def apply_mods(o):
    bpy.context.view_layer.objects.active = o
    for m in list(o.modifiers):
        try:
            bpy.ops.object.modifier_apply(modifier=m.name)
        except RuntimeError:
            o.modifiers.remove(m)


def cut(o, cutter, op='DIFFERENCE', apply=True, keep=False):
    if not apply:
        m = o.modifiers.new('bool', 'BOOLEAN'); m.operation = op; m.solver = 'EXACT'; m.object = cutter
    else:
        # exact boolean first; on a mesh that is not watertight it can wipe most of the object,
        # so fall back to the fast solver (and finally keep the original) when that happens
        before = o.data.copy(); n0 = len(o.data.vertices)
        bpy.context.view_layer.objects.active = o
        for solver in ('EXACT', 'FAST', None):
            if solver is None:
                o.data = before; print('CUT FAILED', o.name); break
            m = o.modifiers.new('bool', 'BOOLEAN'); m.operation = op; m.solver = solver; m.object = cutter
            bpy.ops.object.modifier_apply(modifier=m.name)
            n1 = len(o.data.vertices)
            if op != 'DIFFERENCE' or n1 > 0.4 * n0:
                break
            o.data = before.copy()
    if not keep:
        bpy.data.objects.remove(cutter, do_unlink=True)
    return o


def cutter_box(size, loc, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1)
    c = bpy.context.object
    c.scale = size; c.location = loc; c.rotation_euler = [math.radians(r) for r in rot]
    apply_tf(c)
    return c


def plane_cut(o, point, normal):
    """Remove everything on the +normal side of a plane (exact boolean with a big box)."""
    n = Vector(normal).normalized()
    c = cutter_box((2, 2, 2), (0, 0, 0))
    rot = n.to_track_quat('Z', 'Y').to_matrix().to_4x4()
    c.matrix_world = Matrix.Translation(Vector(point) + n * 1.0) @ rot
    return cut(o, c)


def bev(o, width=0.0025, seg=2, angle=35):
    m = o.modifiers.new('bevel', 'BEVEL')
    m.width = width; m.segments = seg; m.limit_method = 'ANGLE'
    m.angle_limit = math.radians(angle); m.harden_normals = True
    m.miter_outer = 'MITER_ARC'
    return m


def smooth(o, angle=40):
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.shade_smooth()
    try:
        bpy.ops.object.shade_auto_smooth(angle=math.radians(angle))
    except Exception:
        pass
    o.select_set(False)


FLAT = {'on': False}


def flat(o):
    bpy.context.view_layer.objects.active = o
    o.select_set(True)
    bpy.ops.object.shade_flat()
    o.select_set(False)


def finish(o, width=0.0025, seg=2, angle=35):
    if FLAT['on']:
        # low-poly hard surface: one chamfer step on sharp edges, flat-shaded planes
        bev(o, min(width, 0.0022), 1, 25)
        flat(o)
        return o
    bev(o, width, seg, angle)
    wn = o.modifiers.new('wn', 'WEIGHTED_NORMAL'); wn.keep_sharp = True
    smooth(o, angle)
    return o


def mirror_x(o):
    m = o.modifiers.new('mirror', 'MIRROR'); m.use_axis[0] = True
    return o


def join(objs, name):
    objs = [o for o in objs if o]
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        apply_mods(o)
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    bpy.ops.object.join()
    o = bpy.context.object
    o.name = name
    return o


def bake_ao_vertex_colors(o, samples=24):
    """Bake ambient occlusion into a vertex color layer (multiplied with material color in the app)."""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples
    me = o.data
    if 'AO' not in me.color_attributes:
        me.color_attributes.new('AO', 'BYTE_COLOR', 'CORNER')
    me.color_attributes.active_color = me.color_attributes['AO']
    bpy.ops.object.select_all(action='DESELECT')
    o.select_set(True); bpy.context.view_layer.objects.active = o
    sc.render.bake.target = 'VERTEX_COLORS'
    sc.cycles.bake_type = 'AO'
    sc.render.bake.margin = 0
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')


def bake_ao(objs, distance=0.04, samples=32):
    """Bake ambient occlusion into a per-corner color attribute on every object."""
    sc = bpy.context.scene
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples
    if not sc.world:
        sc.world = bpy.data.worlds.new('w')
    sc.world.light_settings.distance = distance
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        fix_normals(o)
        me = o.data
        if 'Col' not in me.color_attributes:
            me.color_attributes.new('Col', 'BYTE_COLOR', 'CORNER')
        me.color_attributes.active_color = me.color_attributes['Col']
        o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]
    sc.render.bake.target = 'VERTEX_COLORS'
    bpy.ops.object.bake(type='AO', target='VERTEX_COLORS')
    # a part whose normals came out inverted bakes almost black: fall back to no occlusion
    for o in objs:
        ca = o.data.color_attributes['Col']
        vals = [d.color[0] for d in ca.data]
        if vals and sorted(vals)[len(vals) * 3 // 4] < 0.3:
            for d in ca.data:
                d.color = (1, 1, 1, 1)


def export_glb(objs, path):
    bpy.ops.object.select_all(action='DESELECT')
    for o in objs:
        o.select_set(True)
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True, export_apply=True,
                              export_normals=True, export_texcoords=False, export_materials='EXPORT',
                              export_vertex_color='ACTIVE', export_all_vertex_colors=False)


def preview(path, cam_pos=(0.45, -0.55, 0.12), target=(0, 0, 0.01), res=420, samples=24, lens=60):
    sc = bpy.context.scene
    for o in list(sc.objects):
        if o.type in ('CAMERA', 'LIGHT'):
            bpy.data.objects.remove(o, do_unlink=True)
    cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam')))
    cam.data.lens = lens
    cam.location = cam_pos
    d = Vector(target) - Vector(cam_pos)
    cam.rotation_euler = d.to_track_quat('-Z', 'Y').to_euler()
    sc.camera = cam
    for (rot, e, col) in [((50, 10, 40), 2.2, (1, 0.97, 0.9)), ((70, 0, -140), 1.4, (0.6, 0.85, 1.0)), ((-30, 0, 180), 0.9, (0.8, 0.9, 1))]:
        l = link(bpy.data.objects.new('sun', bpy.data.lights.new('sun', 'SUN')))
        l.data.energy = e; l.data.color = col
        l.rotation_euler = [math.radians(a) for a in rot]
    w = bpy.data.worlds.new('w'); sc.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (0.03, 0.06, 0.09, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = 0.8
    sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = samples
    sc.render.resolution_x = sc.render.resolution_y = res
    sc.render.filepath = path
    sc.view_settings.view_transform = 'Standard'
    bpy.ops.render.render(write_still=True)


# ---------------------------------------------------------------- hard-surface workflow
def shaped_shell(name, shape_fn, seg=96, rings=48, r=0.15, material='primary'):
    """UV sphere deformed by shape_fn(x, y, z) -> (x, y, z)."""
    o = sphere(name, r, seg=seg, rings=rings, material=material)
    for v in o.data.vertices:
        v.co = Vector(shape_fn(*v.co))
    o.data.update()
    return o


def layer(src, name, d0, d1, material='primary'):
    """Solid skin between offsets d0..d1 (outward) of a closed surface object."""
    o = src.copy(); o.data = src.data.copy(); o.name = name
    link(o)
    o.modifiers.clear()
    o.data.materials.clear(); o.data.materials.append(mat(material))
    bm = bmesh.new(); bm.from_mesh(o.data)
    bm.normal_update()
    for v in bm.verts:
        v.co = v.co + v.normal * d0
    bm.to_mesh(o.data); bm.free()
    s = o.modifiers.new('solid', 'SOLIDIFY'); s.thickness = d1 - d0; s.offset = 1.0; s.use_even_offset = False; s.use_quality_normals = True
    apply_mods(o)
    return o


def prism(pts, plane, a, b, name='prism'):
    """2D outline extruded between a and b. plane: 'XZ' (front view, extrude along Y),
    'YZ' (side view, along X), 'XY' (top view, along Z)."""
    n = len(pts)
    verts = []
    for t in (a, b):
        for (u, v) in pts:
            if plane == 'XZ': verts.append((u, t, v))
            elif plane == 'YZ': verts.append((t, u, v))
            else: verts.append((u, v, t))
    faces = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))]
    for i in range(n):
        j = (i + 1) % n
        faces.append((i, j, n + j, n + i))
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    o = link(bpy.data.objects.new(name, me))
    fix_normals(o)
    return o


def _too_big(o, limit):
    return len(o.data.vertices) and max(o.dimensions) > limit


def carve(lay, pts, plane, a, b, name, material='primary', subtract=None, bevel=0.0025, limit=0.42, also=None):
    """Plate = copy of layer ∩ prism(outline); optional prisms subtracted afterwards.
    A failed exact boolean returns the cutter itself; detect that by size and retry with FAST."""
    for solver in ('EXACT', 'FAST'):
        o = lay.copy(); o.data = lay.data.copy(); o.name = name; link(o)
        o.data.materials.clear(); o.data.materials.append(mat(material))
        m = o.modifiers.new('b', 'BOOLEAN'); m.operation = 'INTERSECT'; m.solver = solver
        c = prism(pts, plane, a, b); m.object = c
        bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=m.name)
        bpy.data.objects.remove(c, do_unlink=True)
        for (sp, spl, sa, sb) in (also or []):
            m = o.modifiers.new('b', 'BOOLEAN'); m.operation = 'INTERSECT'; m.solver = solver
            c = prism(sp, spl, sa, sb); m.object = c
            bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=m.name)
            bpy.data.objects.remove(c, do_unlink=True)
        for (sp, spl, sa, sb) in (subtract or []):
            m = o.modifiers.new('b', 'BOOLEAN'); m.operation = 'DIFFERENCE'; m.solver = solver
            c = prism(sp, spl, sa, sb); m.object = c
            bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=m.name)
            bpy.data.objects.remove(c, do_unlink=True)
        if len(o.data.vertices) and not _too_big(o, limit):
            break
        if solver == 'FAST' and len(o.data.vertices) == 0:
            break
        bpy.data.objects.remove(o, do_unlink=True)
        o = None
    if o is None:
        print('CARVE FAILED', name)
        return None
    if len(o.data.vertices) == 0:
        bpy.data.objects.remove(o, do_unlink=True)
        print('CARVE EMPTY', name)
        return None
    finish(o, bevel, 2, 30)
    return o


def inset_poly(pts, d):
    """offset a 2D polygon inward by d (simple miter)."""
    n = len(pts)
    area = sum(pts[i][0] * pts[(i + 1) % n][1] - pts[(i + 1) % n][0] * pts[i][1] for i in range(n))
    sgn = 1 if area > 0 else -1
    out = []
    for i in range(n):
        p0, p1, p2 = Vector(pts[i - 1]), Vector(pts[i]), Vector(pts[(i + 1) % n])
        e1 = (p1 - p0).normalized(); e2 = (p2 - p1).normalized()
        n1 = Vector((-e1.y, e1.x)) * sgn; n2 = Vector((-e2.y, e2.x)) * sgn
        m = (n1 + n2); m = m.normalized() if m.length > 1e-6 else n1
        cosv = max(0.3, m.dot(n1))
        q = p1 + m * (d / cosv)
        out.append((q.x, q.y))
    return out


def scaled_copy(src, f, center=(0, 0, 0.012), name='sc'):
    o = src.copy(); o.data = src.data.copy(); o.name = name; link(o)
    o.modifiers.clear()
    c = Vector(center)
    for v in o.data.vertices:
        v.co = c + (v.co - c) * f
    o.data.update()
    return o


def shell_layer(src, d0, d1, name, material='primary', r=0.15):
    """Robust skin between offsets d0..d1: (src scaled out) minus (src scaled in).
    Unlike normal offsets this never self-intersects, so later booleans stay exact."""
    outer = scaled_copy(src, 1 + d1 / r, name=name)
    inner = scaled_copy(src, 1 + d0 / r, name=name + '_in')
    outer.data.materials.clear(); outer.data.materials.append(mat(material))
    cut(outer, inner, 'DIFFERENCE')
    return outer


def bisect_keep(o, point, normal):
    """Keep the part of a closed mesh on the +normal side of a plane, capping the cut (robust, no boolean)."""
    bm = bmesh.new(); bm.from_mesh(o.data)
    geom = bm.verts[:] + bm.edges[:] + bm.faces[:]
    res = bmesh.ops.bisect_plane(bm, geom=geom, plane_co=Vector(point), plane_no=-Vector(normal).normalized(), clear_outer=True)
    edges = [e for e in res['geom_cut'] if isinstance(e, bmesh.types.BMEdge)]
    if edges:
        bmesh.ops.holes_fill(bm, edges=edges)
    bm.to_mesh(o.data); bm.free()
    fix_normals(o)
    return o
