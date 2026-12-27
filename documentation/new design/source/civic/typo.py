"""Typology view: the live page's panels - area, tree, distribution on the left; inspector, representative, list, building on the right."""
from kit import *
import collections, math, sys
import draw as D
import common; common.ICON['right'] = '<path d="m9 6 6 6-6 6"/>'
FN = ['Office buildings', 'Commercial and service buildings', 'Residential buildings', 'Buildings for education, science, culture, and sports', 'Transport and communication buildings', 'Other non-residential buildings']
D.random.seed(11)
W = [16, 15, 47, 7, 6, 9]
S = [(D.random.uniform(*D.AREA.bounds[::2]), D.random.uniform(*D.AREA.bounds[1::2]), D.random.choices(range(6), W)[0]) for _ in range(260)]
F = [D.random.choices(range(6), W)[0] if D.random.random() < .3 else min(S, key=lambda q: (q[0] - x) ** 2 + (q[1] - y) ** 2)[2] for x, y in D.PTS]
F[D._i] = 0
N = collections.Counter(zip(F, D.CLS)); FT = collections.Counter(F); LV = [c[0] for c in CLASSES]

def dots():
    w, h, r = 700, 800, 4.2
    x0, y0, x1, y1 = D.AREA.bounds; s = min(w / (x1 - x0), h / (y1 - y0)) * .94
    ox, oy = (w - (x1 - x0) * s) / 2, (h - (y1 - y0) * s) / 2
    P = lambda x, y: (ox + (x - x0) * s, h - oy - (y - y0) * s)
    o = ['<path d="' + ''.join(D.ring([P(*q) for q in p.exterior.coords[:-1]]) for p in D.polys(D.AREA)) + '" fill="#f8f9fa" stroke="#999999" stroke-width="1.5"/>']
    for on in (0, 1):
        for i, c in enumerate(COL):
            q = ''.join('M%s %sh0' % tuple(map(D.f, P(*p))) for p, k, g in zip(D.PTS, D.CLS, F) if k == i and (g == 0) == bool(on))
            o.append(f'<path d="{q}" stroke="{c}" stroke-width="{r if on else 3.6}" stroke-linecap="round" fill="none"{"" if on else " opacity=" + chr(34) + ".2" + chr(34)}/>')
    x, y = P(D.CX, D.CY); o.append(f'<circle cx="{D.f(x)}" cy="{D.f(y)}" r="8" fill="none" stroke="#333333" stroke-width="2.6"/>')
    D.save('a-dots', w, h, ''.join(o))
if 'draw' in sys.argv: dots()

pct = lambda n, t: f'{n / t * 100:.1f}%'
sw = lambda c: f'<span aria-hidden="true" style="flex: none; width: 14px; height: 14px; border-radius: 3px; background: {c}"></span>'
def line(name, n, c='', sel=False, tog=False, pad=0):
    return f'display: flex; align-items: center; gap: 8px; min-height: 44px; box-sizing: border-box; padding: 4px 10px 4px {pad}px; border: 1px solid {NAVY if sel else "transparent"}; border-radius: 6px; background: {"#e3f0ef" if sel else "none"}; cursor: pointer; list-style: none; font-size: 16px; line-height: 1.3; font-weight: {600 if sel else 500}', f'{icon("down" if tog == 2 else "right", 18, 2) if tog else "<span style=" + chr(34) + "flex: none; width: 18px" + chr(34) + "></span>"}{sw(c) if c else ""}<span style="flex: 1; min-width: 0">{name}</span><span style="font-weight: 400; color: {MUT}; {NUM}">{n:,}</span>'
def leaf(g):
    r = ''
    for i, l in enumerate(LV):
        s, b = line(l, N[g, i], COL[i], pad=6); r += f'<div role="treeitem" aria-level="3" tabindex="0" style="{s}">{b}</div>'
    return f'<div role="group" style="padding-left: 22px">{r}</div>'
FC = ['#1f77b4', '#ff7f0e', '#2ca02c', '#d62728', '#9467bd', '#8c564b']
kids = ''
for g, n in enumerate(FN):
    s, b = line(n, FT[g], FC[g], sel=g == 0, tog=2 if g == 0 else 1, pad=6)
    kids += f'<details {"open" if g == 0 else ""} role="treeitem" aria-level="2" aria-selected="{"true" if g == 0 else "false"}"><summary style="{s}">{b}</summary>{leaf(g)}</details>'
s0, b0 = line('General function', len(F), tog=2)
tree = f'<div role="tree" aria-label="Typology tree" style="margin: 6px -10px 0"><details open role="treeitem" aria-level="1"><summary style="{s0}">{b0}</summary><div role="group" style="padding-left: 16px">{kids}</div></details></div>'

def pie():
    t, a, o = FT[0], 0, ''
    for i in range(5):
        b = a + N[0, i] / t * 2 * math.pi; q = lambda v: f'{70 + 68 * math.sin(v):.1f} {70 - 68 * math.cos(v):.1f}'
        o += f'<path d="M70 70L{q(a)}A68 68 0 {int(b - a > math.pi)} 1 {q(b)}Z" fill="{COL[i]}" stroke="#ffffff" stroke-width="2"/>'; a = b
    return f'<svg viewBox="0 0 140 140" width="150" height="150" role="img" aria-label="Office buildings split by storeys" style="display: block; margin: 4px auto 12px">{o}</svg>'
leg = ''.join(f'<li style="display: flex; align-items: center; gap: 10px; min-height: 30px; font-size: 16px">{sw(COL[i])}<span style="flex: 1">{l}</span><span style="font-weight: 600; {NUM}">{N[0, i]:,}</span><span style="width: 52px; text-align: right; color: {MUT}; {NUM}">{pct(N[0, i], FT[0])}</span></li>' for i, l in enumerate(LV))
cd = lambda t, inner, r='': f'<section style="padding: 20px 24px; border-bottom: 1px solid {LINE}"><div style="display: flex; align-items: center; justify-content: space-between; gap: 12px"><h2 style="margin: 0; font-size: 19px; line-height: 1.3; font-weight: 700; color: {NAVY}">{t}</h2>{r}</div>{inner}</section>'
note = lambda t: f'<span style="font-size: 16px; color: {MUT}; {NUM}">{t}</span>'
DL = lambda i: f'<div style="margin-top: 8px">{dl(i)}</div>'
def dl(i): return f'<dl style="margin: 0; font-size: 16px">{rows(i).replace("padding: 11px 0", "padding: 8px 0")}</dl>'
left = cd('Administrative area', DL([('Name', 'Śródmieście'), ('Type', 'Subdivision'), ('Code', '1465011')]) + f'<div style="margin-top: 10px">{link("Back to the definition", "A-Define", SEC + "; width: 100%")}</div>') \
    + cd('Typology', tree, f'<button type="button" style="min-height: 44px; margin: -8px 0; border: 0; background: none; font: 600 16px {FONT}; color: {NAVY}; text-decoration: underline; cursor: pointer">Clear selection</button>') \
    + cd('Distribution', pie() + f'<ul style="margin: 0; padding: 0; list-style: none">{leg}</ul>', note('Office buildings'))
refs = [REF] + [p['reference'] for p, g in zip(json.load(open('../data/pts.json')), F) if g == 0 and p['reference'] != REF][:30]
lst = ''.join(f'<div role="option" aria-selected="{"true" if i == 0 else "false"}" style="padding: 10px 12px; background: {"#e3f0ef" if i == 0 else "none"}; border-top: {0 if i == 0 else 1}px solid {LINE}; font-size: 15px; font-weight: {600 if i == 0 else 400}; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; {NUM}">{r}</div>' for i, r in enumerate(refs))
right = cd('Typology', f'<div style="display: flex; align-items: center; gap: 10px; margin-top: 10px; font-size: 17px; font-weight: 600">{sw(FC[0])}Office buildings</div><nav aria-label="Typology path" style="margin: 2px 0 8px; font-size: 16px; color: {MUT}">General function › Office buildings</nav>' + dl([('Buildings', f'{FT[0]:,}'), ('Share', pct(FT[0], len(F)))])) \
    + cd('Representative', f'<p style="margin: 6px 0 12px; font-size: 16px; color: {MUT}">The real building most typical of this group.</p>{btn("Find representative", extra="width: 100%")}') \
    + cd('Buildings', f'<input type="search" aria-label="Filter buildings by reference" placeholder="Filter by reference" style="{SM}; margin-top: 10px"><div role="listbox" aria-label="Buildings of the selected typology" tabindex="0" style="height: 220px; overflow: auto; margin-top: 10px; border: 1px solid {LINE}; border-radius: 6px">{lst}</div>', note(f'{FT[0]:,}')) \
    + cd('Building', DL([('Reference', '<span style="overflow-wrap: anywhere">' + REF + '</span>'), ('Id', '11158030'), ('County id', '55417'), ('X', '637,390.68'), ('Y', '486,841.79'), ('General function', 'Office buildings'), ('Storeys', LV[0])]) + f'<div style="display: flex; gap: 10px; margin-top: 12px">{link("Details", "A-Building", PRI + "; flex: 1")}{link("3D Viewer", "A-Scene", SEC + "; flex: 1; padding: 0 12px")}</div>').replace('border-bottom: 1px', 'border-bottom: 0px', 1)
TG = lambda side, l, rot: f'<button type="button" aria-label="{l}" aria-expanded="true" style="{ZB}; position: absolute; {side}: 16px; top: 16px; border: 1px solid {LINE}; border-radius: 6px"><span style="display: grid; transform: rotate({rot}deg)">{icon("right")}</span></button>'
asd = 'min-width: 0; box-sizing: border-box; background: #ffffff'
body = root(header('t') + f'''
<main style="flex: 1; display: flex; flex-wrap: wrap; align-items: stretch">
<h1 style="position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); margin: 0">Typology of Śródmieście</h1>
<aside aria-label="Typology tree" style="flex: 1 1 340px; {asd}; border-right: 1px solid {LINE}">{left}</aside>
<div style="flex: 2.200 1 460px; min-width: 0; position: relative; min-height: 700px; background: #ffffff">
{img("a-dots.svg", "Map of Śródmieście: office buildings as dots coloured by number of storeys, all other buildings faded", "position: absolute; left: 0; top: 0; width: 100%; height: min(100%, 860px); object-fit: contain")}
{TG("left", "Hide tree", 180)}{TG("right", "Hide details", 0)}
<div style="position: absolute; right: 16px; top: 76px; display: flex; flex-direction: column; border: 1px solid {LINE}; border-radius: 6px; overflow: hidden"><button type="button" aria-label="Zoom in" style="{ZB}">{icon("plus")}</button><button type="button" aria-label="Zoom out" style="{ZB}; border-top: 1px solid {LINE}">{icon("minus")}</button><button type="button" aria-label="Fit area" style="{ZB}; border-top: 1px solid {LINE}">{icon("fit")}</button></div>
</div>
<aside aria-label="Details" style="flex: 1 1 340px; {asd}; border-left: 1px solid {LINE}">{right}</aside>
</main>''')
out('A-Typology', 'Typology', body)
print(len(F), FT, [N[0, i] for i in range(5)])
