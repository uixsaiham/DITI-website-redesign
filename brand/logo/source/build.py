import os,sys,re
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
S,OUT=sys.argv[1],sys.argv[2]
INK,RED,LIGHT,WHITE="#1B1517","#B0122E","#FF8088","#FFFFFF"
fonts={}
def font(w):
    if w not in fonts: fonts[w]=instantiateVariableFont(TTFont(S+"/font/Sora.ttf"),{"wght":w})
    return fonts[w]
def text(t,x,y,size,w=600,track=0):
    f=font(w);gs=f.getGlyphSet();cm=f.getBestCmap();k=size/1000;d=""
    for c in t:
        g=gs[cm[ord(c)]];p=SVGPathPen(gs,lambda v:f"{v:.2f}".rstrip("0").rstrip("."))
        g.draw(TransformPen(p,(k,0,0,-k,x,y)));d+=p.getCommands();x+=g.width*k+track
    return d,x-track
# shapes: list of (role, path) in unit space; role a=ink b=accent
def R(x,y,w,h): return f"M{x:g} {y:g}h{w:g}v{h:g}h{-w:g}z"
def grid(rows,ox=0,oy=0):
    o={"a":"","b":""}
    for y,r in enumerate(rows):
        for m in re.finditer("#+|b+",r): o["a" if m[0][0]=="#" else "b"]+=R(ox+m.start(),oy+y,len(m[0]),1)
    return [(k,v) for k,v in o.items() if v]
def move(sh,x,y,k): return [(r,d,(x+t[0]*k,y+t[1]*k,t[2]*k) if t else (x,y,k)) for r,d,t in [(s+(None,))[:3] for s in sh]]

# ---- V1 Pixel D: tidy evolution of the hero mark
m1=grid(["#..b.#####..","...########.",".b.#########","...###...###","...###...###","...###...###","bb.###...###","bb.#########","bb.########.","bb.#######.."])
D1=["######.","#######","##...##","##...##","##...##","##...##","#######","######."]
def w1():
    s=grid(D1)+grid(["##"]*8,9)+grid(["######"]*2+["..##.."]*6,13)
    return s+[("b",R(21,0,2,2)+R(21,3,2,5))],23,8
# ---- V2 Two plus one: two years + one year, sliced D
def bowl(x,h): r=h/2;return f"M{x:g} 0a{r:g} {r:g} 0 0 1 0 {h:g}z"
m2=[("a",R(0,4,2.6,8)+R(3.4,2,2.6,10)),("b",f"M6.8 0h.8a6 6 0 0 1 0 12h-.8z")]
def w2():
    d="M0 0h4a6 6 0 0 1 0 12h-4zM2.8 2.7v6.6h1.2a3.3 3.3 0 0 0 0-6.6z"
    return [("a",d),("a",R(12,0,2.8,12)),("a","M16.6 0h10.4v2.7h-3.8v9.3h-2.8v-9.3h-3.8z"),("b",R(28.8,0,2.8,12))],31.6,12
# ---- V3 Step D: staircase cut out of the D, symbol is the first letter
m3=[("b",R(7,2.8,2.2,2.4)),("a","M0 0h9v1h2v2h1v6h-1v2h-2v1h-9zM3 3v6h2v-2h2v-2h2v-2z")]
def w3():
    return m3+[("a",R(13.4,0,3.2,12)),("a","M18 0h10.4v3.2h-3.6v8.8h-3.2v-8.8h-3.6z"),("b",R(29.8,0,3.2,3.2)),("a",R(29.8,4.2,3.2,7.8))],33,12
# ---- V4 lowercase diti
dd="M8.6 4.2v7.8h-4.7a3.9 3.9 0 0 1 0-7.8zM5.9 6.7h-1.9a1.4 1.4 0 0 0 0 2.8h1.9z"
d4="M4.2 4h2v0H8.9V12H4.2A4 4 0 0 1 4.2 4zM4.4 6.5a1.5 1.5 0 0 0 0 3h1.8v-3z"
m4=[("a",d4+R(6.2,0,2.7,4)+R(10.5,4,2.7,8)),("b",R(10.5,.2,2.7,2.7))]
def w4():
    t="M14.6 1.4h2.7v2.6h2.2v2.4h-2.2v2.2a.9 .9 0 0 0 .9.9h1.3v2.5h-1.9a3 3 0 0 1-3-3z"
    return [("a",d4+R(6.2,0,2.7,4)),("a",R(10.5,4,2.7,8)),("b",R(10.5,.2,2.7,2.7)),("a",t),("a",R(20.9,4,2.7,8)),("b",R(20.9,.2,2.7,2.7))],23.6,12

RING="M0 0h{w}a6 6 0 0 1 0 12h-{w}zM{t} {t}v{i}h{q}a{r} {r} 0 0 0 0-{i}z"
def T(x,w,t): return R(x,0,w,t)+R(x+(w-t)/2,t,t,12-t)
# ---- V5 Forward D
m5=[("a","M0 0h6a6 6 0 0 1 0 12h-6l4.2-6z"),("b","M0 2.6l2.4 3.4l-2.4 3.4z")]
def w5():
    d="M0 0h6.4l3.6 3.6v4.8l-3.6 3.6h-6.4zM2.8 2.7v6.6h2.5l1.9-1.9v-2.8l-1.9-1.9z"
    return [("a",d),("a",R(11.8,0,2.8,12)),("a",T(16.2,10.4,2.7)),("b","M28.2 2.4l2.8-2.4v12h-2.8z")],31,12
# ---- V6 Three tracks
def arc(r,t,L=5.6): i=r-t;return f"M0 {6-r:g}h{L}a{r:g} {r:g} 0 0 1 0 {2*r:g}h-{L}v-{t:g}h{L}a{i:g} {i:g} 0 0 0 0-{2*i:g}h-{L}z"
m6=[("a",arc(6,1.6)+arc(3.4,1.6)),("b","M0 5.2h5.6a.8 .8 0 0 1 0 1.6h-5.6z")]
def w6():
    return [("a",RING.format(w=4,t=1.7,i=8.6,q=2.3,r=4.3)),("a",R(12.2,0,1.7,12)),("a",T(16.1,9.6,1.7)),("b",R(27.9,0,1.7,12))],29.6,12
# ---- V7 Four tiles
def tile(k,x,y,c): return (c,R(x,y,12,12)+{"D":f"M{x+3.4:g} {y+2.6:g}h2a3.4 3.4 0 0 1 0 6.8h-2z","I":R(x+4.7,y+2.6,2.6,6.8),"T":R(x+2.6,y+2.6,6.8,2.4)+R(x+4.8,y+5,2.4,4.4)}[k])
m7=[tile("D",0,0,"a"),tile("I",13,0,"a"),tile("T",0,13,"a"),tile("I",13,13,"b")]
def w7(): return [tile(k,i*13,0,"b" if i==3 else "a") for i,k in enumerate("DITI")],51,12
# ---- V8 Data lines
def line(y,h=1.7):
    e=lambda v:5.6+(36-(6-v)**2)**.5
    return f"M0 {y:.3f}H{e(y):.3f}A6 6 0 0 1 {e(y+h):.3f} {y+h:.3f}H0z"
m8=[("b" if i==2 else "a",line(min(i*2.575,10.3))) for i in range(5)]
def w8():
    d="M0 0h3.6a4 4 0 0 1 4 4v4a4 4 0 0 1-4 4h-3.6zM2.5 2.4v7.2h1a1.6 1.6 0 0 0 1.6-1.6v-4a1.6 1.6 0 0 0-1.6-1.6z"
    return [("a",d),("a",R(9.3,0,2.5,12)),("a",T(13.1,7.7,2.4)),("b",R(22.1,0,2.5,12))],24.6,12
# ---- V9 Shield, serif letters
m9=[("a","M0 0h11v8h-1v2h-1v1h-1v1h-1v1h-3v-1h-1v-1h-1v-1h-1v-2h-1zM3 2v7h3v-1h1v-1h1v-3h-1v-1h-1v-1z"),("b",R(4.6,4.6,1.8,1.8))]
def w9():
    f=TTFont(S+"/font/News.ttf");f=instantiateVariableFont(f,{"wght":700,"opsz":28});fonts["n"]=f
    k=11/f["OS/2"].sCapHeight*f["head"].unitsPerEm;u=1000/f["head"].unitsPerEm
    a,e=text("DIT",0,12,k*u,"n",.5);b,e2=text("I",e+.5,12,k*u,"n");return [("a",a),("b",b)],e2,12
# ---- V10 Code D: a square bracket and a round one
m10=[("a","M0 0h4v2.6h-1.4v6.8h1.4v2.6h-4z"),("a","M5.4 0h1a6 6 0 0 1 0 12h-1v-2.6h1a3.4 3.4 0 0 0 0-6.8h-1z"),("b",R(4.5,4.7,2.6,2.6))]
def w10(): return m10+[("a",R(14,0,2.6,12)),("a",T(18.2,9.8,2.6)),("b",R(29.8,0,2.6,12))],32.4,12
V={"v1-pixel-d":(m1,12,10,w1),"v2-two-plus-one":(m2,13.6,12,w2),"v3-step-d":(m3,12,12,w3),"v4-lowercase":(m4,13.2,12,w4),"v5-forward-d":(m5,12,12,w5),"v6-three-tracks":(m6,11.6,12,w6),"v7-four-tiles":(m7,25,25,w7),"v8-data-lines":(m8,11.6,12,w8),"v9-shield":(m9,11,13,w9),"v10-code-d":(m10,12.4,12,w10)}
L1,L2="Dhaka Institute of","Technology & Innovation"
def svg(sh,w,h,ink,acc,bg=None,crisp=False,pad=0):
    b="".join(f'<path fill="{ink if r=="a" else acc}" fill-rule="{"nonzero" if "Q" in d or "C" in d else "evenodd"}" d="{d}"'+(f' transform="translate({t[0]:.3f} {t[1]:.3f}) scale({t[2]:.4f})"' if t else "")+"/>" for r,d,t in sh)
    bgp=f'<path fill="{bg}" d="M0 0h{w:g}v{h:g}h-{w:g}z"/>' if bg else ""
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w:.2f} {h:.2f}" role="img"><title>DITI – Dhaka Institute of Technology &amp; Innovation</title>{bgp}{b}</svg>\n'
def build(name):
    m,mw,mh,wf=V[name];ws,ww,wh=wf();k=120/mh;joined=name.split("-")[0] in("v3","v4","v7","v10");out={}
    if joined:
        H=120;kw=(76 if name[1]=="7" else H)/wh;base=move(ws,0,(H-wh*kw)/2,kw);x=ww*kw;compact=(base,x,H)
        tx=x+30;fs=33
        a,e1=text(L1,tx,46.5,fs,600);b,e2=text(L2,tx,91.5,fs,600)
        # rule between word and name
        horiz=(base+[("a",a,None),("a",b,None)],max(e1,e2),H)
    else:
        kw=60/wh;x0=mw*k+26
        compact=(move(m,0,0,k)+move(ws,x0,(120-84)/2,84/wh),x0+ww*84/wh,120)
        a,e1=text(L1,x0,89,20.5,600);b,e2=text(L2,x0,115,20.5,600)
        horiz=(move(m,0,0,k)+move(ws,x0,0,kw)+[("a",a,None),("a",b,None)],max(e1,e2),120)
    # stacked
    _,e=text(L1+" "+L2,0,0,15,600);W=max(e,0)
    if joined: k2=W*.62/ww;st=move(ws,(W-ww*k2)/2,0,k2);y=wh*k2
    else:
        km=130/mh;k2=64/wh;st=move(m,(W-mw*km)/2,0,km)+move(ws,(W-ww*k2)/2,156,k2);y=220
    d,_=text(L1+" "+L2,0,y+34,15,600);stack=(st+[("a",d,None)],W,y+39)
    q=100;ki=min(60/mw,60/mh);icon=(move(m,(q-mw*ki)/2,(q-mh*ki)/2,ki),q,q)
    mark=(move(m,0,0,k),mw*k,120)
    os.makedirs(f"{OUT}/{name}",exist_ok=True)
    def wr(n,l,*c,**kk): open(f"{OUT}/{name}/{n}.svg","w").write(svg(*l,*c,**kk))
    for n,l in(("horizontal",horiz),("compact",compact),("stacked",stack),("mark",mark)):
        wr(n,l,INK,RED);wr(n+"-reversed",l,WHITE,LIGHT)
    wr("mono-black",horiz,INK,INK);wr("mono-white",horiz,WHITE,WHITE)
    wr("app-icon",icon,WHITE,LIGHT,bg=INK);wr("app-icon-crimson",icon,WHITE,WHITE,bg=RED)
# ---- Chosen logo: the existing mark with the version 3 lettering and name beside it
mF=grid([
  "..#...#####..",
  "#...b#######.",
  "..b..##..####",
  ".#.b.##....##",
  ".....##....##",
  "...b.##..b.##",
  "..bb.##.bb.##",
  "..bb.##.bb.##",
  "#.bb.##.bb.##",
  "#.bb.##.bb###",
  "#.bb.#######.",
  "#.bb.######..",
])
def final():
    n="final-logo";o=f"{OUT}/{n}";os.makedirs(o,exist_ok=True);ws,ww,wh=w3()
    m=lambda x,y,h:move(mF,x,y,h/12)
    def L(x,y,fs,gap):
        a,e1=text(L1,x,y,fs,600);b,e2=text(L2,x,y+gap,fs,600);return [("a",a,None),("a",b,None)],max(e1,e2)
    short=m(0,0,120)+move(ws,158,24,6);x=158+198
    nm,e=L(x+28,53,25.5,34);horiz=(short+nm,e,120)
    nm,e=L(158,90,21.5,26);com=(m(0,0,120)+move(ws,158,0,4.67)+nm,e,122)
    one,w=text(L1+" "+L2,0,274,15,600);st=(move(mF,(w-151.7)/2,0,140/12)+move(ws,(w-198)/2,168,6)+[("a",one,None)],w,279)
    ic=(move(mF,17.5,20,5),100,100)
    for f,l in(("horizontal",com),("one-line",horiz),("stacked",st),("compact",(short,x,120)),("mark",(m(0,0,120),130,120))):
        for suf,p in(("",(INK,RED)),("-reversed",(WHITE,LIGHT))): open(f"{o}/{f}{suf}.svg","w").write(svg(*l,*p))
    open(o+"/mono-black.svg","w").write(svg(*com,INK,INK));open(o+"/mono-white.svg","w").write(svg(*com,WHITE,WHITE))
    open(o+"/app-icon.svg","w").write(svg(*ic,WHITE,LIGHT,bg=INK));open(o+"/app-icon-crimson.svg","w").write(svg(*ic,WHITE,WHITE,bg=RED))
final()
for n in V: build(n)
