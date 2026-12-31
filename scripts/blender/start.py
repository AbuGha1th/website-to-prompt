"""Starter for real objects. Everything here was run once with Blender 5.3 on an Apple M5.
In your own file:  import sys,os;sys.path.insert(0,'<this folder>');from start import *
Run:               blender -b --factory-startup --python my-object.py
"""
import bpy, glob, math, os, time
from mathutils import Vector

def setup(w=1440, h=900, samples=96):
    """Empty scene, Cycles on the graphics chip, see-through background, gentle film look."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.engine = 'CYCLES'; c = s.cycles
    try:
        p = bpy.context.preferences.addons['cycles'].preferences
        for kind in ('METAL', 'OPTIX', 'CUDA', 'HIP'):
            try: p.compute_device_type = kind; break
            except TypeError: pass
        p.get_devices()
        for d in p.devices: d.use = True
        c.device = 'GPU'
    except Exception as e: print('no graphics chip, slower:', e)
    c.samples = samples; c.use_denoising = True; c.max_bounces = 12; c.transmission_bounces = 10
    r = s.render; r.resolution_x, r.resolution_y = w, h; r.film_transparent = True
    r.image_settings.file_format = 'PNG'; r.image_settings.color_mode = 'RGBA'
    s.view_settings.view_transform = 'AgX'; s.view_settings.look = 'AgX - Medium High Contrast'
    return s

def world(name='studio', strength=.9, turn=0.):
    """Real light all around. Comes with Blender: city courtyard forest interior night studio sunrise sunset."""
    s = bpy.context.scene; w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; t = w.node_tree
    root = bpy.utils.resource_path('LOCAL')
    e = t.nodes.new('ShaderNodeTexEnvironment'); e.image = bpy.data.images.load(f'{root}/datafiles/studiolights/world/{name}.exr')
    m = t.nodes.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value = (0, 0, turn); c = t.nodes.new('ShaderNodeTexCoord')
    b = t.nodes['Background']; b.inputs['Strength'].default_value = strength
    t.links.new(c.outputs['Generated'], m.inputs[0]); t.links.new(m.outputs[0], e.inputs[0]); t.links.new(e.outputs[0], b.inputs[0])

def aim(o, at): o.rotation_euler = (Vector(at) - Vector(o.location)).to_track_quat('-Z', 'Y').to_euler()

def area(at, energy, size, colour=(1, 1, 1), to=(0, 0, 0)):
    """A soft window or lamp. Small = hard shadow, large = soft shadow."""
    l = bpy.data.lights.new('area', 'AREA'); l.energy, l.size, l.color = energy, size, colour
    o = bpy.data.objects.new('area', l); bpy.context.scene.collection.objects.link(o); o.location = at; aim(o, to); return o

def camera(at, to, lens=70, fstop=2.8, focus=None):
    """65 to 100 mm for objects. Wide lenses make small things look like toys."""
    c = bpy.data.cameras.new('cam'); o = bpy.data.objects.new('cam', c); bpy.context.scene.collection.objects.link(o)
    o.location = at; aim(o, to); c.lens = lens; c.dof.use_dof = True; c.dof.aperture_fstop = fstop
    c.dof.focus_distance = (Vector(at) - Vector(focus or to)).length; bpy.context.scene.camera = o; return o

def material(name, colour=(.5, .5, .5), rough=.5, metal=0., glass=0., ior=1.45, vary=.12, scale=6., bump=.1, bump_scale=40.):
    """Never one flat value: colour, roughness and surface all vary a little."""
    m = bpy.data.materials.new(name); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; I = b.inputs
    I['Metallic'].default_value, I['Transmission Weight'].default_value, I['IOR'].default_value = metal, glass, ior
    c = t.nodes.new('ShaderNodeTexCoord'); n = t.nodes.new('ShaderNodeTexNoise'); n.inputs['Scale'].default_value = scale; n.inputs['Detail'].default_value = 8
    t.links.new(c.outputs['Object'], n.inputs['Vector']); r = t.nodes.new('ShaderNodeValToRGB'); e = r.color_ramp.elements
    e[0].position, e[1].position = .3, .7
    e[0].color = (*[x * (1 - vary) for x in colour], 1); e[1].color = (*[min(x * (1 + vary), 1) for x in colour], 1)
    t.links.new(n.outputs[0], r.inputs[0]); t.links.new(r.outputs[0], I['Base Color'])
    q = t.nodes.new('ShaderNodeMapRange'); q.inputs[3].default_value = max(rough * (1 - vary * 1.5), 0); q.inputs[4].default_value = min(rough * (1 + vary * 1.5), 1)
    t.links.new(n.outputs[0], q.inputs[0]); t.links.new(q.outputs[0], I['Roughness'])
    f = t.nodes.new('ShaderNodeTexNoise'); f.inputs['Scale'].default_value = bump_scale; f.inputs['Detail'].default_value = 6; t.links.new(c.outputs['Object'], f.inputs['Vector'])
    k = t.nodes.new('ShaderNodeBump'); k.inputs['Strength'].default_value = bump; k.inputs['Distance'].default_value = .01
    t.links.new(f.outputs[0], k.inputs['Height']); t.links.new(k.outputs[0], I['Normal']); return m

def soften(o, width=.004, segments=3):
    """No edge in the world is perfectly sharp. This is what catches the light."""
    b = o.modifiers.new('bevel', 'BEVEL'); b.width, b.segments, b.limit_method = width, segments, 'ANGLE'
    o.modifiers.new('normals', 'WEIGHTED_NORMAL')
    for p in o.data.polygons: p.use_smooth = True

def ground():
    """Invisible floor that only keeps the shadow, so the page colour shows through."""
    bpy.ops.mesh.primitive_plane_add(size=40); o = bpy.context.object; o.is_shadow_catcher = True; return o

def frames(folder, count, pose):
    """Calls pose(0..1) and renders each picture. Skips finished ones, so you can stop and go on."""
    os.makedirs(folder, exist_ok=True); s = bpy.context.scene; t0 = time.time()
    for i in range(count):
        f = os.path.abspath(f'{folder}/{i:03d}.png')
        if os.path.exists(f): continue
        pose(i / max(count - 1, 1)); s.render.filepath = f; bpy.ops.render.render(write_still=True)
    print('SECONDS', round(time.time() - t0, 1), 'for', count, bpy.context.scene.cycles.device)
