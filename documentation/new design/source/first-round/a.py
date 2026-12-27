"""Direction A - Civic: a light public service. Navy and teal of the existing logo, every tool named in the header."""
from common import *

INK, MUT, NAVY, TEAL, LINE, BG = '#14263a', '#4d6276', '#20466b', '#2a736e', '#d3dde6', '#f4f7fa'
FONT = "'Source Sans 3', 'Segoe UI', sans-serif"
FONTS = 'family=Source+Sans+3:wght@400;500;600;700'
CSS = f'body{{margin:0;background:{BG}}}\na{{color:{NAVY}}}a:hover{{color:{TEAL}}}\na:focus-visible,button:focus-visible,input:focus-visible{{outline:3px solid #5fb3ad;outline-offset:2px}}'
NAV = [('Areas', 'A-Areas', 'a'), ('Buildings', 'A-Search', 'b'), ('3D Viewer', 'A-Viewer', 'v'), ('Terrain', 'A-Terrain', 'r'), ('Typology', 'A-Define', 't'), ('Communication', 'A-Radio', 'c'), ('About', 'A-About', 'i')]
SIGNED = NAV[:2] + [('Orto Data', 'A-Ortho', 'o'), ('Building Shape', 'A-Shape', 's')] + NAV[2:]
ICON['bell'] = '<path d="M6 16V11a6 6 0 0 1 12 0v5l1.500 2h-15z"/><path d="M10 21h4"/>'
ICON['chat'] = '<path d="M4 5h16v11H10l-4 4v-4H4z"/>'
ICON['user'] = '<circle cx="12" cy="8" r="4"/><path d="M4 21c.500-4.500 3.500-7 8-7s7.500 2.500 8 7"/>'
ICON['laptop'] = '<path d="M5 5h14v10H5zM2 19h20"/>'
ICON['check'] = '<path d="m5 12.500 4.500 4.500L19 7.500"/>'
ICON['send'] = '<path d="M12 20V5M6 11l6-6 6 6"/>'


def header(active, signed=False):
    links = ''.join(
        f'<a href="{h}.dc.html"{" aria-current=" + chr(34) + "page" + chr(34) if k == active else ""} style="display: flex; align-items: center; min-height: 44px; padding: 0 {10 if signed else 14}px; font-size: 16px; font-weight: {600 if k == active else 500}; color: {NAVY if k == active else INK}; text-decoration: none; white-space: nowrap; box-shadow: {"inset 0 -3px 0 " + TEAL if k == active else "none"}">{n}</a>'
        for n, h, k in (SIGNED if signed else NAV))
    ib = f'display: grid; place-items: center; width: 44px; height: 44px; border-radius: 6px; color: {NAVY}'
    end = (f'<div style="display: flex; align-items: center; gap: 4px"><a href="A-Assistant.dc.html" aria-label="GIS Assistant" title="GIS Assistant" style="{ib}">{icon("chat", 22)}</a><a href="A-Nodes.dc.html" aria-label="Activity, 2 new" title="Activity" style="{ib}; position: relative">{icon("bell", 22)}<span style="position: absolute; right: 9px; top: 8px; width: 10px; height: 10px; border: 2px solid #ffffff; border-radius: 50%; background: #b4472e"></span></a><a href="A-Settings.dc.html" style="display: flex; align-items: center; gap: 8px; min-height: 44px; margin-left: 4px; padding: 0 14px; border: 1px solid {NAVY}; border-radius: 6px; font-weight: 600; font-size: 16px; text-decoration: none">{icon("user", 20)}Profile</a></div>'
           if signed else f'<a href="A-Login.dc.html" style="display: flex; align-items: center; min-height: 42px; padding: 0 20px; border: 1px solid {NAVY}; border-radius: 6px; background: #ffffff; color: {NAVY}; font-weight: 600; font-size: 16px; text-decoration: none">Log in</a>')
    return f'''
<header style="background: #ffffff; border-bottom: 1px solid {LINE}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 8px {24 if signed else 32}px; padding: 12px 40px">
<a href="Main.dc.html" style="display: flex">{img("logo.png", "GIS DigiProject, home", "height: 48px; width: auto; display: block")}</a>
<nav aria-label="Main" style="display: flex; flex-wrap: wrap; flex: 1 1 0; min-width: min(100%, 300px); gap: 0 {0 if signed else 4}px">{links}</nav>
{end}
</div>
</header>'''


FOOTER = f'''
<footer style="border-top: 1px solid {LINE}; background: #ffffff">
<div style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px 32px; padding: 20px 40px; font-size: 15px; color: {MUT}">
{img("digiproject-logo.png", "DigiProject", "height: 30px; width: auto; display: block")}
<span>Copyright © 2026 DigiProject. Designed by <a href="mailto:digiproject@digiproject.uk">DigiProject team</a></span>
</div>
</footer>'''


def root(inner, extra=''):
    return f'<div style="min-height: 100vh; display: flex; flex-direction: column; font-family: {FONT}; font-size: 17px; line-height: 1.5; color: {INK}; background: {BG}; {extra}">{inner}</div>'


INPUT = f'min-height: 52px; box-sizing: border-box; width: 100%; padding: 0 16px; border: 1px solid #8297aa; border-radius: 6px; background: #ffffff; font: 400 18px {FONT}; color: {INK}'
PRIMARY = f'display: inline-flex; align-items: center; justify-content: center; gap: 10px; min-height: 52px; box-sizing: border-box; padding: 0 28px; border-radius: 6px; background: {NAVY}; color: #ffffff; font-size: 18px; font-weight: 600; text-decoration: none'

TOOL_LINK = {'Administrative Areas': 'A-Areas', 'Buildings': 'A-Search', '3D Viewer': 'A-Viewer', 'Terrain': 'A-Terrain', 'Typology': 'A-Define', 'Communication': 'A-Radio'}
# --- home -------------------------------------------------------------------------------------------------------------
tools = ''.join(f'''
<a href="{TOOL_LINK[n]}.dc.html" style="display: flex; gap: 18px; padding: 26px 28px; background: #ffffff; color: {INK}; text-decoration: none">
{icon(i, 30, 1.5, TEAL, "margin-top: 2px")}
<span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 20px; font-weight: 600; color: {NAVY}">{n}</span><span style="font-size: 16px; color: {MUT}">{d}</span></span>
</a>''' for i, n, d in TOOLS)

home = root(header('') + f'''
<main style="flex: 1">
<section style="background: #ffffff; border-bottom: 1px solid {LINE}">
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 40px 72px; max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 48px 40px">
<div style="flex: 1 1 460px; min-width: 0; display: flex; flex-direction: column; gap: 20px">
<h1 style="margin: 0; font-size: clamp(38px, 3.6vw, 52px); line-height: 1.08; font-weight: 700; letter-spacing: -0.015em; color: {NAVY}; text-wrap: balance">Building data for Poland, address by address</h1>
<p style="margin: 0; max-width: 34em; font-size: 19px; color: {MUT}">Type a street and locality. Misspellings and missing diacritics are tolerated; add a house number to narrow the list.</p>
<form style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 12px; margin-top: 8px">
<label style="flex: 1 1 240px; display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 600">Address<input type="text" placeholder="e.g. Marszałkowska, Warszawa" style="{INPUT}"></label>
<label style="flex: 0 0 96px; display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 600">No.<input type="text" style="{INPUT}"></label>
<a href="A-Search.dc.html" style="{PRIMARY}">{icon("search", 20, 2)}Find</a>
</form>
<p style="margin: 0; font-size: 17px; color: {MUT}">Or <a href="A-Areas.dc.html">browse administrative areas</a>: voivodeships, counties, municipalities and every building in them.</p>
</div>
<div style="flex: 1 1 480px; min-width: 0">{img("a-poland.svg", "Map of Poland divided into 16 voivodeships, mazowieckie selected", "display: block; width: 100%; height: auto; aspect-ratio: 640 / 600")}</div>
</div>
</section>
<section aria-labelledby="tools" style="max-width: 1280px; margin: 0 auto; padding: 48px 40px 64px; box-sizing: border-box">
<h2 id="tools" style="margin: 0 0 20px; font-size: 28px; line-height: 1.2; font-weight: 700; color: {NAVY}">Tools</h2>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 1px; background: {LINE}; border: 1px solid {LINE}; border-radius: 8px; overflow: hidden">{tools}</div>
</section>
</main>''' + FOOTER)
write('Main', 'Civic - Home', 1440, 1240, FONTS, CSS, home)

# --- building ---------------------------------------------------------------------------------------------------------
crumbs = f'<span aria-hidden="true" style="color: #8297aa">/</span>'.join(f'<a href="{"A-List" if c.startswith("1465") else "A-Area" if c == "14" else "A-Areas"}.dc.html" style="padding: 4px 0; text-decoration: none">{n} <span style="color: {MUT}; font-variant-numeric: tabular-nums">{c}</span></a>' for n, c in PATH)


def rows(items):
    return ''.join(f'<div style="display: flex; justify-content: space-between; gap: 24px; padding: 11px 0; border-top: 1px solid {LINE}"><dt style="color: {MUT}">{k}</dt><dd style="margin: 0; font-weight: 600; text-align: right; font-variant-numeric: tabular-nums">{v}</dd></div>' for k, v in items)


def card(title, items, more=''):
    return f'<section style="flex: 1 1 340px; min-width: 0; box-sizing: border-box; padding: 24px 28px; background: #ffffff; border: 1px solid {LINE}; border-radius: 8px"><h2 style="margin: 0 0 14px; font-size: 21px; font-weight: 700; color: {NAVY}">{title}</h2><dl style="margin: 0">{rows(items)}</dl>{more}</section>'


facts = ''.join(f'<div style="flex: 1 1 130px; display: flex; flex-direction: column; padding: 18px 24px; background: #ffffff"><span style="font-size: 16px; color: {MUT}">{k}</span><span style="font-size: 27px; line-height: 1.25; font-weight: 700; color: {NAVY}; font-variant-numeric: tabular-nums">{v}</span></div>' for k, v in [('Built (census)', '1957'), ('Storeys', '2'), ('Height', '11.83 m'), ('Total area', '1,848 m²'), ('Shape', 'Circular')])
tabs = ''.join(f'<a href="{dict([("Weather", "A-Weather.dc.html"), ("All data", "A-Data.dc.html")]).get(t, "#details")}" style="display: flex; align-items: center; min-height: 48px; padding: 0 18px; font-weight: {600 if i == 0 else 500}; color: {NAVY if i == 0 else MUT}; text-decoration: none; box-shadow: {"inset 0 -3px 0 " + TEAL if i == 0 else "none"}">{t}</a>' for i, t in enumerate(['Overview', 'Year built', 'Orthophotos', 'Heat transfer', 'Occupancy', 'Weather', 'All data']))
building = root(header('b') + f'''
<main style="flex: 1">
<div style="background: #ffffff; border-bottom: 1px solid {LINE}">
<div style="max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 24px 40px 0">
<nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 16px">{crumbs}</nav>
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px; padding: 10px 0 18px">
<div><h1 style="margin: 0; font-size: 40px; line-height: 1.15; font-weight: 700; letter-spacing: -0.01em; color: {NAVY}">Marszałkowska 100/102, Warszawa</h1><p style="margin: 6px 0 0; font-size: 16px; color: {MUT}">Reference {REF}</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 12px"><a href="A-Data.dc.html" style="{PRIMARY}; min-height: 46px; background: #ffffff; color: {NAVY}; border: 1px solid {NAVY}; font-size: 17px; padding: 0 20px">Detailed data</a><a href="A-Scene.dc.html" style="{PRIMARY}; min-height: 46px; font-size: 17px; padding: 0 20px">{icon("cube", 20, 1.8)}Open in 3D Viewer</a></div>
</div>
<nav aria-label="Building sections" style="display: flex; flex-wrap: wrap; margin-left: -18px">{tabs}</nav>
</div>
</div>
<div id="details" style="max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 28px 40px 56px; display: flex; flex-direction: column; gap: 24px">
<div style="display: flex; flex-wrap: wrap; gap: 24px">
<figure style="flex: 1.700 1 480px; min-width: 0; margin: 0; background: #ffffff; border: 1px solid {LINE}; border-radius: 8px; overflow: hidden">{img("a-axon.svg", "3D view of the building, a low circular pavilion, among its neighbours", "display: block; width: 100%; height: 380px; object-fit: cover")}</figure>
<figure style="flex: 1 1 300px; min-width: 0; margin: 0; background: #ffffff; border: 1px solid {LINE}; border-radius: 8px; overflow: hidden">{img("a-plan.svg", "Footprint of the building on a plan of its surroundings", "display: block; width: 100%; height: 380px; object-fit: cover")}</figure>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 1px; background: {LINE}; border: 1px solid {LINE}; border-radius: 8px; overflow: hidden">{facts}</div>
<div style="display: flex; flex-wrap: wrap; align-items: stretch; gap: 24px">
{card("Source properties", GENERAL)}
{card("Calculated properties", CALC)}
{card("External envelope", [("External walls", "1,275.79 m²"), ("Flat roof", "924.14 m²"), ("Floor on ground", "924.14 m²"), ("All components", "3,124.08 m²"), ("Floor area ratio, 200 m", "2.58")])}
</div>
</div>
</main>''' + FOOTER)
write('A-Building', 'Civic - Building', 1440, 1330, FONTS, CSS, building)

# --- typology ---------------------------------------------------------------------------------------------------------
COL = ['#9cc9e3', '#4a9e99', '#20466b', '#e0a13c', '#b4472e']
legend = ''.join(f'''<button type="button" style="display: flex; flex-direction: column; gap: 7px; width: 100%; min-height: 56px; padding: 10px 0; border: 0; border-top: 1px solid {LINE}; background: none; font: 500 16px {FONT}; color: {INK}; text-align: left; cursor: pointer"><span style="display: flex; width: 100%; align-items: center; gap: 10px"><span style="width: 14px; height: 14px; border-radius: 50%; background: {COL[i]}"></span><span style="flex: 1">{n}</span><span style="font-weight: 600; font-variant-numeric: tabular-nums">{c:,}</span><span style="width: 44px; text-align: right; color: {MUT}; font-variant-numeric: tabular-nums">{c / TOTAL * 100:.0f}%</span></span><span style="display: block; width: 100%; height: 6px; background: #e8eef3; border-radius: 3px"><span style="display: block; height: 6px; width: {c / 1345 * 100:.0f}%; background: {COL[i]}; border-radius: 3px"></span></span></button>''' for i, (n, c) in enumerate(CLASSES))
ZB = f'flex: none; display: grid; place-items: center; width: 44px; height: 44px; border: 0; background: #ffffff; color: {NAVY}; cursor: pointer'
typology = root(header('t') + f'''
<main style="flex: 1; display: flex; flex-wrap: wrap; align-items: stretch">
<aside style="flex: 1 1 320px; min-width: 0; box-sizing: border-box; padding: 28px 28px 28px 40px; background: #ffffff; border-right: 1px solid {LINE}; display: flex; flex-direction: column; gap: 24px">
<div><a href="A-Define.dc.html" style="font-size: 16px">Change definition or area</a><h1 style="margin: 8px 0 2px; font-size: 32px; line-height: 1.15; font-weight: 700; color: {NAVY}">Śródmieście by&nbsp;storeys</h1><p style="margin: 0; color: {MUT}">Subdivision of m. st. Warszawa. {TOTAL:,} buildings.</p></div>
<div><h2 style="margin: 0 0 10px; font-size: 19px; font-weight: 700; color: {NAVY}">Classes</h2>{legend}</div>
<p style="margin: 0; font-size: 16px; color: {MUT}">Select a class to show only its buildings on the map.</p>
</aside>
<div style="flex: 3 1 480px; min-width: 0; position: relative; min-height: 780px; background: #ffffff">
{img("a-dots.svg", "Map of Śródmieście with every building as a dot coloured by its number of storeys", "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: contain")}
<div style="position: absolute; right: 20px; top: 20px; display: flex; flex-direction: column; border: 1px solid {LINE}; border-radius: 6px; overflow: hidden"><button type="button" aria-label="Zoom in" style="{ZB}">{icon("plus")}</button><button type="button" aria-label="Zoom out" style="{ZB}; border-top: 1px solid {LINE}">{icon("minus")}</button><button type="button" aria-label="Fit area" style="{ZB}; border-top: 1px solid {LINE}">{icon("fit")}</button></div>
</div>
<aside style="flex: 1 1 300px; max-width: 100%; box-sizing: border-box; padding: 28px 40px 28px 28px; background: #ffffff; border-left: 1px solid {LINE}; display: flex; flex-direction: column; gap: 18px">
<h2 style="margin: 0; font-size: 19px; font-weight: 700; color: {NAVY}">Selected building</h2>
<div style="border: 1px solid {LINE}; border-radius: 8px; overflow: hidden">{img("a-plan.svg", "Footprint of the selected building", "display: block; width: 100%; height: 180px; object-fit: cover")}</div>
<div><p style="margin: 0; font-size: 19px; font-weight: 600">Marszałkowska 100/102</p><p style="margin: 0; color: {MUT}">1–2 storeys</p></div>
<dl style="margin: 0; font-size: 16px">{rows([("Storeys", "2"), ("Height", "11.83 m"), ("Floor area", "924.14 m²"), ("Built (census)", "1957")])}</dl>
<a href="A-Building.dc.html" style="{PRIMARY}; min-height: 46px; font-size: 17px">Open building</a>
</aside>
</main>''')
write('A-Typology', 'Civic - Typology', 1440, 900, FONTS, CSS, typology)
