#!/usr/bin/env python3
"""Open channels (owner correction, 14 Dec).

The book's line drawings of the capsule core show each capsule with a small pocket (the central channel) that is closed at
the top by the head's outline and ends, rounded, a third of the way down: the capsule reads like a jar with a bottom.
In the product every capsule is a channel with a capsule round it, and the channel runs the full depth of the core: open at the
top surface and open at the underside, across the whole width of the core. That is the strongest ventilation system.

This tool reads the drawings from source/<model>/media/, finds the pockets in each one (flat pale-blue rectangles standing in
a row, with the core's bottom edge below them), and redraws each pocket as a channel through the whole core:
  - the outline across the top of the pocket is opened (the channel opens to the surface),
  - the pocket continues, with thin walls, down to the core's bottom edge, and the bottom outline is opened (the channel opens to
    the underside, with a short fading stub below),
  - everything else in the drawing (heads, the narrow gaps, arrows, dots, leader lines, dimension bar, panel) is left as drawn.
The result is written as lossless PNG (flat colours; no codec artefacts) to assets/core/<original name>.png. The build uses it
in place of the original. Photographs are never touched: a drawing is only changed when 3 or more pockets are found in a row.

Usage: python3 bio-comfort/tools/open-channels.py [--sheet before-after.png]
"""
import os, sys, json
import numpy as np
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, '..')
OUT = os.path.join(ROOT, 'assets', 'core')
MODELS = ['bio-comfort', 'bio-comfort-dual-plush']


def pocket_mask(a):
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    return (b - r >= 14) & (b >= 220) & (r >= 120) & (r <= 232) & (g >= r) & (a[..., 3] > 200)


def runs(flags, min_len, gap=0):
    """Runs of True of at least min_len; a hole of up to `gap` is bridged (a leader dot or line crossing a pocket)."""
    out, start, last = [], None, None
    for i, f in enumerate(list(flags) + [False] * (gap + 2)):
        if f:
            if start is None: start = i
            last = i
        elif start is not None and i - last > gap:
            if last - start + 1 >= min_len: out.append((start, last))
            start = None
    return out


def find_pockets(a):
    """Return [(x0, x1, ytop, ybot_pocket)] for pocket rectangles standing in a row; [] if the picture is not such a drawing."""
    m = pocket_mask(a)
    found = []
    col = m.sum(axis=0)
    for (x0, x1) in runs(col >= 40, 12, 3):
        if not (12 <= x1 - x0 + 1 <= 60): continue
        width = x1 - x0 + 1
        rows = m[:, x0:x1 + 1].sum(axis=1) >= max(5, width * 0.3)   # a row belongs to the pocket when a third of its width is pocket colour
        for (y0, y1) in runs(rows, 40, 16):
            if 40 <= y1 - y0 + 1 <= 170:
                found.append((x0, x1, y0, y1))
    return found


def rows_to_cores(pockets):
    """Group pockets into cores: neighbours of one core stand at a regular pitch; a gap much wider than the pitch starts a new core."""
    pockets = sorted(pockets, key=lambda p: p[0])
    cores, cur = [], []
    for p in pockets:
        if cur:
            gap = p[0] - cur[-1][0]
            pitch = (cur[-1][0] - cur[0][0]) / (len(cur) - 1) if len(cur) > 1 else None
            same = 60 <= gap <= 400 and (pitch is None or abs(gap - pitch) <= 0.22 * pitch)
            if same and abs((p[1] - p[0]) - (cur[-1][1] - cur[-1][0])) <= 0.5 * (cur[-1][1] - cur[-1][0] + 1):
                cur.append(p); continue
            cores.append(cur)
        cur = [p]
    if cur: cores.append(cur)
    return [c for c in cores if len(c) >= 3]


def outline_row(a, xmin, xmax, y_from):
    """The y of the core's bottom edge: the first row under y_from where a long run of grey-blue outline stands across the core."""
    h = a.shape[0]
    seg = a[:, xmin:xmax + 1].astype(int)
    r, g, b = seg[..., 0], seg[..., 1], seg[..., 2]
    line = (r < 178) & (g < 192) & (b < 202) & (r > 120) & (np.abs(b - r) < 40) & (seg[..., 3] > 200)
    need = 0.55 * (xmax - xmin + 1)
    for y in range(y_from, h):
        if line[y].sum() >= need: return y
    return None


def teal_dots(a):
    """Centres (x, y, radius) of the solid teal dots of the leader lines: a 9x9 window nearly full of teal; thin lines never fill it."""
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    t = ((r < 120) & (b - r > 25) & (a[..., 3] > 200)).astype(np.int32)
    c = np.cumsum(np.cumsum(np.pad(t, ((1, 0), (1, 0))), axis=0), axis=1)
    k = 4
    h, w = t.shape
    S = c[2 * k + 1:, 2 * k + 1:] - c[:h - 2 * k, 2 * k + 1:] - c[2 * k + 1:, :w - 2 * k] + c[:h - 2 * k, :w - 2 * k]
    ys, xs = np.nonzero(S >= 55)
    pts, seen = [], np.zeros_like(t, dtype=bool)
    for y, x in zip(ys, xs):
        cy, cx = y + k, x + k
        if seen[cy, cx]: continue
        # grow the blob of teal pixels around this centre
        y0, y1, x0, x1 = max(0, cy - 9), min(h, cy + 10), max(0, cx - 9), min(w, cx + 10)
        sub = t[y0:y1, x0:x1]
        yy, xx = np.nonzero(sub)
        near = (yy + y0 - cy) ** 2 + (xx + x0 - cx) ** 2 <= 8 ** 2
        if near.sum() < 55: continue
        mx, my = (xx[near] + x0).mean(), (yy[near] + y0).mean()
        rad = float(np.sqrt(near.sum() / np.pi))
        seen[int(my) - 9:int(my) + 10, int(mx) - 9:int(mx) + 10] = True
        pts.append((mx, my, rad))
    return pts


def leader_direction(a, cx, cy, rad):
    """Unit vector along the leader line that leaves a dot (the mean direction of the thin teal pixels 1.6..3.2 radii out)."""
    r, g, b = a[..., 0].astype(int), a[..., 1].astype(int), a[..., 2].astype(int)
    t = (r < 150) & (b - r > 20) & (a[..., 3] > 200)
    h, w = t.shape
    vs = []
    for y in range(max(0, int(cy - 4 * rad)), min(h, int(cy + 4 * rad) + 1)):
        for x in range(max(0, int(cx - 4 * rad)), min(w, int(cx + 4 * rad) + 1)):
            d = ((x - cx) ** 2 + (y - cy) ** 2) ** .5
            if t[y, x] and 1.6 * rad <= d <= 3.2 * rad: vs.append(((x - cx) / d, (y - cy) / d))
    if not vs: return None
    v = np.mean(vs, axis=0); n = (v ** 2).sum() ** .5
    return None if n < 0.5 else v / n


def redraw(img):
    a = np.array(img.convert('RGBA'))
    h, w = a.shape[:2]
    cores = rows_to_cores(find_pockets(a))
    if not cores: return None, 0
    out = a.copy()
    n = 0
    moved = 0
    for core in cores:
        xmin, xmax = core[0][0], core[-1][1]
        ye = outline_row(a, xmin, xmax, max(p[3] for p in core) + 6)
        if ye is None: continue
        for (x0, x1, y0, y1) in core:
            if ye - y1 < 60: continue
            pc = np.median(a[y0 + 6:y1 - 10, x0 + 4:x1 - 3, :3].reshape(-1, 3), axis=0).astype(int)
            panel = a[min(h - 1, ye + 16), max(0, x0 - 24), :3].astype(int)
            above = a[max(0, y0 - 14), max(0, x0 - 24), :3].astype(int)
            xs = slice(x0, x1 + 1)
            body = a[..., :3].astype(int)

            def put(y, x, colour):
                px = a[y, x, :3].astype(int)
                if px[0] < 135 and px[2] - px[0] > 25: return   # leave teal dots and leader lines as drawn
                out[y, x, :3] = colour; out[y, x, 3] = 255

            # 1. the channel opens at the top: the head's outline across it goes, the channel colour reaches the edge
            for y in range(max(0, y0 - 4), y0 + 3):
                for x in range(x0, x1 + 1):
                    put(y, x, pc if y >= y0 - 2 else above)
            # 2. the channel runs on, the full depth, down to the core's bottom edge
            for y in range(y1 - 10, ye + 1):
                for x in range(x0, x1 + 1): put(y, x, pc)
            # 3. it opens at the underside: no outline across it, a short stub that fades into the panel
            for k, y in enumerate(range(ye + 1, min(h, ye + 15))):
                t = min(1.0, k / 12.0)
                colour = (pc * (1 - t) + panel * t).astype(int)
                for x in range(x0, x1 + 1): put(y, x, colour)
            # 4. thin walls along the whole channel so it reads against the grey of the lower core
            wall = np.array([168, 196, 208])
            for y in range(y0 - 2, min(h, ye + 7)):
                for x in (x0 - 1, x0, x1, x1 + 1):
                    if 0 <= x < w:
                        edge = y > ye
                        fade = 1.0 if y <= ye else max(0.0, 1 - (y - ye) / 7.0)
                        base = out[y, x, :3].astype(int)
                        put(y, x, (base * (1 - 0.85 * fade) + wall * 0.85 * fade).astype(int))
            n += 1
        moved += move_dots(a, out, core, ye)
    return Image.fromarray(out), n


def move_dots(a, out, core, ye):
    """A leader dot that points at the latex of the base or body must not sit in a channel: slide it along its own leader line
    to just outside the channel (the stretch of line inside the channel goes with it)."""
    moved = 0
    for (cx, cy, rad) in teal_dots(a):
        for (x0, x1, y0, y1) in core:
            if x0 - 4 <= cx <= x1 + 4 and y1 + 3 < cy < ye:
                u = leader_direction(a, cx, cy, rad)
                if u is None or abs(u[0]) < 0.25: continue
                edge = (x1 + 4 + rad + 6) if u[0] > 0 else (x0 - 4 - rad - 6)
                d = (edge - cx) / u[0]
                nx, ny = cx + u[0] * d, cy + u[1] * d
                pc = np.median(out[y0 + 6:y1 - 10, x0 + 4:x1 - 3, :3].reshape(-1, 3), axis=0).astype(int)
                # erase the old dot, and the stretch of line that lies inside the channel, by filling each teal pixel with the median of
                # the not-teal pixels around it (channel colour inside the channel, the core's own tone outside)
                def teal(px_): return px_[0] < 150 and px_[2] - px_[0] > 25
                todo = []
                for yy in range(int(cy - rad - 3), int(cy + rad + 4)):
                    for xx in range(int(cx - rad - 3), int(cx + rad + 4)):
                        if 0 <= yy < out.shape[0] and 0 <= xx < out.shape[1] and ((xx - cx) ** 2 + (yy - cy) ** 2) ** .5 <= rad + 3: todo.append((yy, xx))
                steps = int(d) + 1
                for i in range(steps + 1):
                    px, py = cx + u[0] * (d * i / steps), cy + u[1] * (d * i / steps)
                    for yy in range(int(py) - 2, int(py) + 3):
                        for xx in range(int(px) - 2, int(px) + 3):
                            if 0 <= yy < out.shape[0] and x0 - 2 <= xx <= x1 + 2: todo.append((yy, xx))
                tset = set((xx, yy) for (yy, xx) in todo)
                for (yy, xx) in set(todo):
                    if not teal(out[yy, xx]) and ((xx - cx) ** 2 + (yy - cy) ** 2) ** .5 > rad + 3: continue
                    best = None
                    for k in range(1, 14):   # the nearest clean pixel on the same row, left or right: keeps the vertical shading
                        for xs in (xx - k, xx + k):
                            if 0 <= xs < out.shape[1] and not (out[yy, xs, 0] < 190 and out[yy, xs, 2] - out[yy, xs, 0] > 25 and (xs, yy) in tset):
                                if not (out[yy, xs, 0] < 150 and out[yy, xs, 2] - out[yy, xs, 0] > 25):
                                    best = out[yy, xs, :3].copy(); break
                        if best is not None: break
                    if best is not None: out[yy, xx, :3] = best
                # stamp the dot at its new place (supersampled disc, the dot's own colour)
                col = np.array([a[int(cy), int(cx), 0], a[int(cy), int(cx), 1], a[int(cy), int(cx), 2]])
                for yy in range(int(ny - rad - 2), int(ny + rad + 3)):
                    for xx in range(int(nx - rad - 2), int(nx + rad + 3)):
                        dd = ((xx + .5 - nx) ** 2 + (yy + .5 - ny) ** 2) ** .5
                        cov = min(1.0, max(0.0, rad + .5 - dd))
                        if cov > 0:
                            out[yy, xx, :3] = (out[yy, xx, :3] * (1 - cov) + col * cov).astype(int)
                moved += 1
                break
    return moved


def main():
    os.makedirs(OUT, exist_ok=True)
    report, sheet = {}, []
    for m in MODELS:
        d = os.path.join(ROOT, 'source', m, 'media')
        for f in sorted(os.listdir(d)):
            img = Image.open(os.path.join(d, f))
            if img.size[0] < 1200 or img.size[1] > 700: continue   # the drawings are 2x wide, short; photographs and the rest are left alone
            res, n = redraw(img)
            if not res: continue
            name = os.path.splitext(f)[0] + '.png'
            res.save(os.path.join(OUT, name), optimize=True)
            report[f] = n
            sheet.append((f, img, res))
    json.dump(report, open(os.path.join(OUT, 'report.json'), 'w'), indent=1)
    print(len(report), 'drawings redrawn;', sum(report.values()), 'channels opened')
    for k, v in report.items(): print(' ', k, v)
    if '--sheet' in sys.argv:
        p = sys.argv[sys.argv.index('--sheet') + 1]
        cw, ch = 700, 300
        S = Image.new('RGB', (cw * 2, ch * len(sheet)), 'white')
        for i, (f, a, b) in enumerate(sheet):
            for j, im in enumerate((a, b)):
                t = Image.new('RGBA', im.size, (255, 255, 255, 255)); t.alpha_composite(im.convert('RGBA'))
                t = t.convert('RGB'); t.thumbnail((cw - 10, ch - 10)); S.paste(t, (j * cw + 5, i * ch + 5))
        S.save(p)


if __name__ == '__main__':
    main()
