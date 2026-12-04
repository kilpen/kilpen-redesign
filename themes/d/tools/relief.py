#!/usr/bin/env python3
"""Draws the relief used across direction D ("Survey").

The sheet is an illustrative relief modelled on the leeward side of the Ko'olau above Honolulu: a
fluted windward pali along the top, a sinuous crest, knife ridges and amphitheatre valleys running
down to a coastal plain with two tuff cones, then a reef shelf and open water. It is drawn, not
surveyed: a height field is built from those landforms and contoured with marching squares.

Usage:  python3 themes/d/tools/relief.py            (writes themes/d/static/relief/*.svg)
        python3 themes/d/tools/relief.py --preview out.png
Needs numpy and scipy only. Deterministic (fixed seed).
"""
import math, os, sys
import numpy as np
from scipy import ndimage

W, H, STEP = 1800, 2460, 3          # sheet size in CSS px, grid step
SEED = 20261203
rng = np.random.default_rng(SEED)
nx, ny = W // STEP + 1, H // STEP + 1
X, Y = np.meshgrid(np.arange(nx) * STEP, np.arange(ny) * STEP)


def noise(scale, octaves=3, gain=0.5):
    """Smooth value noise in [-1, 1], feature size about `scale` px."""
    out = np.zeros((ny, nx)); amp = 1.0; tot = 0.0
    for o in range(octaves):
        s = scale / (2 ** o)
        gy, gx = int(H / s) + 3, int(W / s) + 3
        g = rng.random((gy, gx)) * 2 - 1
        z = ndimage.zoom(g, (ny / (gy - 2), nx / (gx - 2)), order=3)[:ny, :nx]
        out += amp * z; tot += amp; amp *= gain
    return out / tot


def build():
    n1, n2, n3, n4 = noise(520, 3), noise(260, 3), noise(90, 2), noise(34, 2)
    # crest: runs WNW to ESE across the top of the sheet, sinuous
    yc = 262 + 0.03 * X + 40 * np.sin(X / 230 + 0.6) + 22 * np.sin(X / 83 + 2.0)
    s = (Y - yc) + 38 * n2                       # distance leeward of the crest (px), warped
    u = X + 0.42 * s + 120 * n1 + 26 * n3         # along-crest coordinate; valleys trend to the SW
    hc = 800 + 150 * np.sin(u / 265 + 1.1) + 70 * np.sin(u / 97 + 2.6) + 40 * n2   # crest height

    sl = np.clip(s, 0, None)
    # leeward: narrow ridges that hold their height, valleys that drop off an amphitheatre headwall
    ridge = np.exp(-sl / 560.0) * (1 - 0.10 * np.sin(sl / 70 + 5 * n1))
    valley = 0.16 * np.exp(-sl / 420.0) + 0.84 * np.exp(-sl / 95.0)
    lam = 250.0
    wv = 0.5 + 0.5 * np.cos(2 * math.pi * u / lam)
    wv = wv ** 2.2                                # sharp ridges, broad valley floors
    spur = 0.5 + 0.5 * np.cos(2 * math.pi * (u + 0.9 * s) / 61.0)   # side spurs on the ridge flanks
    lee = valley + (ridge - valley) * (wv * (0.86 + 0.14 * spur))
    lee = lee * (1 + 0.10 * n3 + 0.04 * n4)

    # windward: the pali, a short fluted wall
    sw = np.clip(-s, 0, None)
    flute = 1 + 0.30 * np.cos(2 * math.pi * (u + 18 * n3) / 44.0) * np.clip(sw / 40, 0, 1)
    wind = np.exp(-sw / (58.0 * flute)) * 0.94 + 0.06 * np.exp(-sw / 500.0)
    rel = np.where(s >= 0, lee, wind)
    h = hc * rel

    # coastal plain and shore: the land runs out along a gently scalloped coast with one small bay
    ys = 1600 + 26 * np.sin(X / 330 + 1.0) + 14 * np.sin(X / 121 + 0.3) + 34 * n1
    ys -= 62 * np.exp(-((X - 560) / 95.0) ** 2)                      # bay
    t = (Y - ys) + 10 * n3                                           # >0 = seaward
    fade = 1 / (1 + np.exp((t + 330) / 95.0))                        # hills die out before the plain
    plain = np.where(t < 0, 26 * (1 - np.exp(t / 260.0)), 0)
    tt = np.clip(t, 0, None)
    reef = -9 * (1 - np.exp(-tt / 30.0)) - 0.02 * tt
    drop = -380 / (1 + np.exp(-(t - 230 - 70 * n1 - 30 * n2) / 60.0))
    sea = reef + drop - (0.42 + 0.12 * n1) * np.clip(t - 260, 0, None)
    h = h * fade + np.where(t < 0, plain, sea) + 6 * n3 * (t < 0)

    # two tuff cones on the plain (ring-shaped: a rim with a crater inside)
    for cx, off, R, wd, top in ((1290, 150, 58, 26, 205), (800, 330, 34, 17, 130)):
        cyy = ys[0, min(nx - 1, int(cx / STEP))] - off
        rr = np.hypot((X - cx) * 0.92, (Y - cyy) * 1.08)
        rim = top * np.exp(-((rr - R) / wd) ** 2) * (1 + 0.18 * np.cos(np.arctan2(Y - cyy, X - cx) + 0.8))
        h = np.maximum(h, 0) * (t < 60) + rim * (rr < R * 3) + np.where(t >= 60, h, np.minimum(h, 0) * (t < 60))
    h = ndimage.gaussian_filter(h, 1.1)
    return h


def contour(h, level):
    """Marching squares. Returns a list of polylines [(x, y), ...] in px; closed lines repeat the first point."""
    a = h[:-1, :-1] > level; b = h[:-1, 1:] > level; c = h[1:, 1:] > level; d = h[1:, :-1] > level
    idx = a * 1 + b * 2 + c * 4 + d * 8
    cells = np.argwhere((idx > 0) & (idx < 15))
    # edges of a cell: 0 top (a-b), 1 right (b-c), 2 bottom (d-c), 3 left (a-d)
    table = {1: [(3, 0)], 2: [(0, 1)], 3: [(3, 1)], 4: [(1, 2)], 6: [(0, 2)], 7: [(3, 2)], 8: [(2, 3)],
             9: [(0, 2)], 11: [(1, 2)], 12: [(1, 3)], 13: [(0, 1)], 14: [(3, 0)]}
    links = {}

    def key(i, j, e):
        if e == 0: return (i, j, 0)
        if e == 2: return (i + 1, j, 0)
        if e == 3: return (i, j, 1)
        return (i, j + 1, 1)

    def add(k1, k2):
        links.setdefault(k1, []).append(k2); links.setdefault(k2, []).append(k1)

    for i, j in cells:
        v = idx[i, j]
        if v in (5, 10):
            mid = (h[i, j] + h[i, j + 1] + h[i + 1, j] + h[i + 1, j + 1]) / 4 > level
            if v == 5: pairs = [(3, 0), (1, 2)] if not mid else [(0, 1), (2, 3)]
            else: pairs = [(0, 1), (2, 3)] if not mid else [(3, 0), (1, 2)]
        else:
            pairs = table[v]
        for e1, e2 in pairs:
            add(key(i, j, e1), key(i, j, e2))

    def pos(k):
        i, j, o = k
        if o == 0:
            v1, v2 = h[i, j], h[i, j + 1]; f = (level - v1) / (v2 - v1)
            return ((j + f) * STEP, i * STEP)
        v1, v2 = h[i, j], h[i + 1, j]; f = (level - v1) / (v2 - v1)
        return (j * STEP, (i + f) * STEP)

    seen = set(); lines = []
    starts = [k for k, v in links.items() if len(v) == 1] + list(links.keys())
    for k0 in starts:
        if k0 in seen: continue
        line = [k0]; seen.add(k0); cur = k0
        while True:
            nxt = [n for n in links[cur] if n not in seen]
            if not nxt:
                if len(links[cur]) == 2 and k0 in links[cur] and len(line) > 2: line.append(k0)
                break
            cur = nxt[0]; seen.add(cur); line.append(cur)
        lines.append([pos(k) for k in line])
    return lines


def simplify(pts, tol):
    """Douglas-Peucker."""
    if len(pts) < 3: return pts
    keep = [False] * len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = pts[a]; bx, by = pts[b]; dx, dy = bx - ax, by - ay; L = math.hypot(dx, dy) or 1e-9
        best, bi = 0, -1
        for i in range(a + 1, b):
            d = abs((pts[i][0] - ax) * dy - (pts[i][1] - ay) * dx) / L
            if d > best: best, bi = d, i
        if best > tol:
            keep[bi] = True; stack.append((a, bi)); stack.append((bi, b))
    return [p for p, k in zip(pts, keep) if k]


def clip_lines(lines, box):
    """Cut polylines to a box (x0, y0, x1, y1); returns pieces translated to the box origin."""
    x0, y0, x1, y1 = box; out = []
    for ln in lines:
        cur = []
        for (x, y) in ln:
            if x0 - 2 <= x <= x1 + 2 and y0 - 2 <= y <= y1 + 2: cur.append((x - x0, y - y0))
            else:
                if len(cur) > 1: out.append(cur)
                cur = []
        if len(cur) > 1: out.append(cur)
    return out


def path(lines, tol=0.55, minlen=22):
    """SVG path data at 2x integer precision, relative moves."""
    d = []
    for ln in lines:
        ln = simplify(ln, tol)
        L = sum(math.hypot(ln[i + 1][0] - ln[i][0], ln[i + 1][1] - ln[i][1]) for i in range(len(ln) - 1))
        if L < minlen: continue
        q = [(round(x * 2), round(y * 2)) for x, y in ln]
        seg = ["M%d %d" % q[0]]; px, py = q[0]; rel = []
        for x, y in q[1:]:
            if (x, y) == (px, py): continue
            rel.append("%d%s%d" % (x - px, "" if y - py < 0 else " ", y - py)); px, py = x, y
        if rel: d.append(seg[0] + "l" + " ".join(rel))
    return "".join(d)


def svg(w, h, groups, extra=""):
    body = "".join('<path d="%s" fill="none" stroke="#000" stroke-width="%s" stroke-opacity="%s"%s/>' % (d, sw, op, ex)
                   for d, sw, op, ex in groups if d)
    return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d" '
            'stroke-linejoin="round" stroke-linecap="round">%s%s</svg>' % (w * 2, h * 2, w, h, body, extra))


LAND = list(range(40, 1041, 40))
SEA = [-6, -30, -90, -170, -260, -350, -440, -530, -620, -710, -800]


def main():
    h = build()
    land = {lv: contour(h, lv) for lv in LAND}
    sea = {lv: contour(h, lv) for lv in SEA}
    coast = contour(h, 0.0)
    if "--preview" in sys.argv:
        from PIL import Image, ImageDraw
        im = Image.new("RGB", (W, H), "#fcfcf9"); dr = ImageDraw.Draw(im)
        seamask = Image.fromarray(((h < 0) * 255).astype("uint8")).resize((W, H))
        im.paste(Image.new("RGB", (W, H), "#dcebf0"), (0, 0), seamask)
        for lv, ls in sea.items():
            for ln in ls: dr.line(ln, fill="#7fafc4", width=1)
        for lv, ls in land.items():
            for ln in ls: dr.line(ln, fill="#8e3b33" if lv % 200 == 0 else "#c9a096", width=2 if lv % 200 == 0 else 1)
        for ln in coast: dr.line(ln, fill="#2f6f8f", width=2)
        im.save(sys.argv[sys.argv.index("--preview") + 1]); print("max", h.max(), "min", h.min()); return
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "static", "relief")
    os.makedirs(out, exist_ok=True)

    def write(name, box, with_land=True, with_sea=False, with_coast=False, extra="", tol=0.8, every=1, levels=None, index=200):
        """every=2 keeps alternate intermediate lines (a sparser band). levels/index: a finer interval for flat ground."""
        w, hh = box[2] - box[0], box[3] - box[1]; groups = []
        if with_land:
            if levels:
                lines = {lv: contour(h, lv) for lv in levels}
                idx = [ln for lv in levels if lv % index == 0 for ln in clip_lines(lines[lv], box)]
                mid = [ln for lv in levels if lv % index != 0 for ln in clip_lines(lines[lv], box)]
            else:
                idx = [ln for lv in LAND if lv % 200 == 0 for ln in clip_lines(land[lv], box)]
                mid = [ln for lv in LAND if lv % 200 != 0 and (lv // 40) % every == 0 for ln in clip_lines(land[lv], box)]
            # Index lines carry stencil bridges, the cut of the KilPen wordmark.
            groups += [(path(mid, tol), 1.5, 0.45, ""), (path(idx, tol * 0.8), 2.8, 1, ' stroke-dasharray="230 9" stroke-linecap="butt"')]
        if with_sea:
            groups += [(path([ln for lv in SEA for ln in clip_lines(sea[lv], box)]), 1.6, 0.75, "")]
        if with_coast:
            groups += [(path(clip_lines(coast, box), tol=0.4), 2.6, 1, "")]
        s = svg(w, hh, groups, extra)
        open(os.path.join(out, name), "w").write(s); print(name, len(s))

    # One sheet, five crops: each section of the site opens on a different landform.
    write("crest.svg", (0, 60, 1800, 400), tol=1.0, every=2)          # the pali and the crest: home, people, 404
    write("band-valleys.svg", (0, 430, 1800, 670), tol=1.0)           # knife ridges and valleys: services
    # Lower ground is flatter, so these bands are drawn at a closer interval: every fifth line is an index line.
    write("band-mouths.svg", (0, 900, 1800, 1140), tol=1.0, levels=list(range(20, 520, 20)), index=100)   # valley mouths: guides
    write("band-plain.svg", (0, 1200, 1800, 1470), tol=0.9, levels=list(range(4, 220, 4)), index=20)      # coastal plain and tuff cones: blog
    write("band-coast.svg", (0, 1500, 1800, 1740), with_coast=True, levels=list(range(4, 220, 4)), index=20)  # the shore: contact
    for old in ("ridge.svg", "slope.svg"):
        if os.path.exists(os.path.join(out, old)): os.remove(os.path.join(out, old))
    # footer: the shore. Three masks that register with each other: land lines, the sea as a filled area, sea lines.
    box = (0, 1500, 1800, 2460); bw, bh = 1800, 960
    write("shore-lines.svg", box, with_land=False, with_sea=True, with_coast=True)
    main_coast = max(clip_lines(coast, box), key=len)
    if main_coast[0][0] > main_coast[-1][0]: main_coast = main_coast[::-1]
    pts = simplify(main_coast, 0.4)
    d = "M-4 %d" % round(pts[0][1] * 2) + "".join("L%d %d" % (round(x * 2), round(y * 2)) for x, y in pts)
    d += "L%d %dL%d %dL-4 %dZ" % (bw * 2 + 4, round(pts[-1][1] * 2), bw * 2 + 4, bh * 2, bh * 2)
    s = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 %d %d" width="%d" height="%d"><path d="%s"/></svg>'
         % (bw * 2, bh * 2, bw, bh, d))
    open(os.path.join(out, "shore-sea.svg"), "w").write(s); print("shore-sea.svg", len(s))
    ys_ = [y for _, y in pts]; print("coast y range in footer crop: %.0f to %.0f" % (min(ys_), max(ys_)))
    return h, coast


if __name__ == "__main__":
    main()
