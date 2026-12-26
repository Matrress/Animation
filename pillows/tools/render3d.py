"""The six pillows as 3D models, from their real measurements, in one light and one scale (Blender's Python module, bpy 4.4, Cycles).
The shapes: Classic, Thin, King, Super King and Baby are flat with rounded edges; Bio Anatomic has the wave, 12 cm on one side and 10 cm on the other.
The vertical channels are real openings through the latex. Pictures come out transparent, so they stand on any model's own colours.
Usage: python3.11 render3d.py <out dir> <job ...>     jobs: card:<key>  core:<key>  top:<key>  tray:<key>  wall:<key>  family  pair:<key>:<key>
"""
import sys, os, json, math, hashlib
import numpy as np, bpy
from skimage.measure import marching_cubes
from scipy.interpolate import PchipInterpolator
from mathutils import Vector
OUT = sys.argv[1]; os.makedirs(OUT, exist_ok=True)
P = {'baby': (50, 30, 6), 'thin': (60, 40, 7), 'classic': (60, 40, 14), 'bio': (60, 40, 12), 'king': (90, 40, 14), 'super-king': (150, 40, 14)}
FULL = os.environ.get('DRAFT') != '1'; VOX = .16 if FULL else .3
smax = lambda a, b, k: np.maximum(a, b) + np.square(np.maximum(k - np.abs(a - b), 0)) / (4 * k)
WAVE = PchipInterpolator([0, 1.5, 6.5, 13, 20.5, 28, 34, 38.5, 40], [10.6, 11.3, 12, 10.6, 8.1, 9.2, 10, 9.4, 8.8])   # height along the 40 cm, front to back

def body(key, x, y, z, grow=0.):
    L, W, H = P[key]
    if key == 'bio':
        yy = np.clip(y + W / 2, 0, W); h = WAVE(yy); g = np.gradient(WAVE(np.linspace(0, W, 401)), .1); s = np.sqrt(1 + np.interp(yy, np.linspace(0, W, 401), g) ** 2)
        d = smax((z + H / 2 - h) / s, -(z + H / 2), 1.5); d = smax(d, np.abs(y) - W / 2, 3.4); return smax(d, np.abs(x) - L / 2, 1.8) - grow
    r = min(H / 2 * .86, 5.6); crown = 1 + .11 * ((x / (L / 2)) ** 4 + (y / (W / 2)) ** 4) / 2
    q = [np.abs(x) - L / 2 + r, np.abs(y) - W / 2 + r, np.abs(z * crown) - H / 2 + r]
    return np.sqrt(sum(np.square(np.maximum(a, 0)) for a in q)) + np.minimum(np.maximum(np.maximum(q[0], q[1]), q[2]), 0) - r - grow

def grid(key, pad=1.2, vox=None):
    v = vox or VOX; L, W, H = P[key]; ax = [np.arange(-n / 2 - pad, n / 2 + pad + v, v, dtype='float32') for n in (L, W, H)]
    return ax, v
def holes(key):
    L, W, H = P[key]; s = 2.7; out = []; m = 4.2 if H > 8 else 3.2; j = 0; y = -W / 2 + m
    while y <= W / 2 - m + .01:
        x = -L / 2 + m + (s / 2 if j % 2 else 0)
        while x <= L / 2 - m + .01: out.append((x, y, .45 if (j + round(x / s)) % 2 or key != 'bio' else .30)); x += s
        y += s * .8; j += 1
    return out
def mesh(name, vol, ax, v, cut=None):
    V, F, N, _ = marching_cubes(vol, 0, spacing=(v, v, v)); V = V + np.array([a[0] for a in ax]); pass
    if cut is not None: keep = cut(V[F].mean(1)); F = F[keep]
    me = bpy.data.meshes.new(name); me.vertices.add(len(V)); me.vertices.foreach_set('co', (V / 10).astype('float32').ravel()); me.loops.add(F.size); me.loops.foreach_set('vertex_index', F.ravel().astype('int32'))
    me.polygons.add(len(F)); me.polygons.foreach_set('loop_start', np.arange(0, F.size, 3, dtype='int32')); me.polygons.foreach_set('loop_total', np.full(len(F), 3, dtype='int32')); me.update(calc_edges=True)
    me.polygons.foreach_set('use_smooth', np.ones(len(F), bool)); ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob); return ob
def core(key):
    ax, v = grid(key); x, y, z = np.meshgrid(*ax, indexing='ij', sparse=True); d = body(key, x, y, z).astype('float32')
    X, Y = np.meshgrid(ax[0], ax[1], indexing='ij'); h2 = np.full(X.shape, 9., 'float32')
    for a, b, r in holes(key):
        i0, i1 = np.searchsorted(ax[0], (a - 1.2, a + 1.2)); j0, j1 = np.searchsorted(ax[1], (b - 1.2, b + 1.2)); s = np.s_[i0:i1, j0:j1]; h2[s] = np.minimum(h2[s], np.hypot(X[s] - a, Y[s] - b) - r)
    d = smax(d, -h2[:, :, None], .22); ob = mesh('core-' + key, d, ax, v); ob.data.materials.append(latex()); return ob
def case(key, part):
    """the optional case: a fine woven cover with four soft corners; part 'top' or 'tray' (cut where the zip runs), 'wall' only the outer front of the tray"""
    L, W, H = P[key]; ax, v = grid(key, 4.2, .2 if FULL else .35); x, y, z = np.meshgrid(*ax, indexing='ij', sparse=True); u, w = np.abs(x) / (L / 2), np.abs(y) / (W / 2)
    ear = np.exp(-(((1.0 - u) * L / 2 / 4.6) ** 2 + ((1.0 - w) * W / 2 / 4.6) ** 2))   # the corners reach out and grow thin
    n = .16 * np.sin(x * .9 + 1.7 * np.sin(y * .23)) * np.clip(1 - np.abs(z) / (H / 2 + .5), 0, 1) + .09 * np.sin(y * .7 + x * .31) * np.clip(1 - np.abs(z) / (H / 2 + .5), 0, 1)
    d = body(key, x / (1 + .055 * ear), y / (1 + .075 * ear), z * (1 + 1.3 * ear), .45) + n; d = d.astype('float32')
    z0 = 0 if key != 'bio' else -1.2
    ob = mesh('case-' + part, d, ax, v, (lambda c: c[:, 2] > z0) if part == 'top' else (lambda c: c[:, 2] <= z0)); ob.data.materials.append(cloth(part == 'wall'))
    return ob
def nodes(m): m.use_nodes = True; return m.node_tree.nodes, m.node_tree.links
def latex():
    m = bpy.data.materials.get('latex') or bpy.data.materials.new('latex'); n, l = nodes(m); b = n['Principled BSDF']
    # real Dunlop latex, after the photographs of the galleries: warm cream that varies a little, a matt open-pored skin, and channels that go dark and brown inside
    b.inputs['Roughness'].default_value = .92; b.inputs['Specular IOR Level'].default_value = .12; b.inputs['Subsurface Weight'].default_value = .12; b.inputs['Subsurface Radius'].default_value = (.05, .035, .02)
    def noise(sc, det): t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = sc; t.inputs['Detail'].default_value = det; c = n.new('ShaderNodeTexCoord'); l.new(c.outputs['Object'], t.inputs['Vector']); return t
    def mix(f, a, c2, col=None): x = n.new('ShaderNodeMix'); x.data_type = 'RGBA'; l.new(f, x.inputs[0]); (l.new(col, x.inputs[6]) if col else setattr(x.inputs[6], 'default_value', a)); x.inputs[7].default_value = c2; return x.outputs[2]
    def ramp(f, lo, hi): r = n.new('ShaderNodeMapRange'); r.inputs[1].default_value = lo; r.inputs[2].default_value = hi; l.new(f, r.inputs[0]); return r.outputs[0]
    big, pore = noise(.35, 4), noise(26, 6); col = mix(ramp(big.outputs['Fac'], .35, .7), (.87, .81, .70, 1), (.83, .76, .63, 1)); col = mix(ramp(pore.outputs['Fac'], .58, .9), None, (.70, .61, .47, 1), col)
    ao = n.new('ShaderNodeAmbientOcclusion'); ao.inputs['Distance'].default_value = .9; ao.samples = 8; col = mix(ramp(ao.outputs['AO'], .62, .18), None, (.42, .27, .13, 1), col); l.new(col, b.inputs['Base Color'])
    u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .4; u.inputs['Distance'].default_value = .03; l.new(pore.outputs['Fac'], u.inputs['Height']); l.new(u.outputs['Normal'], b.inputs['Normal']); return m
def cloth(one_side):
    m = bpy.data.materials.new('cloth'); n, l = nodes(m); b = n['Principled BSDF']; b.inputs['Base Color'].default_value = (.90, .905, .90, 1); b.inputs['Roughness'].default_value = .85; b.inputs['Specular IOR Level'].default_value = .15; b.inputs['Sheen Weight'].default_value = .25
    c = n.new('ShaderNodeTexCoord'); w = [n.new('ShaderNodeTexWave') for _ in 'ab']
    for k, x in enumerate(w): x.inputs['Scale'].default_value = 7.5; x.bands_direction = 'XY'[k] if False else ('X', 'Y')[k]; l.new(c.outputs['Object'], x.inputs['Vector'])
    a = n.new('ShaderNodeMath'); a.operation = 'MULTIPLY'; l.new(w[0].outputs['Fac'], a.inputs[0]); l.new(w[1].outputs['Fac'], a.inputs[1]); u = n.new('ShaderNodeBump'); u.inputs['Strength'].default_value = .16; u.inputs['Distance'].default_value = .02; l.new(a.outputs[0], u.inputs['Height']); l.new(u.outputs['Normal'], b.inputs['Normal'])
    if one_side: g = n.new('ShaderNodeNewGeometry'); t = n.new('ShaderNodeBsdfTransparent'); x = n.new('ShaderNodeMixShader'); l.new(g.outputs['Backfacing'], x.inputs[0]); l.new(b.outputs[0], x.inputs[1]); l.new(t.outputs[0], x.inputs[2]); l.new(x.outputs[0], n['Material Output'].inputs['Surface'])
    return m
def light(name, loc, e, size, col=(1, 1, 1)):
    d = bpy.data.lights.new(name, 'SUN'); d.energy = e; d.angle = math.radians(size); d.color = col; o = bpy.data.objects.new(name, d); o.location = loc; o.rotation_euler = (-Vector(loc)).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o)
def scene(w, h, span, target=(0, 0, 0), shadow=None, az=-33, el=27, zoomk=1.0):
    """span: how many cm the picture is wide at the target"""
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = 28 if FULL else 24; s.cycles.use_denoising = True; s.render.film_transparent = True; s.render.resolution_x, s.render.resolution_y = (w, h) if FULL else (w // 2, h // 2); s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'; s.cycles.max_bounces = 5; s.render.threads_mode = 'AUTO'
    wd = bpy.data.worlds.new('w'); s.world = wd; wd.use_nodes = True; wd.node_tree.nodes['Background'].inputs[0].default_value = (.86, .93, 1, 1); wd.node_tree.nodes['Background'].inputs[1].default_value = .36
    light('key', (-14, -7, 16), 1.98, 24, (1, .985, .96)); light('fill', (16, -13, 7), .34, 50, (.93, .97, 1)); light('rim', (6, 16, 10), .42, 30)
    c = bpy.data.cameras.new('c'); c.lens = 110; c.sensor_width = 36; o = bpy.data.objects.new('c', c); D = span / 10 * 110 / 36; a, e = math.radians(az), math.radians(el); t = Vector(target) / 10
    o.location = t + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * D; o.rotation_euler = (t - o.location).to_track_quat('-Z', 'Y').to_euler(); bpy.context.collection.objects.link(o); s.camera = o; c.clip_end = 1000
    if shadow is not None: bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, shadow / 10)); f = bpy.context.object; f.is_shadow_catcher = True
    bpy.context.view_layer.update(); return o
def project(cam, pts):
    from bpy_extras.object_utils import world_to_camera_view as wv; s = bpy.context.scene; k = 1 if FULL else 2
    return [(round(q.x * s.render.resolution_x * k, 1), round((1 - q.y) * s.render.resolution_y * k, 1)) for q in (wv(s, cam, Vector(p) / 10) for p in pts)]
def shot(name): bpy.context.scene.render.filepath = os.path.join(OUT, name + '.png'); bpy.ops.render.render(write_still=True); print('done', name, flush=True)

for job in sys.argv[2:]:
    bpy.ops.wm.read_factory_settings(use_empty=True); a = job.split(':'); kind = a[0]
    if kind == 'family':
        cam = scene(2000, 1180, 232, (0, 0, 4), -.01, az=-24, el=27); rows = [('super-king', -20, 60, 1), ('king', -56, 4, 1), ('classic', 34, 4, 1), ('bio', -76, -52, 1), ('thin', 0, -52, 1), ('baby', 68, -48, 1)]
        for k, x, y, _ in rows: o = core(k); o.location = (x / 10, y / 10, P[k][2] / 20)
        shot('family')
    elif kind == 'card':     # one pillow, always in the same scale: 158 cm across the picture
        k = a[1]; cam = scene(1400, 760, 158, (0, 0, 1), -P[k][2] / 2 - .01); core(k); shot('card-' + k)
    elif kind == 'pair':     # one pillow on another (Classic Thin under or on top)
        lo, up = a[1], a[2]; cam = scene(1400, 900, 92, (0, 0, 2), -P[lo][2] / 2 - .01); core(lo); o = core(up); o.location = (0, 0, (P[lo][2] / 2 + P[up][2] / 2) / 10); shot('pair-%s-%s' % (lo, up))
    else:                    # the parts of Look Inside: the same camera, so that they lie exactly on each other
        k = a[1]; L, W, H = P[k]; span = L * 1.34 if L < 100 else L * 1.16; cam = scene(1200, 760, span, (0, 0, 0)); (core(k) if kind == 'core' else case(k, kind)); shot('%s-%s' % (kind, k))
        if kind == 'core':
            top = (lambda y: float(WAVE(y + W / 2)) - H / 2) if k == 'bio' else (lambda y: H / 2)
            hl = [(x, y, top(y)) for x, y, _ in holes(k)]; import random; random.seed(4); vis = [q for i, q in enumerate(hl) if i % max(1, len(hl) // 34) == 0]
            ys = np.linspace(-W / 2, W / 2, 60); prof = [(-L / 2, y, (float(WAVE(y + W / 2)) - H / 2) if k == 'bio' else H / 2 * min(1, math.sqrt(max(0, 1 - max(0, abs(y) - W / 2 + min(H / 2, W / 2)) ** 2 / min(H / 2, W / 2) ** 2)))) for y in ys]
            box = [(sx * L / 2, sy * W / 2, sz * H / 2) for sx in (-1, 1) for sy in (-1, 1) for sz in (-1, 1)]
            json.dump({'air': project(cam, vis), 'profile': project(cam, prof), 'base': project(cam, [(-L / 2, y, -H / 2) for y in (-W / 2, W / 2)]), 'box': project(cam, box), 'px_per_cm': 1200 / span}, open(os.path.join(OUT, 'geo-%s.json' % k), 'w'))
