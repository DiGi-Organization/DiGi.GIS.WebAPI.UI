"""The live site's own colours (digi-web.css, typology-common.js, results-map.js, the GLB vertex colours) put onto the Civic pages."""
import re
MAP = {'#14263a':'#333333','#4d6276':'#666666','#20466b':'#0078d4','#2a736e':'#0078d4','#d3dde6':'#dddddd','#f4f7fa':'#f4f4f9','#8297aa':'#8a8a8a','#e3f0ef':'#e1f0fe','#e8eef3':'#eeeeee','#5fb3ad':'#0078d4','#e1e8ee':'#e0e0e0','#cfdae4':'#cfe3f5','#dfe8ef':'#e1f0fe','#cfe6e4':'#e1f0fe',
 '#e0a13c':'#d97706','#b4472e':'#dc3545','#c08a2b':'#f9a825','#fbeed6':'#fff8e1','#6f4a08':'#8a5200','#f8e3de':'#fdecee','#8c2f1c':'#a52834','#3d5368':'#555555'}
def css(s):
    s = s.replace('background: #e3f0ef; color: #1f5f5a', 'background: #e2f5e9; color: #1e6b2f')
    s = re.sub(r'(a\{color:)#20466b(\}a:hover\{color:)#2a736e', r'\1#005a9e\2#0078d4', s)
    def tag(m):
        t = m[0]
        ink = re.match(r'<(h1|h2|summary)\b', t) or (t.startswith('<span') and 'font-weight: 700' in t)
        return re.sub(r'(?<!-)color: #20466b', 'color: #333333' if ink else 'color: #005a9e', t)
    s = re.sub(r'<[a-z][^<>]*color: #20466b[^<>]*>', tag, s)
    return re.sub('|'.join(MAP), lambda m: MAP[m[0]], s)
