"""Web copies of the owner's topper pictures (26 Dec 2026). Input: his unpacked folder "Toppers " (never changed) and the pictures embedded in his own SVG compositions
(emb folder). Output: toppers/source/<model>/. Every operation is a crop, a scale, a cut-out set on his own blue sky, or a re-encode; one retouch: a mouse cursor left in
the picture of the two layers. Words and claims baked into the graphics are cropped away, never shown.
Run: python3 -I toppers/tools/media.py <"Toppers " folder> <emb folder>"""
import os, sys, glob, shutil
from PIL import Image, ImageFilter, ImageDraw, ImageChops
Z, E = sys.argv[1], sys.argv[2]; R = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'); AMB = os.path.join(R, '..', 'ambient', 'source', 'media-web')
B, D, P = [os.path.join(Z, n) for n in ('Bio Support ', 'Bio Support Dual ', 'For Partners ')]
sky = Image.open(glob.glob(E + '/*Copy_Copy_svg-13.png')[0]).convert('RGB')
def flat(p, bg=(255, 255, 255)):
    im = Image.open(p)
    if im.mode == 'RGBA': b = Image.new('RGB', im.size, bg); b.paste(im, mask=im.split()[3]); return b
    return im.convert('RGB')
def cut(p):
    im = Image.open(p).convert('RGBA'); return im.crop(im.split()[3].getbbox())
def scene(im, w, h, fill=.9, cy=.55, bg=None, shade=95):   # a cut-out standing on the owner's sky
    b = (sky.resize((w, h), Image.LANCZOS) if bg is None else Image.new('RGB', (w, h), bg)); s = min(w * fill / im.width, h * fill / im.height); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    x, y = (w - im.width) // 2, round(h * cy - im.height / 2); a = im.split()[3]; sh = Image.new('L', (w, h), 0); sh.paste(a.point(lambda v: v * shade // 255), (x, y + round(h * .035))); sh = sh.filter(ImageFilter.GaussianBlur(w / 60))
    b.paste((60, 92, 114), mask=sh); b.paste(im, (x, y), im); return b
def key_white(p, box=None):   # a studio picture on white: the white becomes transparent, softly
    im = flat(p); im = im.crop(box) if box else im; g = im.convert('L'); seed = Image.new('L', (im.width + 2, im.height + 2), 255); m = g.point(lambda v: 255 if v >= 236 else 0); seed.paste(m, (1, 1)); ImageDraw.floodfill(seed, (0, 0), 128); a = seed.crop((1, 1, im.width + 1, im.height + 1)).point(lambda v: 0 if v == 128 else 255).filter(ImageFilter.MinFilter(5)).filter(ImageFilter.GaussianBlur(1.6))
    im = im.convert('RGBA'); im.putalpha(a); return im.crop(a.getbbox())
def save(k, im, name, lim=1800, q=82):
    if max(im.size) > lim: s = lim / max(im.size); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    d = os.path.join(R, 'source', k); os.makedirs(d, exist_ok=True); p = os.path.join(d, name + '.webp'); im.convert('RGB').save(p, 'WEBP', quality=q, method=6); print(k, name, im.size, os.path.getsize(p) // 1024, 'KB')
BS, BD, PT = 'bio-support', 'bio-support-dual', 'partners-topper'
for k in (BS, BD, PT):
    os.makedirs(os.path.join(R, 'source', k), exist_ok=True)
    for f in ('cv0.webp', 'cv1.webp', 'cv2.webp', 'cv3.webp', 'postv0.jpg', 'postv1.jpg', 'postz.jpg', 'postd.jpg', 'poste.jpg', 'bucket.webp', 'block.webp', 'rear.webp', 'side.webp', 'zip.webp', 'pillow.webp'): shutil.copy(os.path.join(AMB, f), os.path.join(R, 'source', k, f))
fin = key_white(B + '/latex toper .webp'); bed = flat(P + '/latex mattress topper original dunlop rubber foam Copy.webp').crop((60, 230, 1960, 1330)); bend = flat(B + '/Untitled.webp').crop((0, 6, 2732, 1536)); fold = flat(Z + '/Untitled Copy.webp').crop((0, 595, 2700, 1640)); plan = flat(D + '/Untitled.png').rotate(90, expand=True)
cutaway = flat(B + '/ltn8.webp').crop((20, 520, 2732, 1760))
for k in (BS, BD, PT): save(k, bed, 'onbed'); save(k, plan, 'perforation', 1700, 72)
save(BS, scene(fin, 1900, 1264, .86, .56), 'hero'); save(BS, scene(fin, 1500, 1000, .92, .54, (255, 255, 255)), 'finished'); save(BS, cutaway, 'cutaway'); save(BS, scene(cut(B + '/Untitled.png'), 1684, 1100, .94, .5), 'core'); save(BS, bend, 'bend'); save(BS, fold, 'fold'); save(BS, bend.crop((60, 200, 1000, 1000)), 'band', 320)
two = Image.open(D + '/Untitled 2.png').convert('RGBA')
x0, y0, w0, h0 = 1105, 1137, 52, 54   # retouch: the arrow of a mouse (about 36 x 40 px), covered with the same surface 60 px to the right, along the slope of the edge
src = two.crop((x0 + 60, y0 - 9, x0 + 60 + w0, y0 - 9 + h0)); m = Image.new('L', src.size, 0); ImageDraw.Draw(m).rounded_rectangle((5, 5, w0 - 6, h0 - 6), 9, fill=255); two.paste(src, (x0, y0), m.filter(ImageFilter.GaussianBlur(2)))
two.crop((1000, 1050, 1300, 1300)).save(os.path.join(E, '..', 'png', 'cursor.png'))
two = two.crop(two.split()[3].point(lambda v: 255 if v > 12 else 0).getbbox()); dual = cut(glob.glob(E + '/*Copy_Copy_svg-14.png')[0])
save(BD, scene(two, 1900, 1264, .93, .5), 'hero'); save(BD, scene(two, 1684, 1100, .94, .5), 'layers'); save(BD, scene(two, 1500, 1000, .94, .5, (255, 255, 255)), 'finished')
save(BD, flat(D + '/Untitled Copy.webp').crop((130, 420, 2700, 1980)), 'core'); save(BD, flat(D + '/Untitled 2.webp').crop((0, 6, 2732, 1536)), 'corner'); save(BD, flat(D + '/Untitled 3.webp').crop((0, 6, 2732, 1530)), 'bend'); save(BD, flat(D + '/Untitled.webp').crop((16, 0, 1774, 1769)), 'fold', 1500)
save(BD, flat(D + '/larex mattress toper natural rubber foam.webp').crop((0, 6, 2732, 1530)), 'roll'); save(BD, flat(D + '/Untitled Copy Copy.webp').crop((230, 440, 2560, 1460)), 'float'); save(BD, scene(dual, 1700, 1100, .96, .5, (255, 255, 255), 0), 'cutaway'); save(BD, flat(D + '/Untitled 2.webp').crop((900, 200, 2700, 1500)), 'band', 320)
rolled = cut(glob.glob(E + '/*partners_latex_mattress_svg-12.png')[0]); halves = cut(P + '/Untitled.png'); ramp = Image.new('L', halves.size, 255); [ramp.paste(round(255 * x / 110), (x, 0, x + 1, halves.height)) for x in range(110)]; halves.putalpha(ImageChops.multiply(halves.split()[3], ramp))
save(PT, scene(rolled, 1900, 1264, .84, .5), 'hero'); save(PT, scene(rolled, 1500, 1100, .96, .5, (255, 255, 255)), 'rolled'); save(PT, scene(halves, 1684, 1100, .98, .52, None, 0), 'halves'); save(PT, flat(P + '/Untitled.webp').crop((0, 520, 2732, 1330)), 'front'); save(PT, scene(halves, 1500, 1000, .9, .52, (255, 255, 255), 0), 'finished')
save(PT, bend, 'bend'); save(PT, fold, 'fold'); save(PT, flat(B + '/Untitled.webp').crop((1300, 250, 2700, 1400)), 'edge', 1400); save(PT, scene(rolled, 640, 480, 1.1, .5), 'band', 320)
