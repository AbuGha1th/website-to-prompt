"""Builds the kiln, calculates its light once, and writes the files the page needs.
Worked example from the first study (a brick kiln). Take the method, not the subject.
Run:  blender -b --factory-startup --python bake-many.py -- <out folder> [samples]
All sizes in metres. s = way along the tunnel, l = left (-) to right (+), z = height."""
import bpy, mathutils, math, random, struct, sys, time
import numpy as np
args = sys.argv[sys.argv.index('--') + 1:]; OUT = args[0]; SAMPLES = int(args[1]) if len(args) > 1 else 96
R, HALF, SPRING, RISE = 26., 1.8, 1.1, 1.6            # bend, half width, where the vault starts, how high it goes
S0, S1, DOORS = -4., 34., [4.4, 12.4, 20.4, 28.4]
MW, MH = 2048, 1024                                   # light picture of the tunnel: way x around
t0 = time.time(); random.seed(7)
def P(s, l, z): a = s / R; r = R - l; return (R - r * math.cos(a), r * math.sin(a), z)

bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene
sc.render.engine = 'CYCLES'; c = sc.cycles
p = bpy.context.preferences.addons['cycles'].preferences; p.compute_device_type = 'METAL'; p.get_devices()
for d in p.devices: d.use = True
c.device = 'GPU'; c.samples = SAMPLES; c.max_bounces = 6; c.diffuse_bounces = 6; c.sample_clamp_indirect = 3
def add(name, verts, faces):
    m = bpy.data.meshes.new(name); m.from_pydata(verts, [], faces); o = bpy.data.objects.new(name, m); sc.collection.objects.link(o); return o
def mat(name, col):
    m = bpy.data.materials.new(name); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']
    b.inputs['Base Color'].default_value = (*col, 1); b.inputs['Roughness'].default_value = 1; b.inputs['Specular IOR Level'].default_value = 0; return m

# --- tunnel: one strip. u = way, v = around, starting at the middle of the floor, going left, up, over, down
prof = [(0, 0), (-.6, 0), (-1.2, 0), (-HALF, 0)] + [(-HALF, SPRING * k / 5) for k in range(1, 6)]
prof += [(-HALF * math.cos(math.pi * k / 28), SPRING + RISE * math.sin(math.pi * k / 28)) for k in range(1, 28)]
prof += [(HALF, SPRING * k / 5) for k in range(5, -1, -1)] + [(1.2, 0), (.6, 0), (0, 0)]
d = [0]
for a, b in zip(prof, prof[1:]): d.append(d[-1] + math.dist(a, b))
V = [x / d[-1] for x in d]; NS = 304; tv, tf, tuv = [], [], []
def door(s, l, z): return l < -1.2 and any(abs(s - q) < .5 and (z < 1.15 or math.hypot(s - q, z - 1.15) < .5) for q in DOORS)
for i in range(NS + 1):
    s = S0 + (S1 - S0) * i / NS
    for l, z in prof: tv.append(P(s, l, z))
n = len(prof)
for i in range(NS):
    s = S0 + (S1 - S0) * (i + .5) / NS
    for j in range(n - 1):
        l, z = (prof[j][0] + prof[j + 1][0]) / 2, (prof[j][1] + prof[j + 1][1]) / 2
        if door(s, l, z): continue
        tf.append((i * n + j, (i + 1) * n + j, (i + 1) * n + j + 1, i * n + j + 1))
        tuv += [(i / NS, V[j]), ((i + 1) / NS, V[j]), ((i + 1) / NS, V[j + 1]), (i / NS, V[j + 1])]
tunnel = add('tunnel', tv, tf); uv = tunnel.data.uv_layers.new(name='way').data
for k, q in enumerate(tuv): uv[k].uv = q
tm = mat('wall', (.42, .38, .35)); tunnel.data.materials.append(tm)

# --- doors: thick jambs with an arch, open to the day
jv, jf = [], []
for q in DOORS:
    arch = [(-.5, 0), (-.5, .4), (-.5, .8), (-.5, 1.15)] + [(-.5 * math.cos(math.pi * k / 12), 1.15 + .5 * math.sin(math.pi * k / 12)) for k in range(1, 12)] + [(.5, 1.15), (.5, .8), (.5, .4), (.5, 0), (0, 0), (-.5, 0)]
    for a, b in zip(arch, arch[1:]):
        for e in range(5):
            l0, l1 = -1.55 - e * .3, -1.55 - (e + 1) * .3; k = len(jv)
            jv += [P(q + a[0], l0, a[1]), P(q + b[0], l0, b[1]), P(q + b[0], l1, b[1]), P(q + a[0], l1, a[1])]; jf.append((k, k + 1, k + 2, k + 3))
jamb = add('jamb', jv, jf); jamb.data.materials.append(tm)

# --- bricks: open stacks, so that heat could pass. A corner table shared with the page
FACES = [((0, 0, 1), (1, 0, 0), (0, 1, 0)), ((0, 0, -1), (0, 1, 0), (1, 0, 0)), ((1, 0, 0), (0, 1, 0), (0, 0, 1)), ((-1, 0, 0), (0, 0, 1), (0, 1, 0)), ((0, 1, 0), (0, 0, 1), (1, 0, 0)), ((0, -1, 0), (1, 0, 0), (0, 0, 1))]
CORNER = [tuple(.5 * (N[k] + U[k] * a + W[k] * b) for k in range(3)) for N, U, W in FACES for a, b in ((-1, -1), (1, -1), (1, 1), (-1, 1))]
L, B, H = .25, .118, .074; bricks = []
for side in (-1, 1):
    s = .7 if side < 0 else -.95                                                        # right: already beside us, so it runs away as a wall
    while s < 24:                                                                        # further on the bend hides them
        top = random.choice([20, 21, 22, 22, 23]); lean = random.uniform(-.012, .012)
        if not (side < 0 and any(abs(s + .4 - q) < .98 for q in DOORS)):
            for y in range(top):
                along = y % 2
                for a in range(3):
                    for b in range(5):
                        if y < top - 1 and a == 1 and b in (1, 2, 3): continue          # never seen
                        if y == top - 1 and random.random() < .35: continue              # the top row is not finished
                        ls = (s + .13 + a * .272, side * (.68 + b * .172)) if along else (s + .06 + b * .168, side * (.745 + a * .272))
                        bricks.append((ls[0] + random.gauss(0, .005), ls[1] + random.gauss(0, .005) + lean * y / 10, H / 2 + y * (H + .0015), (0 if along else math.pi / 2) + random.gauss(0, .022)))
        s += random.uniform(1.1, 1.24)
for _ in range(26):                                                                     # some lie about
    bricks.append((random.uniform(.8, 24), random.choice([-1, 1]) * random.uniform(.42, .56), H / 2, random.uniform(0, 3)))
bv, bf, rec = [], [], []
for s, l, z, turn in bricks:
    X = P(s, l, z); A = turn + math.pi / 2 - s / R; ca, sa = math.cos(A), math.sin(A); k = len(bv); rec.append((*X, A, s, l))
    for x, y, w in CORNER: x *= L; y *= B; bv.append((X[0] + x * ca - y * sa, X[1] + x * sa + y * ca, X[2] + w * H))
    bf += [(k + f * 4, k + f * 4 + 1, k + f * 4 + 2, k + f * 4 + 3) for f in range(6)]
stack = add('stack', bv, bf); stack.data.materials.append(mat('clay', (.46, .42, .38)))

# --- light: only the doors, and a little from behind us
sc.world = bpy.data.worlds.new('w'); sc.world.use_nodes = True; sc.world.node_tree.nodes['Background'].inputs[0].default_value = (.5, .62, .8, 1); sc.world.node_tree.nodes['Background'].inputs[1].default_value = .012
def area(at, to, w, h, power, col):
    from mathutils import Vector
    q = bpy.data.lights.new('a', 'AREA'); q.shape = 'RECTANGLE'; q.size, q.size_y, q.energy, q.color = w, h, power, col
    o = bpy.data.objects.new('a', q); sc.collection.objects.link(o); o.location = at; o.rotation_euler = (Vector(to) - Vector(at)).to_track_quat('-Z', 'Y').to_euler()
for q in DOORS:
    area(P(q, -3.15, .95), P(q, 0, .7), 1.0, 1.7, 90, (.80, .90, 1.))                   # sky
    area(P(q - 1.1, -4.6, 3.0), P(q + .25, -.6, .15), .3, .3, 230, (1., .90, .74))       # a flat, low sun
area(P(-3.8, 0, 1.6), P(3, 0, .9), 2.6, 1.8, 7, (.72, .84, 1.))

q = bpy.data.lights.new('hatch', 'SPOT'); q.energy, q.color, q.spot_size, q.spot_blend, q.shadow_soft_size = 48, (1., .93, .82), .62, .35, .05     # a hatch behind us rakes over one stack
o = bpy.data.objects.new('hatch', q); sc.collection.objects.link(o); o.location = P(-1.6, -1.0, 2.15); o.rotation_euler = (mathutils.Vector(P(1.5, .8, 1.0)) - o.location).to_track_quat('-Z', 'Y').to_euler()

# --- calculate
def bake(o, kind, target):
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active = o; sc.render.bake.target = target
    if kind == 'AO': bpy.ops.object.bake(type='AO')
    else: sc.render.bake.use_pass_color = False; bpy.ops.object.bake(type='DIFFUSE', pass_filter={'DIRECT', 'INDIRECT'})
sc.world.light_settings.distance = .9
def corners(o, kind):
    at = o.data.color_attributes.new(kind, 'FLOAT_COLOR', 'CORNER'); o.data.color_attributes.active_color = at; bake(o, kind, 'VERTEX_COLORS')
    a = np.empty(len(at.data) * 4, np.float32); at.data.foreach_get('color', a); return a.reshape(-1, 4)[:, :3]
def picture(o, kind):
    im = bpy.data.images.new(kind, MW, MH, float_buffer=True); im.colorspace_settings.name = 'Non-Color'
    nt = tm.node_tree; nd = nt.nodes.new('ShaderNodeTexImage'); nd.image = im; nt.nodes.active = nd; sc.render.bake.margin = 6; bake(o, kind, 'IMAGE_TEXTURES')
    a = np.empty(MW * MH * 4, np.float32); im.pixels.foreach_get(a); nt.nodes.remove(nd); return a.reshape(MH, MW, 4)[:, :, :3]
def soft(a, n):                                                                          # take the noise out, keep the shape
    for _ in range(n):
        q = np.pad(a, ((1, 1), (1, 1), (0, 0)), 'edge'); a = (q[1:-1, 1:-1] * 4 + (q[:-2, 1:-1] + q[2:, 1:-1] + q[1:-1, :-2] + q[1:-1, 2:]) * 2 + q[:-2, :-2] + q[2:, 2:] + q[:-2, 2:] + q[2:, :-2]) / 16
    return a
enc = lambda a: (np.clip(np.sqrt(np.clip(a, 0, None) / 4), 0, 1) * 255 + .5).astype(np.uint8)   # light up to 4, square root
day, ao = corners(stack, 'DIFFUSE'), corners(stack, 'AO'); print('BRICKS', len(bricks), 'light max', day.max(), 'mean', day.mean(), round(time.time() - t0)); assert day.max() > .2
jd, ja = corners(jamb, 'DIFFUSE'), corners(jamb, 'AO')
td, ta = soft(picture(tunnel, 'DIFFUSE'), 3), soft(picture(tunnel, 'AO'), 3); print('TUNNEL max', td.max(), round(time.time() - t0))
open(f'{OUT}/bricks.bin', 'wb').write(struct.pack('<I', len(bricks)) + np.array(rec, np.float32).tobytes() + np.concatenate([enc(day), (np.clip(ao[:, :1], 0, 1) * 255).astype(np.uint8)], 1).tobytes())
open(f'{OUT}/jamb.bin', 'wb').write(struct.pack('<I', len(jv)) + np.array(jv, np.float32).tobytes() + np.concatenate([enc(jd), (np.clip(ja[:, :1], 0, 1) * 255).astype(np.uint8)], 1).tobytes())
def save(name, rgb):
    im = bpy.data.images.new(name, MW, MH); im.colorspace_settings.name = 'Non-Color'; q = np.ones((MH, MW, 4), np.float32); q[:, :, :3] = rgb; im.pixels.foreach_set(q.ravel()); im.filepath_raw = f'{OUT}/{name}.png'; im.file_format = 'PNG'; im.save()
save('tunnel-day', enc(td) / 255); save('tunnel-ao', np.clip(ta, 0, 1))
print('DONE', round(time.time() - t0), 's')
