"""Draws the map pictures of the mockups from the real geometry of the live site."""
import paths
import json, math, pickle, random, os
from shapely.geometry import Polygon, Point, box
from shapely.ops import unary_union

B = __import__('buildings').load()
ROT = '780a1755-5abc-4d99-b99c-c51523ee74fc'
CX, CY = 637390.68, 486841.79


def polys(g):
    return [p for p in getattr(g, 'geoms', [g]) if p.geom_type == 'Polygon' and p.area > 4]


def f(v):
    return ('%.1f' % v).rstrip('0').rstrip('.')


def ring(pts):
    return 'M' + 'L'.join(f(x) + ' ' + f(y) for x, y in pts) + 'Z'


def mix(a, b, t):
    a = [int(a[i:i + 2], 16) for i in (1, 3, 5)]
    b = [int(b[i:i + 2], 16) for i in (1, 3, 5)]
    return '#' + ''.join('%02x' % round(p + (q - p) * t) for p, q in zip(a, b))


def save(name, w, h, body, bg=None):
    r = f'<rect width="{w}" height="{h}" fill="{bg}"/>' if bg else ''
    s = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" preserveAspectRatio="xMidYMid slice">{r}{body}</svg>'
    os.makedirs(paths.folder(name) + '/img', exist_ok=True)
    open(f'{paths.folder(name)}/img/{name}.svg', 'w', encoding='utf8').write(s)
    print(name, len(s) // 1024, 'KB')


# --- axonometric city -------------------------------------------------------------------------------------------------
def axon(name, w, h, scale, cx, cy, roof, wall_l, wall_d, line, sel_roof, sel_l, sel_d, ground, theta=28, tilt=.56, zk=.83, off=(0, 0), lw=.6, tall=None):
    t = math.radians(theta)
    c, s = math.cos(t), math.sin(t)

    def pr(x, y, z):
        dx, dy = x - cx, y - cy
        u, v = dx * c - dy * s, dx * s + dy * c
        return w / 2 + off[0] + u * scale, h / 2 + off[1] - v * scale * tilt - z * scale * zk

    items = []
    for k, (g, a, b) in B.items():
        for p in polys(g):
            p = p.simplify(.35)
            if p.geom_type != 'Polygon':
                continue
            q = p.centroid
            depth = min((x - cx) * s + (y - cy) * c for x, y in p.exterior.coords) * .5 + .5 * ((q.x - cx) * s + (q.y - cy) * c)
            items.append((depth, k, p, b - a))
    items.sort(key=lambda i: -i[0])
    out = []
    shadow = []
    for _, k, p, hh in items:
        sh = unary_union([p, Polygon([(x + hh * .35, y - hh * .22) for x, y in p.exterior.coords]).buffer(0)]).convex_hull if hh < 90 else p
        for q in polys(sh):
            shadow.append(ring([pr(x, y, 0) for x, y in q.exterior.coords[:-1]]))
    out.append(f'<path d="{"".join(shadow)}" fill="{ground}"/>')
    for _, k, p, hh in items:
        sel = k == ROT
        R, L, D = (sel_roof, sel_l, sel_d) if sel else (roof, wall_l, wall_d)
        if tall and not sel:
            R = mix(roof, tall, min(1, hh / 60))
        ps = [pr(x, y, 0) for x, y in p.exterior.coords]
        if max(q[0] for q in ps) < -60 or min(q[0] for q in ps) > w + 60 or min(q[1] for q in ps) - hh * scale > h + 80 or max(q[1] for q in ps) < -10:
            continue
        rings = [(list(p.exterior.coords), p.exterior.is_ccw)] + [(list(i.coords), not i.is_ccw) for i in p.interiors]
        walls = []
        for pts, ccw in rings:
            for (x1, y1), (x2, y2) in zip(pts, pts[1:]):
                nx, ny = (y2 - y1, x1 - x2) if ccw else (y1 - y2, x2 - x1)
                n = math.hypot(nx, ny)
                if n < .05:
                    continue
                nx, ny = nx / n, ny / n
                if nx * s + ny * c >= 0:
                    continue
                lit = max(0, min(1, .5 + .5 * (nx * c - ny * s)))
                walls.append(((x1 + x2) * s + (y1 + y2) * c, f'<path d="{ring([pr(x1, y1, 0), pr(x2, y2, 0), pr(x2, y2, hh), pr(x1, y1, hh)])}" fill="{mix(L, D, round(lit, 1))}"/>'))
        walls.sort(key=lambda i: -i[0])
        out += [i[1] for i in walls]
        d = ring([pr(x, y, hh) for x, y in p.exterior.coords[:-1]]) + ''.join(ring([pr(x, y, hh) for x, y in i.coords[:-1]]) for i in p.interiors)
        out.append(f'<path d="{d}" fill="{R}" fill-rule="evenodd" stroke="{line}" stroke-width="{lw}" stroke-linejoin="round"/>')
    save(name, w, h, ''.join(out))
    return pr(CX, CY, 11.83)


# --- footprint plan ---------------------------------------------------------------------------------------------------
def plan(name, w, h, scale, cx, cy, fill, line, sel, sel_line, lw=.8, shade=None, hatch=None, extra=None):
    out = []
    if hatch:
        out.append(f'<defs><pattern id="h" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V5" stroke="{hatch}" stroke-width="1"/></pattern></defs>')
    for k, (g, a, b) in B.items():
        for p in polys(g):
            P = lambda c: ring([(w / 2 + (x - cx) * scale, h / 2 - (y - cy) * scale) for x, y in list(c)[:-1]])
            d = P(p.exterior.coords) + ''.join(P(i.coords) for i in p.interiors)
            s = k == ROT
            fl = sel if s else ('url(#h)' if hatch else (mix(fill, shade, min(1, (b - a) / 60)) if shade else fill))
            out.append(f'<path d="{d}" fill="{fl}" fill-rule="evenodd" stroke="{sel_line if s else line}" stroke-width="{lw * 2 if s else lw}"/>')
    if extra:
        out.append(extra(w, h, scale, cx - w / 2 / scale, cy + h / 2 / scale))
    save(name, w, h, ''.join(out))


def frame(w, h, s, x_at0, y_at0, step, bar, m=34, bar_at=None):
    F = 'font-family="Archivo,Arial,sans-serif" font-size="11" fill="#1a1a1a"'
    o = [f'<path d="M0 0H{w}V{h}H0ZM{m} {m}V{h - m}H{w - m}V{m}Z" fill="#fff" fill-rule="evenodd"/>', f'<rect x="1" y="1" width="{w - 2}" height="{h - 2}" fill="none" stroke="#1a1a1a" stroke-width="2"/><rect x="{m}" y="{m}" width="{w - 2 * m}" height="{h - 2 * m}" fill="none" stroke="#1a1a1a"/>']
    e = math.ceil((x_at0 + m / s) / step) * step
    while (e - x_at0) * s < w - m:
        x = (e - x_at0) * s
        o.append(f'<path d="M{f(x)} {m - 7}V{m}M{f(x)} {h - m}v7" stroke="#1a1a1a"/>')
        if m + 34 < x < w - m - 34:
            o.append(f'<text x="{f(x)}" y="{m - 12}" text-anchor="middle" {F}>{e}</text><text x="{f(x)}" y="{h - m + 20}" text-anchor="middle" {F}>{e}</text>')
        e += step
    n = math.floor((y_at0 - m / s) / step) * step
    while (y_at0 - n) * s < h - m:
        y = (y_at0 - n) * s
        o.append(f'<path d="M{m - 7} {f(y)}H{m}M{w - m} {f(y)}h7" stroke="#1a1a1a"/>')
        if m + 34 < y < h - m - 34:
            o.append(f'<text transform="translate({m - 12} {f(y)}) rotate(-90)" text-anchor="middle" {F}>{n}</text><text transform="translate({w - m + 20} {f(y)}) rotate(-90)" text-anchor="middle" {F}>{n}</text>')
        n -= step
    bx, by = bar_at or (m + 24, h - m - 30)
    q = bar * s / 4
    o.append(f'<g transform="translate({bx} {by})"><rect x="-10" y="-22" width="{f(q * 4 + 70)}" height="38" fill="#fff"/>' + ''.join(f'<rect x="{f(q * i)}" width="{f(q)}" height="6" fill="{"#1a1a1a" if i % 2 == 0 else "#fff"}" stroke="#1a1a1a"/>' for i in range(4)) + f'<text y="-6" {F}>0</text><text x="{f(q * 4)}" y="-6" text-anchor="middle" {F}>{bar} m</text></g>')
    o.append(f'<g transform="translate({w - m - 40} {m + 26})"><path d="M0 0L9 34L0 27L-9 34Z" fill="#1a1a1a"/><text y="50" text-anchor="middle" font-family="Archivo,Arial,sans-serif" font-size="14" font-weight="700">N</text></g>')
    return ''.join(o)


# --- Poland -----------------------------------------------------------------------------------------------------------
V = {6: 'dolnośląskie', 3854: 'kujawsko-pomorskie', 19719: 'łódzkie', 10363: 'lubelskie', 17509: 'lubuskie', 28262: 'małopolskie', 42707: 'mazowieckie', 55639: 'opolskie', 57694: 'podkarpackie', 65613: 'podlaskie', 70825: 'pomorskie', 75132: 'śląskie', 80410: 'świętokrzyskie', 87574: 'warmińsko-mazurskie', 92383: 'wielkopolskie', 100521: 'zachodniopomorskie'}


def load(path):
    ps = []
    for r in json.load(open(path)):
        c = list(zip(r[::2], r[1::2]))
        if len(c) > 3:
            ps.append(Polygon(c).buffer(0))
    return unary_union(ps)


POL = {k: load(f'../data/v{k}.json') for k in V}
import shapely
_done = None
for _k in list(POL):
    _g = shapely.set_precision(POL[_k], 25)
    POL[_k] = _g if _done is None else _g.difference(_done)
    _done = POL[_k] if _done is None else _done.union(POL[_k])
# close the slivers between neighbours, each going to the province it touches most
for _p in polys(_done.buffer(900, join_style=2).buffer(-900, join_style=2).difference(_done)):
    _b = _p.buffer(30)
    _k = max(POL, key=lambda k: POL[k].intersection(_b).area if POL[k].distance(_p) < 1 else -1)
    POL[_k] = POL[_k].union(_p)
POL = {k: unary_union([p for p in polys(shapely.set_precision(g, 25)) if p.area > 2e7]) for k, g in POL.items()}
POL = dict(zip(POL, shapely.coverage_simplify(list(POL.values()), 1500)))
POL = {k: unary_union([Polygon(p.exterior, [r for r in p.interiors if Polygon(r).area > 1e8]) for p in polys(g)]) for k, g in POL.items()}


def poland(name, w, h, fill, line, sel, label, lw=1, font='sans-serif', size=12, sel_label='#fff', fills=None, upper=False):
    x0, y0, x1, y1 = unary_union(list(POL.values())).bounds
    s = min(w / (x1 - x0), h / (y1 - y0)) * .98
    ox, oy = (w - (x1 - x0) * s) / 2, (h - (y1 - y0) * s) / 2
    P = lambda x, y: (ox + (x - x0) * s, h - oy - (y - y0) * s)
    out, txt = [], []
    for n, (k, g) in enumerate(POL.items()):
        d = ''.join(ring([P(*q) for q in p.exterior.coords[:-1]]) for p in polys(g))
        is_sel = k == 42707
        out.append(f'<path d="{d}" fill="{sel if is_sel else (fills[n % len(fills)] if fills else fill)}" stroke="{line}" stroke-width="{lw}" stroke-linejoin="round"/>')
        r = g.representative_point() if k in (17509, 80410, 55639) else g.centroid
        x, y = P(r.x, r.y)
        if label:
            txt.append(f'<text x="{f(x)}" y="{f(y + 4)}" text-anchor="middle" font-family="{font}" font-size="{size}" font-weight="{600 if is_sel else 500}" fill="{sel_label if is_sel else label}">{V[k]}</text>')
    save(name, w, h, ''.join(out + txt))


# --- typology dots ----------------------------------------------------------------------------------------------------
random.seed(4)
PTS = [(p['x'], p['y']) for p in json.load(open('../data/pts.json'))]
AREA = load('../data/out.json')
SEED = [(random.uniform(*AREA.bounds[::2]), random.uniform(*AREA.bounds[1::2]), random.choices(range(5), [16, 24, 34, 18, 8])[0]) for _ in range(150)]


def cls(x, y):
    if random.random() < .22:
        return random.choices(range(5), [16, 24, 34, 18, 8])[0]
    return min(SEED, key=lambda q: (q[0] - x) ** 2 + (q[1] - y) ** 2)[2]


CLS = [cls(x, y) for x, y in PTS]
_i = min(range(len(PTS)), key=lambda i: (PTS[i][0] - CX) ** 2 + (PTS[i][1] - CY) ** 2)
CLS[_i] = 0


def dots(name, w, h, colors, area_fill, area_line, r=3.4, pad=.94, off=(0, 0), ring_c='#fff', lw=1.5, dash='', extra=None):
    x0, y0, x1, y1 = AREA.bounds
    s = min(w / (x1 - x0), h / (y1 - y0)) * pad
    ox, oy = (w - (x1 - x0) * s) / 2 + off[0], (h - (y1 - y0) * s) / 2 - off[1]
    P = lambda x, y: (ox + (x - x0) * s, h - oy - (y - y0) * s)
    d = ''.join(ring([P(*q) for q in p.exterior.coords[:-1]]) for p in polys(AREA))
    out = [f'<path d="{d}" fill="{area_fill}" stroke="{area_line}" stroke-width="{lw}" {dash}/>']
    for i, c in enumerate(colors):
        path = ''.join('M%s %sh0' % (f(P(x, y)[0]), f(P(x, y)[1])) for (x, y), k in zip(PTS, CLS) if k == i)
        out.append(f'<path d="{path}" stroke="{c}" stroke-width="{r}" stroke-linecap="round" fill="none"/>')
    x, y = P(CX, CY)
    out.append(f'<circle cx="{f(x)}" cy="{f(y)}" r="{r * 1.7:.1f}" fill="none" stroke="{ring_c}" stroke-width="2.4"/>')
    if extra:
        out.append(extra(w, h, s, x0 - ox / s, y0 + (h - oy) / s))
    save(name, w, h, ''.join(out))
    return x, y, s


def dims(w, h, s, x, y):
    F = 'font-family="Archivo,Arial,sans-serif" font-size="14" font-weight="600" fill="#cc0000"'
    r, a, b = 17.18 * s, w / 2, h / 2
    az = math.radians(222)
    k = f'<g stroke="#cc0000" fill="none" stroke-width="1.2"><path d="M{f(a - r)} {f(b + 8)}v{f(r + 34)}M{f(a + r)} {f(b + 8)}v{f(r + 34)}M{f(a - r)} {f(b + r + 34)}H{f(a + r)}M{f(a - r - 4)} {f(b + r + 38)}l8 -8M{f(a + r - 4)} {f(b + r + 38)}l8 -8"/><path d="M{f(a - 8)} {f(b - r)}h{f(-r - 34)}M{f(a - 8)} {f(b + r)}h{f(-r - 34)}M{f(a - r - 34)} {f(b - r)}V{f(b + r)}M{f(a - r - 38)} {f(b - r + 4)}l8 -8M{f(a - r - 38)} {f(b + r + 4)}l8 -8"/></g>'
    k += f'<text x="{f(a)}" y="{f(b + r + 54)}" text-anchor="middle" {F}>34.35 m</text><text transform="translate({f(a - r - 44)} {f(b)}) rotate(-90)" text-anchor="middle" {F}>34.37 m</text>'
    return k + frame(w, h, s, x, y, 50, 50)


if __name__ == '__main__':
    import collections
    print(len(PTS), sorted(collections.Counter(CLS).items()))
    # A - institutional light
    poland('a-poland', 640, 600, '#dfe8ef', '#ffffff', '#20466b', '#3d5368', 1.6, "'Source Sans 3',Arial,sans-serif", 13)
    print('a-axon', axon('a-axon', 760, 520, 2.5, CX, CY + 6, '#f7f9fb', '#d9e2ea', '#b9c7d3', '#8fa3b5', '#5fb3ad', '#3f938d', '#2f746f', '#d3dde6'))
    plan('a-plan', 480, 360, 1.7, CX, CY, '#cfdae4', '#ffffff', '#3f938d', '#1d5e59')
    print('a-dots', dots('a-dots', 700, 800, ['#9cc9e3', '#4a9e99', '#20466b', '#e0a13c', '#b4472e'], '#eef3f7', '#7f96ab', r=3.8, pad=.92, ring_c='#14263a'))
    # B - dark workspace
    print('b-axon', axon('b-axon', 1440, 900, 3.0, CX + 20, CY + 30, '#33424f', '#25323d', '#1b252e', '#4d6172', '#f0b354', '#c98a2e', '#8f5f1b', '#0f161c', tall='#5a7083'))
    print('b-axon2', axon('b-axon2', 1080, 900, 4.6, CX + 4, CY + 6, '#33424f', '#25323d', '#1b252e', '#4d6172', '#f0b354', '#c98a2e', '#8f5f1b', '#0f161c', tall='#5a7083'))
    print('b-dots', dots('b-dots', 900, 860, ['#5b8fc7', '#5fc2b8', '#e9e3c9', '#f0b354', '#e4683f'], '#19232c', '#4d6172', r=3.8, pad=.94))
    # C - survey sheet
    poland('c-poland', 860, 800, '#ffffff', '#1a1a1a', '#cc0000', '#1a1a1a', 1.1, "'Archivo',Arial,sans-serif", 14)
    plan('c-plan', 760, 600, 3.1, CX, CY, '#ffffff', '#1a1a1a', '#cc0000', '#1a1a1a', lw=1, hatch='#9a9a9a', extra=dims)
    print('c-dots', dots('c-dots', 1000, 860, ['#b9b9b9', '#7fa3c4', '#1f4e79', '#e58a7a', '#cc0000'], '#ffffff', '#1a1a1a', r=3.6, ring_c='#1a1a1a', dash='stroke-dasharray="12 4 2 4"', pad=.88, extra=lambda w, h, s, x, y: frame(w, h, s, x, y, 1000, 1000)))
