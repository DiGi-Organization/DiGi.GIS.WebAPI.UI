"""Direction B - Workspace: the map is the page. Dark, docked, dense; for people who work in it all day."""
from common import *

BG, PANEL, UP, LINE, TXT, MUT, AMB = '#111a21', '#18222a', '#22303a', '#33434f', '#e6edf2', '#a3b4c1', '#f0b354'
FONT = "'IBM Plex Sans', 'Segoe UI', sans-serif"
MONO = "'IBM Plex Mono', Consolas, monospace"
FONTS = 'family=IBM+Plex+Mono:wght@400;500&amp;family=IBM+Plex+Sans:wght@400;500;600'
CSS = f'body{{margin:0;background:{BG}}}\na{{color:{TXT}}}a:hover{{color:{AMB}}}\na:focus-visible,button:focus-visible,input:focus-visible{{outline:2px solid {AMB};outline-offset:2px}}\n@media (max-width:700px){{.shell{{flex-direction:column!important}}.rail{{flex-direction:row!important;width:100%!important;overflow-x:auto}}.rail a{{flex:0 0 auto;width:auto!important;padding:0 10px;margin:0!important}}}}'
RAIL = [('area', 'Areas', 'B-Home', ''), ('building', 'Buildings', 'B-Building', 'b'), ('cube', '3D Viewer', 'B-Building', ''), ('terrain', 'Terrain', 'B-Home', ''), ('layers', 'Typology', 'B-Typology', 't'), ('antenna', 'Communication', 'B-Home', '')]


def rail(active):
    it = ''.join(f'<a href="{h}.dc.html" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; width: 100%; min-height: 62px; border-radius: 6px; background: {UP if k and k == active else "transparent"}; color: {AMB if k and k == active else TXT}; font-size: 13px; text-decoration: none">{icon(i, 23, 1.5)}{n}</a>' for i, n, h, k in RAIL)
    return f'''<nav class="rail" aria-label="Tools" style="flex: 0 0 auto; display: flex; flex-direction: column; align-items: center; gap: 4px; box-sizing: border-box; width: 112px; padding: 12px 6px; background: {PANEL}; border-right: 1px solid {LINE}; z-index: 2">
<a href="B-Home.dc.html" style="display: flex; margin-bottom: 14px">{img("mark-light.png", "GIS DigiProject, home", "width: 46px; height: 46px; display: block")}</a>{it}
<a href="B-Home.dc.html" style="display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px; width: 100%; min-height: 62px; margin-top: auto; font-size: 13px; text-decoration: none">{icon("info", 23, 1.5)}About</a></nav>'''


def top(left):
    return f'''<header style="display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 8px 24px; min-height: 60px; box-sizing: border-box; padding: 8px 20px; background: {PANEL}; border-bottom: 1px solid {LINE}; position: relative; z-index: 2">{left}
<button type="button" style="min-height: 44px; padding: 0 18px; border: 1px solid #617584; border-radius: 6px; background: transparent; color: {TXT}; font: 500 15px {FONT}; cursor: pointer">Log in</button></header>'''


def status(items):
    return f'<footer style="display: flex; flex-wrap: wrap; align-items: center; gap: 4px 28px; box-sizing: border-box; min-height: 36px; padding: 6px 20px; background: {PANEL}; border-top: 1px solid {LINE}; font: 400 13px {MONO}; color: {MUT}; position: relative; z-index: 2">{"".join(f"<span>{i}</span>" for i in items)}<span style="margin-left: auto; font-family: {FONT}">© 2026 <a href="mailto:digiproject@digiproject.uk">DigiProject</a></span></footer>'


def shell(active, head, stage, foot):
    return f'<div class="shell" style="min-height: 100vh; display: flex; font-family: {FONT}; font-size: 15px; line-height: 1.45; color: {TXT}; background: {BG}">{rail(active)}<div style="flex: 1; min-width: 0; display: flex; flex-direction: column">{head}{stage}{foot}</div></div>'


FLOAT = f'background: {PANEL}; border: 1px solid {LINE}; border-radius: 8px; box-shadow: 0 12px 32px rgba(0,0,0,.35)'
ZB = f'display: grid; place-items: center; width: 44px; height: 44px; border: 0; background: {PANEL}; color: {TXT}; cursor: pointer'
SUN = f'<button type="button" aria-label="Sun and shadows" style="{ZB}; border-top: 1px solid {LINE}">{icon("sun")}</button>'
ZOOM = f'<div style="display: flex; flex-direction: column; align-self: flex-start; {FLOAT}; overflow: hidden"><button type="button" aria-label="Zoom in" style="{ZB}">{icon("plus")}</button><button type="button" aria-label="Zoom out" style="{ZB}; border-top: 1px solid {LINE}">{icon("minus")}</button><button type="button" aria-label="Fit view" style="{ZB}; border-top: 1px solid {LINE}">{icon("fit")}</button><button type="button" aria-label="Sun and shadows" style="{ZB}; border-top: 1px solid {LINE}">{icon("sun")}</button></div>'
CRUMB = f'<nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 2px 10px; color: {MUT}">' + '<span aria-hidden="true">/</span>'.join(f'<a href="B-Home.dc.html" style="text-decoration: none">{n} <span style="font: 400 13px {MONO}; color: {MUT}">{c}</span></a>' for n, c in PATH) + '</nav>'

# --- home -------------------------------------------------------------------------------------------------------------
RES = [('ulica Marszałkowska 1', '00-624'), ('ulica Marszałkowska 10/16', '00-590'), ('ulica Marszałkowska 100/102', '00-026'), ('ulica Marszałkowska 103', '00-110')]
res = ''.join(f'<a href="B-Building.dc.html" style="display: flex; align-items: center; justify-content: space-between; gap: 16px; min-height: 48px; padding: 0 18px; background: {UP if i == 2 else "transparent"}; color: {AMB if i == 2 else TXT}; font-size: 16px; text-decoration: none"><span>{a}<span style="color: {MUT}">, Warszawa</span></span><span style="font: 400 14px {MONO}; color: {MUT}; white-space: nowrap">{p}</span></a>' for i, (a, p) in enumerate(RES))
home = shell('', top(f'<span style="font-size: 16px; font-weight: 600">GIS DigiProject</span>'), f'''
<main style="flex: 1; position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 20px; box-sizing: border-box; padding: 36px 24px 24px 36px; overflow: hidden; min-height: 780px">
{img("b-axon.svg", "3D view of central Warsaw with one building highlighted", "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 60% 50%")}
<section style="position: relative; flex: 0 1 460px; min-width: 0; {FLOAT}; overflow: hidden">
<div style="padding: 24px 18px 18px">
<h1 style="margin: 0 0 16px; font-size: 27px; line-height: 1.2; font-weight: 600">Find a building in Poland</h1>
<form style="display: flex; flex-wrap: wrap; gap: 10px">
<label style="flex: 1 1 220px; display: flex; flex-direction: column; gap: 6px; color: {MUT}">Street and locality<input type="text" value="Marszałkowska, Warszawa" style="min-height: 46px; box-sizing: border-box; width: 100%; padding: 0 14px; border: 1px solid #617584; border-radius: 6px; background: {BG}; color: {TXT}; font: 400 16px {FONT}"></label>
<label style="flex: 0 0 84px; display: flex; flex-direction: column; gap: 6px; color: {MUT}">No.<input type="text" value="10" style="min-height: 46px; box-sizing: border-box; width: 100%; padding: 0 14px; border: 1px solid #617584; border-radius: 6px; background: {BG}; color: {TXT}; font: 400 16px {FONT}"></label>
</form>
</div>
<div style="border-top: 1px solid {LINE}; padding: 6px 0">{res}</div>
<a href="B-Home.dc.html" style="display: flex; align-items: center; gap: 10px; min-height: 50px; padding: 0 18px; border-top: 1px solid {LINE}; font-size: 16px; text-decoration: none">{icon("area", 20, 1.6, AMB)}Browse by administrative area</a>
</section>
<div style="position: relative">{ZOOM}</div>
</main>''', status(['X 637 390.69', 'Y 486 841.80', 'EPSG:2180', 'r = 300 m']))
write('B-Home', 'B Workspace - Home', 1440, 900, FONTS, CSS, home)


# --- building ---------------------------------------------------------------------------------------------------------
def group(title, items, open_=True):
    r = ''.join(f'<div style="display: flex; align-items: baseline; justify-content: space-between; gap: 18px; padding: 6px 0"><dt style="color: {MUT}">{k}</dt><dd style="margin: 0; text-align: right; {f"font: 400 14px {MONO}" if any(ch.isdigit() for ch in v) else ""}">{v}</dd></div>' for k, v in items)
    body = f'<dl style="margin: 0; padding: 0 20px 14px">{r}</dl>' if open_ else ''
    return f'<section style="border-top: 1px solid {LINE}"><h2 style="margin: 0"><button type="button" aria-expanded="{"true" if open_ else "false"}" style="display: flex; align-items: center; justify-content: space-between; width: 100%; min-height: 44px; padding: 0 20px; border: 0; background: none; color: {TXT}; font: 600 15px {FONT}; cursor: pointer">{title}{icon("down", 18, 1.8, MUT, "" if open_ else "transform: rotate(-90deg)")}</button></h2>{body}</section>'


refs = [REF, '38F62225-F5C8-F520-E053-CA2BA8C0BE14', '38F62225-F5C7-F520-E053-CA2BA8C0BE14', 'e09d680b-92d9-48de-9169-dac9919fad23', '38F62225-C6B7-F520-E053-CA2BA8C0BE14', '38F62225-DD75-F520-E053-CA2BA8C0BE14', 'c7858b20-54e1-4931-b9e2-a343327fd7ef', '9ba5f6d3-0250-42aa-b4dd-b4332b973a9a', '38F62226-0E9D-F520-E053-CA2BA8C0BE14', '38F62226-0C2C-F520-E053-CA2BA8C0BE14', '71b60f37-1cf5-4c7f-ba40-998c924eff1b', 'a955d4d3-2180-45ed-99e8-0d264ccbd791']
lst = ''.join(f'<a href="B-Building.dc.html" {"aria-current=" + chr(34) + "true" + chr(34) if i == 0 else ""} style="display: flex; align-items: center; min-height: 44px; padding: 0 20px; background: {UP if i == 0 else "transparent"}; color: {AMB if i == 0 else TXT}; font: 400 14px {MONO}; text-decoration: none">{r[:23]}…</a>' for i, r in enumerate(refs))
building = shell('b', top(CRUMB), f'''
<main style="flex: 1; display: flex; flex-wrap: wrap; align-items: stretch; min-height: 780px">
<section style="flex: 1 1 264px; max-width: 100%; background: {PANEL}; border-right: 1px solid {LINE}">
<div style="padding: 18px 20px 14px; display: flex; flex-direction: column; gap: 12px"><h2 style="margin: 0; font-size: 17px; font-weight: 600">Buildings <span style="font: 400 14px {MONO}; color: {MUT}">{TOTAL:,}</span></h2>
<label style="display: flex; flex-direction: column; gap: 6px; color: {MUT}">Filter by reference<input type="text" style="min-height: 44px; box-sizing: border-box; width: 100%; padding: 0 12px; border: 1px solid #617584; border-radius: 6px; background: {BG}; color: {TXT}; font: 400 15px {FONT}"></label></div>
<div style="border-top: 1px solid {LINE}; padding: 6px 0">{lst}</div>
</section>
<div style="flex: 4 1 460px; min-width: 0; min-height: 460px; position: relative; overflow: hidden; box-sizing: border-box; padding: 20px; display: flex; justify-content: flex-end">
{img("b-axon2.svg", "3D view of the selected building among its neighbours", "position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover")}
<div style="position: relative">{ZOOM}</div>
</div>
<aside style="flex: 1 1 340px; max-width: 100%; background: {PANEL}; border-left: 1px solid {LINE}">
<div style="padding: 18px 20px 16px"><h1 style="margin: 0; font-size: 22px; line-height: 1.25; font-weight: 600">Marszałkowska 100/102</h1><p style="margin: 2px 0 14px; color: {MUT}">00-026 Warszawa</p>
<div style="display: flex; flex-wrap: wrap; gap: 10px"><a href="B-Building.dc.html" style="flex: 1 1 120px; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; border-radius: 6px; background: {AMB}; color: #1b1407; font-weight: 600; text-decoration: none">{icon("table", 18, 1.8)}Detailed data</a><button type="button" style="flex: 1 1 100px; display: flex; align-items: center; justify-content: center; gap: 8px; min-height: 44px; border: 1px solid #617584; border-radius: 6px; background: transparent; color: {TXT}; font: 500 15px {FONT}; cursor: pointer">{icon("download", 18, 1.8)}Export</button></div></div>
{group("Source", GENERAL)}
{group("Calculated", CALC)}
{group("Year built", [("Census", "1957"), ("Predicted from orthophotos", "2011")])}
{group("Orthophotos", [], False)}
{group("Heat transfer coefficients", [], False)}
{group("Weather", [], False)}
</aside>
</main>''', status(['X 637 390.69', 'Y 486 841.80', 'EPSG:2180', 'Azimuth 222°']))
write('B-Building', 'B Workspace - Building', 1440, 990, FONTS, CSS, building)

# --- typology ---------------------------------------------------------------------------------------------------------
COL = ['#5b8fc7', '#5fc2b8', '#e9e3c9', '#f0b354', '#e4683f']
strip = ''.join(f'<span style="flex: {c} 1 0; background: {COL[i]}"></span>' for i, (n, c) in enumerate(CLASSES))
leg = ''.join(f'<button type="button" aria-pressed="true" style="flex: 1 1 130px; display: flex; flex-direction: column; align-items: flex-start; gap: 2px; min-height: 52px; padding: 6px 0; border: 0; background: none; color: {TXT}; font: 400 15px {FONT}; text-align: left; cursor: pointer"><span style="display: flex; align-items: center; gap: 8px"><span style="width: 11px; height: 11px; border-radius: 50%; background: {COL[i]}"></span>{n}</span><span style="font: 400 14px {MONO}; color: {MUT}; padding-left: 19px">{c:,} · {c / TOTAL * 100:.0f}%</span></button>' for i, (n, c) in enumerate(CLASSES))
typology = shell('t', top(CRUMB), f'''
<main style="flex: 1; position: relative; display: flex; flex-direction: column; justify-content: space-between; gap: 20px; box-sizing: border-box; padding: 24px; overflow: hidden; min-height: 780px">
{img("b-dots.svg", "Map of Śródmieście with every building as a dot coloured by its number of storeys", "position: absolute; left: 0; right: 0; top: 0; width: 100%; height: calc(100% - 130px); object-fit: contain")}
<div style="position: relative; display: flex; flex-wrap: wrap; align-items: flex-start; justify-content: space-between; gap: 20px">
<section style="flex: 0 1 300px; {FLOAT}; padding: 18px 20px; box-sizing: border-box; display: flex; flex-direction: column; gap: 14px">
<div><h1 style="margin: 0; font-size: 22px; line-height: 1.25; font-weight: 600">Śródmieście</h1><p style="margin: 2px 0 0; color: {MUT}">Classified by storeys</p></div>
<dl style="margin: 0"><div style="display: flex; align-items: baseline; justify-content: space-between; padding: 5px 0"><dt style="color: {MUT}">Buildings</dt><dd style="margin: 0; font: 400 14px {MONO}">{TOTAL:,}</dd></div><div style="display: flex; align-items: baseline; justify-content: space-between; padding: 5px 0"><dt style="color: {MUT}">Type</dt><dd style="margin: 0">Subdivision</dd></div></dl>
<a href="B-Typology.dc.html" style="display: flex; align-items: center; justify-content: center; min-height: 44px; border: 1px solid #617584; border-radius: 6px; font-weight: 500; text-decoration: none">Edit definition</a>
</section>
<div style="display: flex; flex-direction: column; align-items: flex-end; gap: 16px">
<section style="width: 280px; max-width: 100%; {FLOAT}; padding: 18px 20px; box-sizing: border-box"><h2 style="margin: 0 0 8px; font-size: 17px; font-weight: 600"><span style="display: inline-block; width: 11px; height: 11px; border-radius: 50%; background: {COL[0]}; margin-right: 8px"></span>Marszałkowska 100/102</h2><dl style="margin: 0 0 14px">{"".join(f'<div style="display: flex; align-items: baseline; justify-content: space-between; padding: 5px 0"><dt style="color: {MUT}">{k}</dt><dd style="margin: 0; font: 400 14px {MONO}">{v}</dd></div>' for k, v in [("Storeys", "2"), ("Height", "11.83 m"), ("Floor area", "924.14 m²")])}</dl><a href="B-Building.dc.html" style="display: flex; align-items: center; justify-content: center; min-height: 44px; border-radius: 6px; background: {AMB}; color: #1b1407; font-weight: 600; text-decoration: none">Open building</a></section>
{ZOOM.replace(SUN, '').replace('align-self: flex-start', 'align-self: flex-end')}
</div>
</div>
<section aria-label="Distribution" style="position: relative; {FLOAT}; padding: 18px 20px 10px"><div aria-hidden="true" style="display: flex; gap: 2px; height: 14px; border-radius: 3px; overflow: hidden">{strip}</div><div style="display: flex; flex-wrap: wrap; gap: 4px 20px; margin-top: 8px">{leg}</div></section>
</main>''', status(['X 637 390.69', 'Y 486 841.80', 'EPSG:2180', '1465011 Śródmieście']))
write('B-Typology', 'B Workspace - Typology', 1440, 900, FONTS, CSS, typology)
