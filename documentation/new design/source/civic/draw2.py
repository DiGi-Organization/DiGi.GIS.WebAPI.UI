import re,html,json,struct,math,numpy as np
from draw import *
from draw import B
NAVY,TEAL='#0078d4','#0078d4'
# axon with optional overlay
def city(name,w,h,scale,cx,cy,ground='#e0e0e4',over=None,roof='#ffffff',**k):
    axon(name,w,h,scale,cx,cy,roof,'#e4e4e9','#c4c4ca','#9a9aa2','#6aa5ee','#1e6bd6','#174f9f',ground,**k)
    p=open(f'{__import__("paths").folder(name)}/img/{name}.svg',encoding='utf8').read().replace('<path d=',f'<rect width="{w}" height="{h}" fill="#f4f4f9"/><path d=',1)
    if over: p=p.replace('</svg>',over+'</svg>')
    open(f'{__import__("paths").folder(name)}/img/{name}.svg','w',encoding='utf8').write(p)
city('a-scene',1000,900,3.6,CX+6,CY+4)
# communication: two antennas on real ground, sample positions
def pr(x,y,z,w=1000,h=900,sc=3.0,cx=CX+20,cy=CY+25):
    t=math.radians(28);c,s=math.cos(t),math.sin(t);dx,dy=x-cx,y-cy;u,v=dx*c-dy*s,dx*s+dy*c
    return w/2+u*sc,h/2-v*sc*.56-z*sc*.83
P1,P2,Q,R=(637345,486775,0),(637470,486765,0),(637420,486760,0),(637425,486830,9)
def mast(p,n):
    a=pr(*p);b=pr(p[0],p[1],15); return f'<path d="M{f(a[0])} {f(a[1])}L{f(b[0])} {f(b[1])}" stroke="{NAVY}" stroke-width="4"/><circle cx="{f(b[0])}" cy="{f(b[1])}" r="8" fill="#d97706" stroke="#fff" stroke-width="2"/><rect x="{f(b[0]+14)}" y="{f(b[1]-30)}" width="88" height="26" rx="4" fill="{NAVY}"/><text x="{f(b[0]+58)}" y="{f(b[1]-12)}" text-anchor="middle" font-family="Source Sans Pro,Segoe UI,Arial,sans-serif" font-size="14" font-weight="600" fill="#fff">Antenna {n}</text>'
def seg(*ps,c=NAVY,d='',wd=2.5): q=[pr(*p) for p in ps]; return f'<path d="M'+'L'.join(f'{f(a)} {f(b)}' for a,b in q)+f'" fill="none" stroke="{c}" stroke-width="{wd}" {d}/>'
A=(P1[0],P1[1],15);C=(P2[0],P2[1],15)
city('a-radio',1000,900,3.0,CX+20,CY+25,over=seg(A,R,C,c='#dc3545',d='stroke-dasharray="7 5"',wd=2)+seg(A,(637415,486722,9),C,c='#dc3545',d='stroke-dasharray="7 5"',wd=2)+seg(A,C,wd=3)+mast(P1,1)+mast(P2,2))
# plan with a circle or a rectangle
def scope(name,kind):
    w,h,sc=760,640,2.3
    def ex(w,h,s,x,y):
        a,b=w/2,h/2;r=100*s
        sh=f'<circle cx="{a}" cy="{b}" r="{f(r)}" ' if kind=='circle' else f'<rect x="{f(a-r*1.15)}" y="{f(b-r*.9)}" width="{f(r*2.3)}" height="{f(r*1.8)}" '
        l=f'<circle cx="{a}" cy="{b}" r="5" fill="{NAVY}"/><path d="M{a} {b}H{f(a+r)}" stroke="{NAVY}" stroke-width="2"/><rect x="{f(a+r/2-34)}" y="{b-14}" width="68" height="28" rx="4" fill="#fff"/><text x="{f(a+r/2)}" y="{b+5}" text-anchor="middle" font-family="Source Sans Pro,Segoe UI,Arial,sans-serif" font-size="16" font-weight="600" fill="{NAVY}">100 m</text>' if kind=='circle' else ''
        return sh+f'fill="#0078d4" fill-opacity=".14" stroke="{NAVY}" stroke-width="2.5"/>'+l
    global ROT
    plan(name,w,h,sc,CX+30,CY+20,'#d2d2d7','#ffffff','#d2d2d7','#ffffff',extra=ex)
scope('a-circle','circle');scope('a-box','box')
# terrain TIN
b=open('../data/terr.glb','rb').read();n=struct.unpack('<I',b[12:16])[0];j=json.loads(b[20:20+n]);o=20+n+8
def acc(k,dt,m):
    a=j['accessors'][k];v=j['bufferViews'][a['bufferView']];return np.frombuffer(b,dt,a['count']*m,o+v.get('byteOffset',0)+a.get('byteOffset',0)).reshape(-1,m)
T=acc(0,'<f4',3);ct={5125:'<u4',5123:'<u2'}[j['accessors'][3]['componentType']];I=acc(3,ct,1).reshape(-1,3)
RAMP=['#e6e2d6','#cdc6b3','#b1a78c','#8a8066','#6c634d','#4e4736']
def ramp(t):
    t=max(0,min(.9999,t))*(len(RAMP)-1);i=int(t);return mix(RAMP[i],RAMP[i+1],t-i)
def terr(name,w,h,sc,zx,th=-35):
    t=math.radians(th);c,s=math.cos(t),math.sin(t);out=[]
    pr=lambda p:(w/2+(p[0]*c-p[1]*s)*sc,h/2-(p[0]*s+p[1]*c)*sc*.5-(p[2]-97)*sc*zx)
    tr=[]
    for a in I:
        q=T[a].astype(float);nn=np.cross((q[1]-q[0])*[1,1,3],(q[2]-q[0])*[1,1,3]);nn/=np.linalg.norm(nn)+1e-9
        if nn[2]<0: nn=-nn
        L=max(0,float(nn@np.array([-.5,.35,.79])));m=q.mean(0);col=ramp((m[2]-84)/26.4)
        col=mix(col,'#ffffff',max(0,(L-.79)*1.6)) if L>.79 else mix(col,'#2a261c',min(.45,(.79-L)*1.3))
        tr.append((m[0]*s+m[1]*c,f'<path d="{ring([pr(p) for p in q])}" fill="{col}" stroke="{col}" stroke-width=".7"/>'))
    save(name,w,h,''.join(x[1] for x in sorted(tr,key=lambda x:-x[0])),'#f4f4f9')
terr('a-terrain',1000,800,.95,3.2)
# counties of mazowieckie
r=html.unescape(open('../data/refs.html',encoding='utf8').read())
tb=re.findall(r'<tr>\s*<td>\d+</td>\s*<td>(.*?)</td>.*?Dreferencesbyid\?id=(\d+)".*?>\s*(\d{4})\s*</a>',r,re.S)
print(len(tb));json.dump(tb,open('../data/counties.json','w'))
G={i:unary_union([p for p in polys(load(f'../data/c{i}.json')) if p.area>1e6]) for _,i,_ in tb}
V14=load('../data/v42707.json') if __import__('os').path.exists('../data/v42707.json') else None
print('voiv',V14 is not None and V14.area/1e6, sum(g.area for g in G.values())/1e6)
if V14 is not None:
    for p in polys(V14.difference(unary_union(list(G.values())).buffer(30))):
        if p.area>5e5:
            k=max(G,key=lambda i:G[i].buffer(200).intersection(p).area); print('gap',round(p.area/1e6),[t[0] for t in tb if t[1]==k][0].encode('ascii','replace')); G[k]=unary_union([G[k].buffer(20),p.buffer(20)]).buffer(-20)
import shapely
ks=list(G);cs=shapely.coverage_simplify([shapely.set_precision(G[k],1) for k in ks],500)
if all(not c.is_empty for c in cs): GS=dict(zip(ks,cs))
def maz(name,w,h):
    x0,y0,x1,y1=unary_union(list(G.values())).bounds;s=min(w/(x1-x0),h/(y1-y0))*.97;ox,oy=(w-(x1-x0)*s)/2,(h-(y1-y0)*s)/2
    P=lambda x,y:(ox+(x-x0)*s,h-oy-(y-y0)*s);o=[];t=[]
    for nm,i,cd in tb:
        g=GS[i];sel=cd=='1465'
        o.append(f'<path d="{"".join(ring([P(*q) for q in p.exterior.coords[:-1]]) for p in polys(g))}" fill="{NAVY if sel else "#e1f0fe"}" stroke="#0078d4" stroke-width=".9" stroke-linejoin="round"/>')
        if g.area>5.5e8 or sel:
            c=g.representative_point() if not sel else g.centroid;x,y=P(c.x,c.y);t.append(f'<text x="{f(x)}" y="{f(y+4)}" text-anchor="middle" font-family="Source Sans Pro,Segoe UI,Arial,sans-serif" font-size="{11.5 if not sel else 10.5}" font-weight="{600 if sel else 500}" fill="{"#fff" if sel else "#333333"}">{"Warszawa" if sel else nm}</text>')
    save(name,w,h,''.join(o+t))
maz('a-mazowieckie',640,640)
# results map: real heights, one hue light to dark
SEQ=['#482475','#414487','#2a788e','#22a884','#7ad151']
def heights(name,w,h,sc,cx,cy):
    o=[]
    for k,(g,a,b) in B.items():
        hh=b-a;c=SEQ[0 if hh<10 else 1 if hh<20 else 2 if hh<30 else 3 if hh<45 else 4]
        for p in polys(g):
            P=lambda c_:ring([(w/2+(x-cx)*sc,h/2-(y-cy)*sc) for x,y in list(c_)[:-1]])
            o.append(f'<path d="{P(p.exterior.coords)+"".join(P(i.coords) for i in p.interiors)}" fill="{c}" fill-rule="evenodd" stroke="{"#333333" if k==ROT else "#fff"}" stroke-width="{3 if k==ROT else .8}"/>')
    save(name,w,h,''.join(o));import collections
    print('heights',collections.Counter(0 if v[2]-v[1]<10 else 1 if v[2]-v[1]<20 else 2 if v[2]-v[1]<30 else 3 if v[2]-v[1]<45 else 4 for v in B.values()),len(B))
heights('a-heights',900,640,1.75,637465,486840)
# footprint to classify: a real courtyard building
for k,(g,a,bb) in sorted(B.items(),key=lambda x:-x[1][0].area)[:0]: pass
def foot(name,k):
    g=max(polys(B[k][0]),key=lambda p:p.area);x0,y0,x1,y1=g.bounds;s=380/max(x1-x0,y1-y0);P=lambda c:ring([(250+(x-(x0+x1)/2)*s,250-(y-(y0+y1)/2)*s) for x,y in list(c)[:-1]])
    save(name,500,500,f'<path d="{P(g.exterior.coords)+"".join(P(i.coords) for i in g.interiors)}" fill="#e1f0fe" fill-rule="evenodd" stroke="{NAVY}" stroke-width="3" stroke-linejoin="round"/>');print(name,x1-x0,y1-y0,g.area)
foot('a-foot',ROT)
top=[(k,v[2]-v[1],[round(q) for q in (v[0].centroid.x,v[0].centroid.y)],round(v[0].area)) for k,v in sorted(B.items(),key=lambda x:-(x[1][2]-x[1][1]))[:8]];print(top)
