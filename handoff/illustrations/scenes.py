import random, math, json
from ink import limb
INK='#2a2a26'
def ridge(x0,x1,base,amp,seed,steps=7,rough=.55,y1=900):
    r=random.Random(seed); pts=[(x0,base+r.uniform(-amp,amp)*.5),(x1,base+r.uniform(-amp,amp)*.5)]
    a=amp
    for _ in range(steps):
        new=[]
        for (xa,ya),(xb,yb) in zip(pts,pts[1:]):
            new+= [(xa,ya),((xa+xb)/2,(ya+yb)/2+r.uniform(-a,a))]
        new.append(pts[-1]); pts=new; a*=rough
    d=f'M{pts[0][0]:.0f} {y1} L'+' L'.join(f'{x:.0f} {y:.0f}' for x,y in pts)+f' L{x1} {y1}Z'
    return d,pts
def svg(w,h,body,defs='',cls='ly'):
    return f'<svg class="{cls}" viewBox="0 0 {w} {h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>{defs}</defs>{body}</svg>'
def grad(i,c1,c2,y1=0,y2=1): return f'<linearGradient id="{i}" x1="0" y1="{y1}" x2="0" y2="{y2}"><stop offset="0" stop-color="{c1}"/><stop offset="1" stop-color="{c2}"/></linearGradient>'
W,H=1600,900
L={}
# sky
L['sky']=svg(W,H,f'<rect width="{W}" height="{H}" fill="url(#sk)"/><g filter="url(#soft)" opacity=".55"><circle cx="1180" cy="300" r="170" fill="#F8DDA8"/></g><g filter="url(#edge)"><circle cx="1180" cy="300" r="82" fill="#EFA84E"/><circle cx="1180" cy="300" r="82" fill="none" stroke="#C98532" stroke-width="3" opacity=".5"/></g><g filter="url(#soft)" opacity=".7"><ellipse cx="420" cy="200" rx="230" ry="38" fill="#FFFFFF"/><ellipse cx="1330" cy="130" rx="200" ry="30" fill="#FFFFFF"/><ellipse cx="800" cy="280" rx="170" ry="24" fill="#FFFFFF" opacity=".7"/></g>',grad('sk','#F1D7BB','#F6F4EE'))
# far mountains
d1,_=ridge(-100,1700,470,150,3,rough=.58)
L['far']=svg(W,H,f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><path d="{d1}" fill="url(#m1)"/></g>',grad('m1','#EEF1EC','#B7C8C0',0.35,.8))
d2,_=ridge(500,1700,420,170,11,rough=.6)
L['mid']=svg(W,H,f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><path d="{d2}" fill="url(#m2)"/></g>',grad('m2','#E4EAE3','#7FA398',0.3,.75))
# near hills with firs
d3,pts3=ridge(-100,900,540,70,5,rough=.5); d4,pts4=ridge(900,1700,560,60,9,rough=.5)
r=random.Random(4); firs=''
def fir(x,y,s,c):
    t=''
    for i in range(4):
        w=(18+i*10)*s; yy=y-(60*s)+i*(18*s)
        t+=f'M{x-w:.0f} {yy+22*s:.0f} L{x:.0f} {yy-14*s:.0f} L{x+w:.0f} {yy+22*s:.0f}Z '
    return f'<path d="{t}" fill="{c}"/><path d="M{x-2*s:.0f} {y:.0f} h{4*s:.0f} v{12*s:.0f} h-{4*s:.0f}Z" fill="#4a3a2c"/>'
for x in range(40,880,38):
    yy=min(p[1] for p in pts3 if abs(p[0]-x)<30)+r.uniform(10,40); firs+=fir(x+r.uniform(-8,8),yy+30,r.uniform(.8,1.3),r.choice(['#3F6A5C','#4D7B6D','#35594E']))
for x in range(940,1620,42):
    yy=min(p[1] for p in pts4 if abs(p[0]-x)<30)+r.uniform(10,40); firs+=fir(x+r.uniform(-8,8),yy+30,r.uniform(.7,1.2),r.choice(['#3F6A5C','#4D7B6D','#35594E']))
L['near']=svg(W,H,f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><path d="{d3}" fill="#6F9486"/><path d="{d4}" fill="#6F9486"/></g><g filter="url(#edge)">{firs}</g>')
# water + village + boat
st=''.join(f'<path d="M{x} {y} h{l}" stroke="#FFFFFF" stroke-width="2.2" stroke-linecap="round" opacity=".55"/>' for x,y,l in [(r.uniform(80,1520),r.uniform(640,880),r.uniform(30,120)) for _ in range(46)])
def house(x,y,w,h,c,roof):
    return f'<path d="M{x} {y} v-{h} h{w} v{h}Z" fill="{c}"/><path d="M{x-4} {y-h} L{x+w/2} {y-h-w*.5} L{x+w+4} {y-h}Z" fill="{roof}"/><rect x="{x+w*.2}" y="{y-h*.7}" width="{w*.18}" height="{h*.3}" fill="#F7E3A8"/><rect x="{x+w*.62}" y="{y-h*.7}" width="{w*.18}" height="{h*.3}" fill="#F7E3A8"/>'
vil=''
cols=['#B5523A','#D4A24C','#F0E4CC','#9A4631','#C77B4A','#E9D7B4']
x=1010
r2=random.Random(21)
while x<1520:
    w=r2.uniform(34,60); h=r2.uniform(26,46); vil+=house(x,640,w,h,r2.choice(cols),r2.choice(['#5B3A2E','#3E4A44','#7A3B2C'])); x+=w+r2.uniform(4,14)
vil+=f'<path d="M1330 640 v-130 l14 -46 l14 46 v130Z" fill="#F0E4CC"/><path d="M1326 512 L1344 450 L1362 512Z" fill="#3E4A44"/><rect x="1338" y="545" width="12" height="22" rx="6" fill="#B8A98A"/>'
refl=f'<g opacity=".28" transform="translate(0 1280) scale(1 -1)" filter="url(#wave)">{vil}</g>'
boat=f'<g transform="translate(660 700)"><path d="M-70 0 h140 l-20 28 h-100Z" fill="#8C3A2A"/><path d="M0 -4 v-150" stroke="{INK}" stroke-width="3"/><path d="M4 -150 L4 -10 L84 -10Z" fill="#F6EFE0"/><path d="M-4 -128 L-4 -10 L-58 -10Z" fill="#EAD9B8"/><path d="M-100 40 q30 -10 60 0 t60 0 t60 0 t60 0" stroke="#fff" stroke-width="3" fill="none" opacity=".7"/></g>'
L['water']=svg(W,H,f'<rect y="610" width="{W}" height="300" fill="url(#w1)"/><g filter="url(#wc)" style="mix-blend-mode:multiply"><rect y="610" width="{W}" height="300" fill="#8FB3A9" opacity=".7"/></g>{st}{refl}<g filter="url(#edge)">{vil}{boat}</g>',grad('w1','#C7D9D2','#7FA398'))
# foreground: rock, grass, figure
def blades(n,x0,x1,y,hmin,hmax,cols,seed):
    r=random.Random(seed); o=''
    for _ in range(n):
        x=r.uniform(x0,x1); h=r.uniform(hmin,hmax); b=r.uniform(-18,18)
        o+=f'<path d="M{x:.0f} {y} q{b/2:.0f} -{h/2:.0f} {b:.0f} -{h:.0f}" stroke="{r.choice(cols)}" stroke-width="{r.uniform(2,3.6):.1f}" fill="none" stroke-linecap="round"/>'
    return o
G=['#3F6A5C','#557B72','#6C8F55','#8AA060','#2F574E']
rock=f'<path d="M-40 900 L-40 790 C60 740 150 700 250 690 C340 684 430 720 470 790 L520 900Z" fill="#8E9A91"/><path d="M250 690 C340 684 430 720 470 790 L520 900 L330 900 C360 820 330 750 250 690Z" fill="#6E7C75"/><path d="M60 760 q60 -30 120 -20" stroke="#B5BFB6" stroke-width="3" fill="none" opacity=".7"/>'
def fig():
    s=''
    s+=f'<path d="{limb([(-8,-120),(-12,-70),(-14,-6)],[34,28,24])}" fill="#3A413C"/><path d="{limb([(20,-120),(30,-70),(34,-8)],[34,28,24])}" fill="#2F3631"/>'
    s+='<path d="M-34 -4 q0 -16 18 -16 h26 q4 14 0 20Z" fill="#4A3A2C"/><path d="M14 -6 q0 -16 18 -16 h30 q6 14 0 22Z" fill="#3A2C20"/>'
    s+=f'<path d="{limb([(6,-124),(8,-190),(10,-246)],[78,86,70])}" fill="#C8553D"/><path d="M-28 -240 q-34 6 -34 52 q0 52 34 58 l20 -4 l2 -100Z" fill="#D9A441"/><path d="M-60 -200 q-6 22 0 44" stroke="#8C6A24" stroke-width="3" fill="none"/>'
    s+=f'<path d="{limb([(30,-232),(66,-262),(52,-306)],[26,22,18])}" fill="#B54A34"/><circle cx="50" cy="-310" r="11" fill="#E2B48F"/>'
    s+=f'<path d="{limb([(-22,-232),(-40,-190),(-34,-146)],[24,20,16])}" fill="#B54A34"/><circle cx="-33" cy="-140" r="10" fill="#E2B48F"/>'
    s+='<rect x="-2" y="-272" width="26" height="34" rx="10" fill="#E2B48F"/><circle cx="12" cy="-300" r="30" fill="#E2B48F"/><path d="M-20 -304 C-22 -340 20 -346 40 -322 C46 -312 42 -296 40 -290 C30 -312 8 -314 -20 -304Z M-20 -304 C-26 -290 -22 -274 -12 -270 C-8 -284 -10 -296 -4 -306Z" fill="#3B2A20"/>'
    return f'<g transform="translate(270 718) scale(1.0)">{s}</g>'
fg=f'<g filter="url(#edge)">{rock}{fig()}</g><g>{blades(120,-30,540,820,24,70,G,1)}{blades(70,-30,300,900,40,110,G,2)}{blades(60,1280,1640,900,40,120,G,3)}</g>'
flow=''.join(f'<circle cx="{random.Random(i).uniform(0,520):.0f}" cy="{random.Random(i+99).uniform(790,890):.0f}" r="{random.Random(i+5).uniform(3,6):.1f}" fill="{random.Random(i).choice(["#F6EFE0","#E8B04C","#D9694E"])}"/>' for i in range(26))
L['fore']=svg(W,H,f'{fg}{flow}')
birds=''.join(f'<path class="bird" style="--d:{9+i*3}s;--y:{140+i*34}px;animation-delay:-{i*2.3}s" d="M0 0 q9 -10 18 0 q9 -10 18 0" transform="translate(0 0)" stroke="{INK}" stroke-width="2.4" fill="none" stroke-linecap="round"/>' for i in range(5))
# ----- journey
JW,JH=1600,560
r3=random.Random(8)
d_l,_=ridge(-100,700,380,60,31,rough=.55,y1=JH); d_r,_=ridge(900,1700,350,60,37,rough=.55,y1=JH)
waves=''.join(f'<path d="M{x} {y} q14 -8 28 0 t28 0" stroke="#fff" stroke-width="2.4" fill="none" opacity=".7"/>' for x,y in [(r3.uniform(560,1100),r3.uniform(400,540)) for _ in range(40)])
def col(x,y,h,w=14): return f'<rect x="{x}" y="{y-h}" width="{w}" height="{h}" fill="#F6EFE0"/><rect x="{x-3}" y="{y-h}" width="{w+6}" height="6" fill="#E6D9BE"/>'
ux,uy=1250,330
camp=f'<path d="M{ux-170} {uy+8} h340 v14 h-340Z" fill="#CBB892"/><path d="M{ux-150} {uy} h300 v-20 h-300Z" fill="#E9DDC2"/>'+''.join(col(ux-130+i*52,uy-20,96) for i in range(6))+f'<path d="M{ux-150} {uy-116} h300 v-12 h-300Z" fill="#E6D9BE"/><path d="M{ux-160} {uy-128} L{ux} {uy-196} L{ux+160} {uy-128}Z" fill="#B5523A"/><path d="M{ux-110} {uy-134} L{ux} {uy-178} L{ux+110} {uy-134}Z" fill="#F0E4CC"/><circle cx="{ux}" cy="{uy-146}" r="9" fill="#D9A441"/><rect x="{ux-14}" y="{uy-70}" width="28" height="50" rx="14" fill="#5B3A2E"/><path d="M{ux} {uy-196} v-46" stroke="{INK}" stroke-width="3"/><path d="M{ux} {uy-242} l34 10 l-34 10Z" fill="#B5523A"/>'
def tree(x,y,s): return f'<rect x="{x-4*s}" y="{y-40*s}" width="{8*s}" height="{40*s}" fill="#6A4A36"/><circle cx="{x}" cy="{y-64*s}" r="{34*s}" fill="#5C8A6A"/><circle cx="{x-18*s}" cy="{y-48*s}" r="{22*s}" fill="#4D7B6D"/><circle cx="{x+20*s}" cy="{y-50*s}" r="{24*s}" fill="#6C9A74"/>'
trees=''.join(tree(x,y,s) for x,y,s in [(1010,370,1),(1110,360,.8),(1450,365,1.1),(1530,372,.8)])
nor=''.join(house(x,372,w,h,c,rr) for x,w,h,c,rr in [(80,44,34,'#B5523A','#5B3A2E'),(138,54,40,'#D4A24C','#3E4A44'),(204,40,32,'#F0E4CC','#7A3B2C'),(256,50,38,'#9A4631','#3E4A44'),(320,44,30,'#E9D7B4','#5B3A2E')])
L2={}
L2['sky']=svg(JW,JH,f'<rect width="{JW}" height="{JH}" fill="url(#js)"/><g filter="url(#soft)" opacity=".8"><ellipse cx="500" cy="110" rx="200" ry="26" fill="#fff"/><ellipse cx="1000" cy="80" rx="170" ry="22" fill="#fff"/></g>',grad('js','#F6E4C6','#F6F4EE'))
L2['land']=svg(JW,JH,f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><path d="{d_l}" fill="#7FA398"/><path d="{d_r}" fill="#8FB09A"/></g><g filter="url(#edge)">{nor}{trees}{camp}</g>')
L2['sea']=svg(JW,JH,f'<rect y="400" width="{JW}" height="160" fill="#A9C4BD" opacity=".8" filter="url(#wc)"/>{waves}')
journey_path='M180 330 C500 -60 1000 -40 1230 190'
labels='<text x="170" y="470" font-family="Spline Sans Mono,monospace" font-size="26" fill="#2a2a26">NORGE</text><text x="1180" y="470" font-family="Spline Sans Mono,monospace" font-size="26" fill="#2a2a26">USA</text>'
plane='<g id="plane"><path d="M-30 0 q20 -8 54 -4 l10 4 l-10 4 q-34 4 -54 -4Z" fill="#F6EFE0" stroke="#2a2a26" stroke-width="2"/><path d="M-4 0 l-14 -22 h10 l22 22Z" fill="#E6D9BE" stroke="#2a2a26" stroke-width="2"/><path d="M-24 -2 l-8 -12 h8 l6 12Z" fill="#B5523A" stroke="#2a2a26" stroke-width="2"/></g>'
L2['path']=f'<svg class="ly pathsvg" viewBox="0 0 {JW} {JH}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path id="jp" d="{journey_path}" fill="none" stroke="#B5523A" stroke-width="3.5" stroke-dasharray="2 14" stroke-linecap="round"/><path id="jpd" d="{journey_path}" fill="none" stroke="#B5523A" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="0 9999"/>{labels}{plane}</svg>'
# ----- vignettes (360x280)
def vg(body): return f'<svg class="vig" viewBox="0 0 360 280" aria-hidden="true">{body}</svg>'
V={}
V['books']=vg(f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><ellipse cx="180" cy="252" rx="150" ry="14" fill="#7FA398" opacity=".5"/></g><g filter="url(#edge)"><rect x="70" y="190" width="220" height="40" rx="4" fill="#B5523A"/><rect x="86" y="150" width="190" height="40" rx="4" fill="#D9A441"/><rect x="100" y="112" width="160" height="38" rx="4" fill="#557B72"/><path d="M70 210 h220 M86 170 h190 M100 131 h160" stroke="#F6EFE0" stroke-width="3" opacity=".7"/><path d="M180 100 l-100 -20 l100 -36 l100 36Z" fill="#2F3631"/><path d="M130 92 v30 q50 20 100 0 v-30 l-50 16Z" fill="#3A413C"/><path d="M280 80 v50" stroke="#D9A441" stroke-width="4"/><circle cx="280" cy="136" r="7" fill="#D9A441"/></g>')
V['clock']=vg(f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><ellipse cx="180" cy="252" rx="150" ry="14" fill="#7FA398" opacity=".5"/><circle cx="180" cy="150" r="96" fill="#F2B85C" opacity=".35"/></g><g filter="url(#edge)"><circle cx="180" cy="150" r="82" fill="#F6EFE0"/><circle cx="180" cy="150" r="82" fill="none" stroke="{INK}" stroke-width="5"/><rect x="168" y="48" width="24" height="16" rx="3" fill="#B5523A"/><path d="M180 64 v10" stroke="{INK}" stroke-width="5"/>'+''.join(f'<path d="M{180+70*math.cos(a):.0f} {150+70*math.sin(a):.0f} L{180+62*math.cos(a):.0f} {150+62*math.sin(a):.0f}" stroke="{INK}" stroke-width="3"/>' for a in [i*math.pi/6 for i in range(12)])+f'<path d="M180 150 L180 100" stroke="{INK}" stroke-width="5" stroke-linecap="round"/><path d="M180 150 L214 168" stroke="#B5523A" stroke-width="4" stroke-linecap="round"/><circle cx="180" cy="150" r="7" fill="#B5523A"/></g><g stroke="{INK}" stroke-width="3" stroke-linecap="round" opacity=".7"><path d="M20 120 h50 M10 150 h60 M20 180 h50"/><path d="M290 120 h50 M290 150 h60 M290 180 h50"/></g>')
V['bag']=vg(f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><ellipse cx="180" cy="252" rx="150" ry="14" fill="#7FA398" opacity=".5"/></g><g filter="url(#edge)"><path d="M140 80 v-24 h80 v24" fill="none" stroke="{INK}" stroke-width="6"/><rect x="70" y="80" width="220" height="164" rx="16" fill="#C8553D"/><path d="M110 80 v164 M250 80 v164" stroke="#8C3A2A" stroke-width="10"/><rect x="92" y="108" width="44" height="30" rx="4" fill="#F6EFE0" transform="rotate(-6 114 123)"/><circle cx="196" cy="140" r="16" fill="#D9A441"/><path d="M188 140 h16 M196 132 v16" stroke="#8C6A24" stroke-width="3"/><rect x="206" y="176" width="38" height="28" rx="4" fill="#557B72" transform="rotate(5 225 190)"/><path d="M290 80 c10 -60 50 -90 60 -96" stroke="#557B72" stroke-width="5" fill="none"/><path d="M330 -2 q22 -4 30 14 q-22 6 -30 -14Z" fill="#6C8F55" transform="translate(-10 24)"/><path d="M318 30 q-22 -2 -26 18 q22 4 26 -18Z" fill="#8AA060" transform="translate(4 8)"/></g>')
gl=''.join(f'<ellipse cx="180" cy="140" rx="{rx}" ry="92" fill="none" stroke="{INK}" stroke-width="2.4" opacity=".6"/>' for rx in (30,62))+f'<path d="M88 140 h184 M100 96 h160 M100 184 h160" stroke="{INK}" stroke-width="2.4" opacity=".6"/>'
pins=[(120,100),(236,112),(168,190),(250,176)]
V['globe']=vg(f'<g filter="url(#wc)" style="mix-blend-mode:multiply"><ellipse cx="180" cy="252" rx="150" ry="14" fill="#7FA398" opacity=".5"/></g><g filter="url(#edge)"><circle cx="180" cy="140" r="92" fill="#A9C4BD"/><path d="M120 90 q30 -24 52 -6 q-6 24 -30 24 q-24 8 -22 -18Z M200 140 q34 -16 50 8 q-10 34 -34 30 q-22 -10 -16 -38Z" fill="#6C9A74"/>{gl}<circle cx="180" cy="140" r="92" fill="none" stroke="{INK}" stroke-width="5"/><path d="M180 232 v14 M140 250 h80" stroke="{INK}" stroke-width="6" stroke-linecap="round"/></g><g>'+''.join(f'<path d="M{x} {y} v-22" stroke="{INK}" stroke-width="2.6"/><circle cx="{x}" cy="{y-26}" r="8" fill="#B5523A" stroke="{INK}" stroke-width="2.4"/>' for x,y in pins)+f'<path d="M120 74 Q180 20 236 86 M236 86 Q250 130 250 150 M168 164 Q200 120 236 86" stroke="#B5523A" stroke-width="2.6" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/></g>')
art={'hero':{k:L[k] for k in ['sky','far','mid','near','water','fore']},'birds':birds,'journey':L2,'vig':V}
json.dump(art,open('art.json','w'))
print({k:len(v) for k,v in L.items()},len(birds))
