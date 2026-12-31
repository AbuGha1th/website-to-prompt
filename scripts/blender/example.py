"""Smallest complete example: a glazed bowl and a brass ring on the page colour, turning in 5 pictures."""
import sys, os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from start import *
setup(1440, 900, 64); world('studio', .45, 1.2)
prof = [(0, 0), (.30, 0), (.33, .02), (.33, .05), (.55, .16), (.80, .42), (.90, .72), (.915, .735), (.90, .75), (.87, .735), (.77, .45), (.52, .22), (.2, .12), (0, .115)]
n = 160; V = [(r * math.cos(a * math.tau / n), r * math.sin(a * math.tau / n), z) for r, z in prof for a in range(n)]
F = [(i * n + a, i * n + (a + 1) % n, (i + 1) * n + (a + 1) % n, (i + 1) * n + a) for i in range(len(prof) - 1) for a in range(n)]
me = bpy.data.meshes.new('bowl'); me.from_pydata(V, [], F); bowl = bpy.data.objects.new('bowl', me); bpy.context.scene.collection.objects.link(bowl)
for p in me.polygons: p.use_smooth = True
u = bowl.modifiers.new('s', 'SUBSURF'); u.render_levels = 2
me.materials.append(material('glaze', (.012, .075, .12), .14, vary=.30, scale=3.5, bump=.05, bump_scale=9))
bpy.ops.mesh.primitive_torus_add(major_radius=.30, minor_radius=.045, major_segments=160, minor_segments=48, location=(1.15, -.35, .045)); ring = bpy.context.object
for p in ring.data.polygons: p.use_smooth = True
ring.data.materials.append(material('brass', (.80, .52, .20), .24, metal=1, vary=.18, scale=9, bump=.06, bump_scale=60))
ground(); area((-2.6, -1.2, 3.4), 190, 1.5, (1, .93, .84))  # one main light, so one shadow
cam = camera((0, -5.2, 2.3), (.25, 0, .28), 70, 4)
def pose(t):
    a = -.35 + .7 * t; cam.location = (5.2 * math.sin(a) + .25, -5.2 * math.cos(a), 2.3); aim(cam, (.25, 0, .28))
frames(sys.argv[sys.argv.index('--') + 1] if '--' in sys.argv else 'out', 5, pose)
