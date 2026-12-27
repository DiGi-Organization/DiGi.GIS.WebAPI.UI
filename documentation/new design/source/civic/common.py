"""Shared pieces of the mockup generator: page skeleton, icons and the real sample data."""
import os, re, json
from paths import folder
import tint

ROOT = 'canvas/project'
os.makedirs(ROOT, exist_ok=True)
URLS = json.load(open('urls.json')) if os.path.exists('urls.json') else {}

ICON = {
    'area': '<path d="M9 4 3 6.5v13L9 17l6 2.5 6-2.5V4l-6 2.500z"/><path d="M9 4v13M15 6.500v13"/>',
    'building': '<path d="M4 21V5l9-2v18M13 9l7 2v10M2 21h20"/><path d="M8 8v0M8 12v0M8 16v0"/>',
    'cube': '<path d="m12 3 8 4.500v9L12 21l-8-4.500v-9z"/><path d="m4 7.500 8 4.500 8-4.500M12 12v9"/>',
    'terrain': '<path d="m2 19 6.500-11 4 6.500L15 11l7 8z"/>',
    'layers': '<path d="m12 3 8.500 4.250L12 11.500 3.500 7.250z"/><path d="m3.500 12.250 8.500 4.250 8.500-4.250M3.500 16.750 12 21l8.500-4.250"/>',
    'antenna': '<path d="M12 11v10M8.500 21h7"/><circle cx="12" cy="9" r="1.600"/><path d="M7.800 13.200a6 6 0 0 1 0-8.400M16.200 4.800a6 6 0 0 1 0 8.400M5 16a10 10 0 0 1 0-14M19 2a10 10 0 0 1 0 14"/>',
    'search': '<circle cx="11" cy="11" r="7"/><path d="m21 21-4.300-4.300"/>',
    'arrow': '<path d="M5 12h14M13 6l6 6-6 6"/>',
    'down': '<path d="m6 9 6 6 6-6"/>',
    'table': '<path d="M3 5h18v14H3zM3 10h18M9 10v9"/>',
    'sun': '<circle cx="12" cy="12" r="4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/>',
    'plus': '<path d="M12 5v14M5 12h14"/>',
    'minus': '<path d="M5 12h14"/>',
    'fit': '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    'close': '<path d="M6 6l12 12M18 6 6 18"/>',
    'download': '<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>',
    'info': '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v0"/>',
}


def icon(name, size=20, width=1.6, color='currentColor', extra=''):
    return f'<svg aria-hidden="true" width="{size}" height="{size}" viewBox="0 0 24 24" fill="none" stroke="{color}" stroke-width="{width}" stroke-linecap="round" stroke-linejoin="round" style="flex: none; {extra}">{ICON[name]}</svg>'


def img(name, alt, style):
    return f'<img src="@{name}@" alt="{alt}" style="{style}">'


def write(stem, title, w, h, fonts, css, body):
    link = f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&amp;display=swap">'
    helmet = f'<helmet>\n{link}\n<style>\n{css}\n</style>\n</helmet>'
    pv = '{"$preview":{"width":%d,"height":%d}}' % (w, h)
    s = f'''<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{title}</title>
<script src="./support.js"></script>
</head>
<body>
<x-dc>
{helmet}
{body.strip()}
</x-dc>
<script type="text/x-dc" data-dc-script data-props='{pv}'>
class Component extends DCLogic {{
  renderVals() {{ return {{}}; }}
}}
</script>
</body>
</html>
'''
    s = tint.css(s)
    names = set(re.findall(r'@([\w.-]+)@', s))
    pub, loc = s, s
    for n in names:
        pub = pub.replace(f'@{n}@', URLS.get(n, 'MISSING-' + n))
        loc = loc.replace(f'@{n}@', 'img/' + n)
    open(f'{ROOT}/{stem}.dc.html', 'w', encoding='utf8', newline='\n').write(pub)
    loc = loc.replace('<x-dc>', '').replace('</x-dc>', '').replace('<helmet>', '').replace('</helmet>', '').replace('<script src="./support.js"></script>', '')
    loc = loc.replace('.dc.html', '.html')
    os.makedirs(folder(stem), exist_ok=True)
    open(f'{folder(stem)}/{stem}.html', 'w', encoding='utf8', newline='\n').write(loc)
    print(stem, len(pub), 'MISSING' if 'MISSING-' in pub else '')


# --- sample data: the building of Marszałkowska 100/102 as the live site answers it -----------------------------------
TOOLS = [
    ('area', 'Administrative Areas', 'Browse voivodeships, counties and municipalities, down to every building in them.'),
    ('building', 'Buildings', 'Find a building by address and read its spatial and architectural attributes.'),
    ('cube', '3D Viewer', 'Render buildings and their surroundings in 3D, with solar radiation on walls and roofs.'),
    ('terrain', 'Terrain', 'Reconstruct the ground surface of an area from stored elevation points.'),
    ('layers', 'Typology', 'Classify the buildings of an area by chaining data columns into rules and colours.'),
    ('antenna', 'Communication', 'Analyse radio communication between antennas placed in a 3D district model.'),
]
GENERAL = [('General function', 'Office buildings'), ('Specific functions', 'Single-family building, bank, company headquarters'), ('Phase', 'In use'), ('Storeys', '2'), ('Occupied', 'No')]
CALC = [('Single floor area', '924.14 m²'), ('Total area', '1,848.28 m²'), ('Height', '11.83 m'), ('Azimuth', '222°'), ('Shape', 'Circular')]
WALLS = [('N', '159.41'), ('NE', '159.15'), ('E', '159.47'), ('SE', '159.54'), ('S', '159.58'), ('SW', '159.37'), ('W', '159.54'), ('NW', '159.75')]
CLASSES = [('1–2 storeys', 1208), ('3–4 storeys', 1345), ('5–6 storeys', 981), ('7–10 storeys', 967), ('11 and more', 272)]
TOTAL = 4773
REF = '780a1755-5abc-4d99-b99c-c51523ee74fc'
PATH = [('Polska', '10'), ('mazowieckie', '14'), ('m. st. Warszawa', '1465'), ('Śródmieście', '1465011')]
