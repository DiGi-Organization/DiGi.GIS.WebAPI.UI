"""Shared Civic pieces for the remaining pages; heights are measured, then written into each board."""
from a import *
import html as H
HT = json.load(open('heights.json')) if os.path.exists('heights.json') else {}
SEC = f'{PRIMARY}; min-height: 46px; padding: 0 20px; background: #ffffff; color: {NAVY}; border: 1px solid {NAVY}; font-size: 17px'
PRI = f'{PRIMARY}; min-height: 46px; padding: 0 20px; font-size: 17px'
BT = f'font-family: {FONT}; cursor: pointer; border: 1px solid {NAVY}'
CARD = f'min-width: 0; box-sizing: border-box; background: #ffffff; border: 1px solid {LINE}; border-radius: 8px'
SM = INPUT.replace('min-height: 52px', 'min-height: 46px').replace('400 18px', '400 17px').replace('0 16px', '0 14px')
NUM = 'font-variant-numeric: tabular-nums'

def out(stem, title, body, full=False): write(stem, 'Civic - ' + title, 1440, HT.get(stem, 900), FONTS, CSS, body)
def h2(t, extra=''): return f'<h2 style="margin: 0; font-size: 21px; line-height: 1.25; font-weight: 700; color: {NAVY}; {extra}">{t}</h2>'
def p(t, extra=''): return f'<p style="margin: 0; color: {MUT}; {extra}">{t}</p>'
def link(t, to, kind=SEC, ic=''): return f'<a href="{to}.dc.html" style="{kind}">{icon(ic, 20, 1.8) if ic else ""}{t}</a>'
def btn(t, primary=False, ic='', extra=''): return f'<button type="button" style="{(PRI if primary else SEC)}; {BT}; {extra}">{icon(ic, 20, 1.8) if ic else ""}{t}</button>'
def field(l, v='', t='text', grow='1 1 150px', extra='', hint=''): return f'<label style="flex: {grow}; min-width: 0; display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 600">{l}<input type="{t}" value="{v}" {hint} style="{SM}; {extra}"></label>'
def select(l, opts, grow='1 1 180px'): return f'<label style="flex: {grow}; min-width: 0; display: flex; flex-direction: column; gap: 6px; font-size: 16px; font-weight: 600">{l}<select style="{SM}">{"".join(f"<option>{o}</option>" for o in opts)}</select></label>'
def crumb(items): return f'<nav aria-label="Breadcrumb" style="display: flex; flex-wrap: wrap; gap: 4px 12px; font-size: 16px">' + '<span aria-hidden="true" style="color: #8297aa">/</span>'.join(f'<a href="{to}.dc.html" style="padding: 4px 0; text-decoration: none">{n}</a>' if to else f'<span style="padding: 4px 0; color: {MUT}">{n}</span>' for n, to in items) + '</nav>'
def head(title, intro='', top='', right='', below=''):
    return f'''<div style="background: #ffffff; border-bottom: 1px solid {LINE}"><div style="max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 26px 40px {0 if below else 26}px">{top}
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 20px; padding: {8 if top else 0}px 0 {18 if below else 0}px"><div style="flex: 1 1 420px; min-width: 0"><h1 style="margin: 0; font-size: 40px; line-height: 1.15; font-weight: 700; letter-spacing: -0.01em; color: {NAVY}; text-wrap: balance">{title}</h1>{f'<p style="margin: 8px 0 0; max-width: 46em; font-size: 18px; color: {MUT}">{intro}</p>' if intro else ''}</div>{f'<div style="display: flex; flex-wrap: wrap; gap: 12px">{right}</div>' if right else ''}</div>{below}</div></div>'''
def page(active, h, inner, signed=False, gap=24): return root(header(active, signed) + f'<main style="flex: 1">{h}<div style="max-width: 1280px; margin: 0 auto; box-sizing: border-box; padding: 28px 40px 56px; display: flex; flex-direction: column; gap: {gap}px">{inner}</div></main>' + FOOTER)
def row(*c, gap=24, al='flex-start'): return f'<div style="display: flex; flex-wrap: wrap; align-items: {al}; gap: {gap}px">{"".join(c)}</div>'
def box(inner, flex='1 1 340px', pad='24px 28px', extra=''): return f'<section style="flex: {flex}; {CARD}; padding: {pad}; {extra}">{inner}</section>'
def table(cols, rws, label, scroll=0, size=17, pad=11, px=20):
    """cols: (title, align). Cells are ready markup."""
    c = ''.join(f'<th scope="col" style="position: sticky; top: 0; padding: 12px {px}px; background: #ffffff; border-bottom: 2px solid {LINE}; font-size: 15px; font-weight: 600; color: {MUT}; text-align: {a}; white-space: nowrap">{t}</th>' for t, a in cols)
    b = ''.join('<tr>' + ''.join(f'<td style="padding: {pad}px {px}px; border-bottom: 1px solid {LINE}; text-align: {a}; {NUM}{'' if px == 20 else '; white-space: nowrap'}">{v}</td>' for v, (_, a) in zip(r, cols)) + '</tr>' for r in rws)
    return f'<div role="region" aria-label="{label}" tabindex="0" style="overflow: auto; {f"max-height: {scroll}px" if scroll else ""}"><table style="width: 100%; border-collapse: separate; border-spacing: 0; font-size: {size}px{"; min-width: 760px" if label.startswith("What") else ""}">\n<thead><tr>{c}</tr></thead>\n<tbody>{b}</tbody>\n</table></div>'
def bar(v): return f'<span style="display: flex; align-items: center; gap: 12px"><span style="flex: 1; min-width: 60px; height: 6px; border-radius: 3px; background: #e8eef3"><span style="display: block; height: 6px; width: {v * 100:.1f}%; border-radius: 3px; background: {TEAL}"></span></span><span style="width: 3.200em; text-align: right">{v * 100:.0f}%</span></span>'
def a(t, to): return f'<a href="{to}.dc.html" style="display: inline-block; padding: 4px 0; font-weight: 600">{t}</a>'
def badge(t, bg='#e3f0ef', c='#1f5f5a'): return f'<span style="display: inline-block; padding: 2px 10px; border-radius: 4px; background: {bg}; color: {c}; font-size: 15px; font-weight: 600; white-space: nowrap">{t}</span>'
COV = {k: float(v) for k, v in (l.split() for l in open('../data/cov_all.txt') if len(l.split()) == 2)}
COUNTY = json.load(open('../data/counties.json'))
