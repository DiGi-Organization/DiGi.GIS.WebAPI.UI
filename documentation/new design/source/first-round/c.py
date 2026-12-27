"""Direction C - Map sheet: the page is a survey sheet. Black hairlines on white, DigiProject red, a title block."""
from common import *

INK, MUT, RED, HAIR = '#1a1a1a', '#565656', '#cc0000', '#bdbdbd'
FONT = "'Archivo', 'Arial Narrow', sans-serif"
FONTS = 'family=Archivo:wdth,wght@62..125,400..700'
CSS = f'body{{margin:0;background:#ffffff}}\na{{color:{INK}}}a:hover{{color:{RED}}}\na:focus-visible,button:focus-visible,input:focus-visible{{outline:3px solid {RED};outline-offset:2px}}'
NAV = [('Areas', 'C-Home', ''), ('Buildings', 'C-Building', 'b'), ('3D Viewer', 'C-Building', ''), ('Terrain', 'C-Home', ''), ('Typology', 'C-Typology', 't'), ('Communication', 'C-Home', ''), ('About', 'C-Home', '')]
B = f'1px solid {INK}'


def header(active):
    links = ''.join(f'<a href="{h}.dc.html" style="display: flex; align-items: center; min-height: 56px; padding: 0 16px; font-size: 16px; font-weight: {700 if k and k == active else 500}; color: {RED if k and k == active else INK}; text-decoration: none">{n}</a>' for n, h, k in NAV)
    return f'''<header style="display: flex; flex-wrap: wrap; align-items: stretch; border-bottom: 2px solid {INK}">
<a href="C-Home.dc.html" aria-label="DigiProject GIS, home" style="display: flex; align-items: center; gap: 0; background: {RED}; color: #ffffff; font-size: 22px; font-weight: 700; text-decoration: none; padding: 0 22px; min-height: 56px">DigiProject&nbsp;<span style="font-weight: 400">GIS</span></a>
<nav aria-label="Main" style="flex: 1 1 auto; display: flex; flex-wrap: wrap; padding: 0 8px">{links}</nav>
<button type="button" style="min-height: 56px; padding: 0 26px; border: 0; border-left: {B}; background: #ffffff; color: {INK}; font: 600 16px {FONT}; cursor: pointer">Log in</button></header>'''


def block(cells):
    it = ''.join(f'<div style="flex: {g} 1 150px; padding: 10px 18px 12px; border-left: 1px solid {HAIR}; margin-left: -1px"><div style="font-size: 14px; color: {MUT}">{k}</div><div style="font-size: 16px; font-weight: 600">{v}</div></div>' for g, k, v in cells)
    return f'<footer style="display: flex; flex-wrap: wrap; border-top: 2px solid {INK}; overflow: hidden">{it}</footer>'


MAIL = '© 2026 <a href="mailto:digiproject@digiproject.uk">DigiProject team</a>'


def sheet(active, body, foot):
    return f'<div style="min-height: 100vh; box-sizing: border-box; padding: 20px; font-family: {FONT}; font-size: 16px; line-height: 1.45; color: {INK}; background: #ffffff; display: flex; flex-direction: column"><div style="flex: 1; display: flex; flex-direction: column; border: 2px solid {INK}">{header(active)}{body}{foot}</div></div>'


H1 = 'margin: 0; font-stretch: 72%; font-weight: 700; line-height: 1; letter-spacing: -0.005em'
H2 = 'margin: 0; font-stretch: 78%; font-size: 24px; font-weight: 700; line-height: 1.15'
FIELD = f'min-height: 50px; box-sizing: border-box; width: 100%; padding: 0 14px; border: {B}; border-radius: 0; background: #ffffff; color: {INK}; font: 400 17px {FONT}'
BTN = f'display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 50px; box-sizing: border-box; padding: 0 26px; background: {RED}; color: #ffffff; font-size: 17px; font-weight: 600; text-decoration: none'

# --- home -------------------------------------------------------------------------------------------------------------
reg = ''.join(f'<a href="{"C-Typology" if n == "Typology" else "C-Building" if n in ("Buildings", "3D Viewer") else "C-Home"}.dc.html" style="display: flex; flex-wrap: wrap; gap: 0 20px; padding: 13px 28px; border-top: 1px solid {HAIR}; text-decoration: none"><span style="flex: 0 0 168px; font-weight: 700">{n}</span><span style="flex: 1 1 220px; color: {MUT}">{d}</span></a>' for i, n, d in TOOLS)
home = sheet('', f'''
<main style="flex: 1; display: flex; flex-wrap: wrap; align-items: stretch">
<div style="flex: 1.300 1 520px; min-width: 0; display: flex; align-items: center; justify-content: center; box-sizing: border-box; padding: 24px">{img("c-poland.svg", "Outline map of Poland and its 16 voivodeships, mazowieckie selected", "display: block; width: 100%; max-width: 860px; height: auto; aspect-ratio: 860 / 800")}</div>
<div style="flex: 1 1 440px; min-width: 0; border-left: {B}; margin-left: -1px; display: flex; flex-direction: column; justify-content: space-between">
<section style="padding: 32px 28px 30px; display: flex; flex-direction: column; gap: 18px">
<h1 style="{H1}; font-size: clamp(42px, 4.7vw, 68px); text-wrap: balance">The buildings of Poland, on one sheet</h1>
<p style="margin: 0; font-size: 17px; color: {MUT}; max-width: 34em">Search by address, or pick a voivodeship on the map. Misspellings and missing diacritics are tolerated.</p>
<form style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px">
<label style="flex: 1 1 200px; display: flex; flex-direction: column; gap: 5px; font-weight: 600">Address<input type="text" placeholder="e.g. Marszałkowska, Warszawa" style="{FIELD}"></label>
<label style="flex: 0 0 80px; display: flex; flex-direction: column; gap: 5px; font-weight: 600">No.<input type="text" style="{FIELD}"></label>
<a href="C-Building.dc.html" style="{BTN}">Find</a>
</form>
</section>
<section style="border-top: 2px solid {INK}"><h2 style="{H2}; padding: 18px 28px 14px">Tools</h2>{reg}</section>
</div>
</main>''', block([(1, 'Selected', 'mazowieckie, 14'), (1, 'Coordinate system', 'PL-1992 (EPSG:2180)'), (1, 'Source data', 'BDOO, Geoportal'), (1, 'Published by', MAIL)]))
write('C-Home', 'C Map sheet - Home', 1440, 1030, FONTS, CSS, home)


# --- building ---------------------------------------------------------------------------------------------------------
def tab(title, items):
    r = ''.join(f'<tr><th scope="row" style="padding: 8px 16px 8px 0; border-top: 1px solid {HAIR}; font-weight: 400; color: {MUT}; text-align: left; vertical-align: top">{k}</th><td style="padding: 8px 0; border-top: 1px solid {HAIR}; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums">{v}</td></tr>' for k, v in items)
    return f'<section style="padding: 20px 28px 18px"><h2 style="{H2}; margin-bottom: 10px">{title}</h2><table style="width: 100%; border-collapse: collapse">{r}</table></section>'


wh = ''.join(f'<th scope="col" style="padding: 8px 10px; border-left: 1px solid {HAIR}; font-weight: 600; text-align: right">{k}</th>' for k, v in WALLS)
wd = ''.join(f'<td style="padding: 8px 10px; border-left: 1px solid {HAIR}; border-top: 1px solid {HAIR}; text-align: right; font-variant-numeric: tabular-nums">{v}</td>' for k, v in WALLS)
building = sheet('b', f'''
<main style="flex: 1; display: flex; flex-direction: column">
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px 32px; padding: 22px 28px 20px; border-bottom: {B}">
<div><nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 2px 10px; margin-bottom: 10px">{'<span aria-hidden="true">/</span>'.join(f'<a href="C-Home.dc.html" style="text-decoration: none">{n} <span style="color: {MUT}">{c}</span></a>' for n, c in PATH)}</nav><h1 style="{H1}; font-size: clamp(38px, 4.2vw, 60px)">Marszałkowska 100/102, Warszawa</h1></div>
<div style="display: flex; flex-wrap: wrap; gap: 12px"><a href="C-Building.dc.html" style="{BTN}; background: #ffffff; color: {INK}; border: {B}">Detailed data</a><a href="C-Building.dc.html" style="{BTN}">Open 3D model</a></div>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: stretch">
<figure style="flex: 1.500 1 520px; min-width: 0; margin: 0; box-sizing: border-box; padding: 24px 28px">{img("c-plan.svg", "Dimensioned plan: a circular building 34.35 by 34.37 metres, with hatched neighbours, coordinate ticks, scale bar and north arrow", "display: block; width: 100%; height: auto; aspect-ratio: 760 / 600")}</figure>
<div style="flex: 1 1 380px; min-width: 0; border-left: {B}; margin-left: -1px">{tab("Source properties", GENERAL)}<div style="border-top: {B}"></div>{tab("Calculated properties", CALC)}<div style="border-top: {B}"></div>{tab("Year built", [("Census", "1957"), ("Predicted from orthophotos", "2011")])}</div>
</div>
<section style="border-top: {B}; padding: 20px 28px 24px"><h2 style="{H2}; margin-bottom: 12px">External wall area by orientation, m²</h2><div style="overflow-x: auto"><table style="width: 100%; border-collapse: collapse; border: {B}"><tr><th scope="col" style="padding: 8px 14px; text-align: left; font-weight: 600">Orientation</th>{wh}<th scope="col" style="padding: 8px 14px; border-left: {B}; text-align: right; font-weight: 700">Total</th></tr><tr><th scope="row" style="padding: 8px 14px; border-top: 1px solid {HAIR}; text-align: left; font-weight: 400; color: {MUT}">Gross area</th>{wd}<td style="padding: 8px 14px; border-left: {B}; border-top: 1px solid {HAIR}; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums">1,275.79</td></tr></table></div></section>
</main>''', block([(2, 'Reference', REF), (1, 'Centre X, Y', '637390.69, 486841.80'), (1, 'Coordinate system', 'PL-1992 (EPSG:2180)'), (1, 'Published by', MAIL)]))
write('C-Building', 'C Map sheet - Building', 1440, 1190, FONTS, CSS, building)

# --- typology ---------------------------------------------------------------------------------------------------------
COL = ['#b9b9b9', '#7fa3c4', '#1f4e79', '#e58a7a', '#cc0000']
leg = ''.join(f'<tr><td style="padding: 11px 12px 11px 0; border-top: 1px solid {HAIR}; width: 40px"><span style="display: block; width: 34px; height: 18px; background: {COL[i]}; border: {B}; box-sizing: border-box"></span></td><td style="padding: 11px 8px; border-top: 1px solid {HAIR}">{n}</td><td style="padding: 11px 8px; border-top: 1px solid {HAIR}; text-align: right; font-weight: 600; font-variant-numeric: tabular-nums">{c:,}</td><td style="padding: 11px 0 11px 8px; border-top: 1px solid {HAIR}; text-align: right; color: {MUT}; font-variant-numeric: tabular-nums">{c / TOTAL * 100:.0f}%</td></tr>' for i, (n, c) in enumerate(CLASSES))
strip = ''.join(f'<span style="flex: {c} 1 0; background: {COL[i]}; border-right: {B if i < 4 else "0"}"></span>' for i, (n, c) in enumerate(CLASSES))
typology = sheet('t', f'''
<main style="flex: 1; display: flex; flex-wrap: wrap; align-items: stretch">
<div style="flex: 2 1 560px; min-width: 0; box-sizing: border-box; padding: 24px 28px">{img("c-dots.svg", "Map sheet of Śródmieście with every building as a dot coloured by its number of storeys, coordinate ticks and scale bar", "display: block; width: 100%; height: auto; aspect-ratio: 1000 / 860")}</div>
<div style="flex: 1 1 380px; min-width: 0; border-left: {B}; margin-left: -1px; display: flex; flex-direction: column">
<section style="padding: 26px 28px 24px"><h1 style="{H1}; font-size: clamp(38px, 4.2vw, 60px)">Śródmieście</h1><p style="margin: 10px 0 0; font-size: 18px; color: {MUT}">Buildings by number of storeys</p></section>
<section style="border-top: {B}; padding: 20px 28px 22px"><h2 style="{H2}; margin-bottom: 12px">Legend</h2><div aria-hidden="true" style="display: flex; height: 22px; border: {B}; margin-bottom: 14px">{strip}</div><table style="width: 100%; border-collapse: collapse">{leg}<tr><td colspan="2" style="padding: 11px 0; border-top: {B}; font-weight: 700">All buildings</td><td style="padding: 11px 8px; border-top: {B}; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums">{TOTAL:,}</td><td style="border-top: {B}"></td></tr></table></section>
<div style="border-top: {B}"></div>{tab("Marszałkowska 100/102", [("Class", "1–2 storeys"), ("Height", "11.83 m"), ("Floor area", "924.14 m²")])}
<div style="padding: 0 28px 28px; margin-top: auto; display: flex; flex-wrap: wrap; gap: 12px"><a href="C-Typology.dc.html" style="{BTN}; flex: 1 1 140px; background: #ffffff; color: {INK}; border: {B}; padding: 0 16px">Edit definition</a><a href="C-Building.dc.html" style="{BTN}; flex: 1 1 140px; padding: 0 16px">Open building</a></div>
</div>
</main>''', block([(1, 'Area', 'Subdivision 1465011, m. st. Warszawa'), (1, 'Coordinate system', 'PL-1992 (EPSG:2180)'), (1, 'Source data', 'BDOO, Geoportal'), (1, 'Published by', MAIL)]))
write('C-Typology', 'C Map sheet - Typology', 1440, 1000, FONTS, CSS, typology)
