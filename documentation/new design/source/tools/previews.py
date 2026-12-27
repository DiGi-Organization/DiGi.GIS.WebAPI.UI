"""Renders every page of samples/ into previews/ (JPEG, 1080 px wide). Needs Chrome and Pillow: python previews.py [folder]"""
import json, os, re, subprocess, sys, tempfile, shutil, pathlib
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
O = pathlib.Path(__file__).resolve().parents[2]; C = r'C:\Program Files\Google\Chrome\Application\chrome.exe'; H = json.load(open(O / 'source/civic/heights.json'))
SZ = {'B-Home': 900, 'B-Building': 990, 'B-Typology': 900, 'C-Home': 1030, 'C-Building': 1190, 'C-Typology': 1000}
def one(p):
    s, d = p.stem, p.parent.name; h = 900 if (d, s) == ('civic-navy-teal', 'A-Typology') else SZ.get(s) or H.get(s) or {'Main': 1240, 'A-Building': 1330}.get(s, 900)
    t = tempfile.mkdtemp(); png = os.path.abspath(f'{t}/x.png')
    try:
        subprocess.run([C, '--headless=new', '--disable-gpu', '--hide-scrollbars', f'--user-data-dir={os.path.abspath(t)}/u', f'--window-size=1440,{h}', '--virtual-time-budget=5000', f'--screenshot={png}', p.as_uri()], capture_output=True, timeout=40)
        i = Image.open(png).convert('RGB'); q = O / 'previews' / d; q.mkdir(parents=True, exist_ok=True); i.resize((1080, round(i.height * .75)), Image.LANCZOS).save(q / f'{s}.jpg', quality=82, optimize=True); return None
    except Exception as e: return f'{d}/{s}: {e}'
    finally: shutil.rmtree(t, ignore_errors=True)
P = sorted(O.glob(f'samples/{sys.argv[1] if len(sys.argv) > 1 else "*"}/*.html'))
with ThreadPoolExecutor(5) as x: print([r for r in x.map(one, P) if r], len(P))
