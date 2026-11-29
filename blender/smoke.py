import bpy, sys
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.15)
o = bpy.context.object
m = bpy.data.materials.new('primary'); m.use_nodes = True
m.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (0.3, 0.4, 0.25, 1)
o.data.materials.append(m)
cam = bpy.data.objects.new('cam', bpy.data.cameras.new('cam')); bpy.context.scene.collection.objects.link(cam)
cam.location = (0.35, -0.6, 0.2); cam.rotation_euler = (1.3, 0, 0.5); bpy.context.scene.camera = cam
light = bpy.data.objects.new('l', bpy.data.lights.new('l', 'SUN')); light.rotation_euler = (0.8, 0.2, 0.6); bpy.context.scene.collection.objects.link(light)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 16
sc.render.resolution_x = sc.render.resolution_y = 256; sc.render.filepath = sys.argv[-1] + '/smoke.png'
bpy.ops.render.render(write_still=True)
bpy.ops.export_scene.gltf(filepath=sys.argv[-1] + '/smoke.glb', export_format='GLB')
print('DONE')
