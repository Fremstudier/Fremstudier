import math
OUT='#101c32'
class Draw:
    def __init__(s): s.items=[]; s.n=0
    def add(s,d,base,shade=None,line=True,lw=2.6,off=(2.4,2.6),sh=(-7,-5),hatch=None,fill_op=1):
        s.n+=1; cid=f'k{s.n}'
        g=''
        if base:
            g+=f'<g transform="translate({off[0]} {off[1]})"><path d="{d}" fill="{base}" fill-opacity="{fill_op}"/>'
            if shade:
                g+=(f'<clipPath id="{cid}"><path d="{d}"/></clipPath><g clip-path="url(#{cid})"><path d="{d}" fill="{shade}"/>'
                    f'<path d="{d}" transform="translate({sh[0]} {sh[1]})" fill="{base}"/></g>')
            g+='</g>'
        if line: g+=f'<path d="{d}" fill="none" stroke="{OUT}" stroke-width="{lw}" stroke-linejoin="round" stroke-linecap="round"/>'
        s.items.append(g)
    def raw(s,x): s.items.append(x)
    def stroke(s,d,lw=2.4,col=OUT,op=1):
        s.items.append(f'<path d="{d}" fill="none" stroke="{col}" stroke-width="{lw}" stroke-linecap="round" stroke-linejoin="round" opacity="{op}"/>')
    def out(s): return ''.join(s.items)

def limb(pts,ws):
    """smooth tapered outline around a polyline with widths"""
    n=len(pts); L=[];R=[]
    for i,(x,y) in enumerate(pts):
        if i==0: dx,dy=pts[1][0]-x,pts[1][1]-y
        elif i==n-1: dx,dy=x-pts[i-1][0],y-pts[i-1][1]
        else: dx,dy=pts[i+1][0]-pts[i-1][0],pts[i+1][1]-pts[i-1][1]
        l=math.hypot(dx,dy) or 1; nx,ny=-dy/l,dx/l
        L.append((x+nx*ws[i]/2,y+ny*ws[i]/2)); R.append((x-nx*ws[i]/2,y-ny*ws[i]/2))
    def smooth(P):
        d=''
        for i in range(len(P)-1):
            p0=P[max(i-1,0)];p1=P[i];p2=P[i+1];p3=P[min(i+2,len(P)-1)]
            c1=(p1[0]+(p2[0]-p0[0])/6,p1[1]+(p2[1]-p0[1])/6); c2=(p2[0]-(p3[0]-p1[0])/6,p2[1]-(p3[1]-p1[1])/6)
            d+=f' C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
        return d
    d=f'M{L[0][0]:.1f} {L[0][1]:.1f}'+smooth(L)
    r1=ws[-1]/2; d+=f' A{r1:.1f} {r1:.1f} 0 0 0 {R[-1][0]:.1f} {R[-1][1]:.1f}'
    Rr=R[::-1]; d+=smooth(Rr)
    r0=ws[0]/2; d+=f' A{r0:.1f} {r0:.1f} 0 0 0 {L[0][0]:.1f} {L[0][1]:.1f}Z'
    return d
def scallop(cx,cy,rx,ry,a0,a1,n,r):
    """scalloped (curly) edge along an ellipse from angle a0 to a1 (degrees, clockwise from +x, y down)"""
    pts=[]
    for i in range(n+1):
        a=math.radians(a0+(a1-a0)*i/n); pts.append((cx+rx*math.cos(a),cy+ry*math.sin(a)))
    d=f'M{pts[0][0]:.1f} {pts[0][1]:.1f}'
    for p in pts[1:]: d+=f' A{r} {r} 0 0 1 {p[0]:.1f} {p[1]:.1f}'
    return d
