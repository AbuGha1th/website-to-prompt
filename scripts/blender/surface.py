"""Makes the surfaces: six bricks and one piece of vault. Red, green = slope of the surface, blue = tone (128 = unchanged).
Run:  blender -b --factory-startup --python surface.py -- <out folder>"""
import sys, numpy as np, bpy
OUT = sys.argv[sys.argv.index('--') + 1]; rng = np.random.default_rng(11)
def noise(h, w, fy, fx):                                          # smooth, repeats at the edges
    g = rng.random((fy, fx)); y, x = np.arange(h) * fy / h, np.arange(w) * fx / w; i, j = y.astype(int), x.astype(int); u, v = (y - i)[:, None], (x - j)[None]; u, v = u*u*(3-2*u), v*v*(3-2*v)
    a, b, c, d = g[np.ix_(i % fy, j % fx)], g[np.ix_(i % fy, (j+1) % fx)], g[np.ix_((i+1) % fy, j % fx)], g[np.ix_((i+1) % fy, (j+1) % fx)]
    return (a*(1-v)+b*v)*(1-u)+(c*(1-v)+d*v)*u
def cloud(h, w, fy, fx, n=5): return sum(noise(h, w, fy * 2**k, fx * 2**k) * .5**k for k in range(n)) / sum(.5**k for k in range(n))
st = lambda a, b, x: (lambda t: t*t*(3-2*t))(np.clip((x - a) / (b - a), 0, 1))
def pits(h, w, n, r0, r1, mm):                                    # round and long holes, no two alike
    out = np.zeros((h, w)); yy, xx = np.mgrid[0:h, 0:w]
    for _ in range(n):
        r = rng.uniform(r0, r1) ** 1.0 / mm; cy, cx, t, q = rng.uniform(0, h), rng.uniform(0, w), rng.uniform(0, 3.1), rng.uniform(.35, 1); m = int(r * 1.6) + 2
        s = np.s_[max(0, int(cy)-m):int(cy)+m, max(0, int(cx)-m):int(cx)+m]; y, x = yy[s] - cy, xx[s] - cx; a, b = x*np.cos(t)+y*np.sin(t), (y*np.cos(t)-x*np.sin(t)) / q
        out[s] = np.maximum(out[s], np.clip(1 - (a*a + b*b) / (r*r), 0, 1) ** .5 * rng.uniform(.4, 1))
    return out
def pack(height, tone, mm, k):                                    # height in mm
    gy, gx = np.gradient(height, mm); return np.stack([np.clip(.5 - gx * k, 0, 1), np.clip(.5 - gy * k, 0, 1), np.clip(tone * .5, 0, 1)], -1)
def save(name, a):
    h, w, _ = a.shape; im = bpy.data.images.new(name, w, h); im.colorspace_settings.name = 'Non-Color'; q = np.ones((h, w, 4), np.float32); q[..., :3] = a[::-1]; im.pixels.foreach_set(q.ravel()); im.filepath_raw = f'{OUT}/{name}.png'; im.file_format = 'PNG'; im.save()

W, H, MM = 768, 384, 250 / 768; cells = []                        # one brick side: 250 x 125 mm, the lower part is used
for v in range(6):
    big, mid, fine = cloud(H, W, 2, 4), cloud(H, W, 8, 16), cloud(H, W, 48, 96, 3); drag = cloud(H, W, 60, 3, 3)
    height = big * 2.6 + mid * 1.0 + fine * .5 + (drag - .5) * .2; hole = np.maximum(pits(H, W, 120, .5, 1.6, MM), pits(H, W, 5, 2., 5., MM)); height -= hole * 1.5
    for _ in range(rng.integers(1, 4)):                           # fingers that lifted it when it was wet
        cy, cx = rng.uniform(.1, .5) * H, rng.uniform(.1, .9) * W; y, x = np.mgrid[0:H, 0:W]; height -= 1.5 * np.exp(-((x - cx) / 34) ** 2 - ((y - cy) / 52) ** 2)
    crack = np.abs(cloud(H, W, 3, 6) - .5); crack = (1 - st(.0, .009, crack)) * st(.52, .66, cloud(H, W, 2, 3)); height -= crack * 1.2
    grit = st(.80, .93, noise(H, W, 130, 260)) * st(.4, .7, mid); height += grit * .35
    cells.append(pack(height, .72 + .34 * big + .30 * mid + .14 * fine - .42 * hole - .5 * crack + .14 * grit, MM, .62))
save('clay', np.concatenate(cells, 0))

W = H = 1024; MM = 2096 / 1024; y, x = np.mgrid[0:H, 0:W] * MM; cw, ch = 262., 87.333                  # vault: 8 bricks by 24 courses, repeats
row = np.floor(y / ch).astype(int); xx = x + (row % 2) * cw / 2 + (rng.random(24)[row % 24] - .5) * 40; col = np.floor(xx / cw).astype(int) % 8; r = rng.random((24, 8))[row % 24, col]; r2 = rng.random((24, 8))[row % 24, col]
fx, fy = xx % cw, y % ch; e = np.minimum(np.minimum(fx, cw - fx), np.minimum(fy, ch - fy)) + (cloud(H, W, 40, 40, 3) - .5) * 9; body = st(3.5, 9.5, e)
mid, fine = cloud(H, W, 24, 24), cloud(H, W, 128, 128, 3); hole = pits(H, W, 700, 2., 7., MM)
height = body * (7 + r * 5) + mid * 5 + fine * 1.6 - hole * 3 * body + (fx / cw - .5) * (r2 - .5) * 9 * body
save('vault', pack(height, (.55 + .55 * r + .4 * mid) * (.62 + .38 * body) + .12 * fine - .25 * hole * body, MM, .55))
