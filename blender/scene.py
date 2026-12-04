import bpy, sys
out = sys.argv[1]
bpy.ops.wm.read_factory_settings(use_empty=False)  # default scene: Cube, Camera, Light

def mat(name, rgba):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = rgba
    m.diffuse_color = rgba  # viewport solid color
    return m

cube = bpy.data.objects["Cube"]
cube.data.materials.clear()
cube.data.materials.append(mat("Red", (1, 0, 0, 1)))

bpy.ops.mesh.primitive_uv_sphere_add(radius=1, location=(0, 3, 0), segments=64, ring_count=32)
sphere = bpy.context.active_object
sphere.name = "Sphere"
bpy.ops.object.shade_smooth()
sphere.data.materials.append(mat("Blue", (0, 0, 1, 1)))

bpy.ops.wm.save_as_mainfile(filepath=out + "/red_cube_blue_sphere.blend")

s = bpy.context.scene
s.render.engine = "CYCLES"; s.cycles.samples = 64; s.cycles.device = "CPU"
s.render.resolution_x, s.render.resolution_y = 960, 540
s.render.filepath = out + "/preview.png"
bpy.ops.render.render(write_still=True)
