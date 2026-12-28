import sys
OUT=sys.argv[1];S=sys.argv[2]
info=[("v1-pixel-d","Version 1","Pixel D","A tidier take on the current mark. Fewer, larger squares, and the same broken corner as the photo window in the hero. The lettering sits on the same square grid."),
("v2-two-plus-one","Version 2","Two plus one","A D cut into three. Two charcoal bars are the two years in Dhaka; the crimson curve is the UK year that completes the shape."),
("v3-step-d","Version 3","Step D","The symbol is the first letter. A staircase climbs inside the D to one crimson square at the top, repeated as the dot on the last I."),
("v4-lowercase","Version 4","Lowercase diti","The friendliest version. Soft curves, with the two dots as crimson squares, so the name itself carries the pixel."),
("v5-forward-d","Version 5","Forward D","The D has an arrow cut into it, pointing ahead: study in Dhaka, move on to the UK. The letters have sharp, angled corners."),
("v6-three-tracks","Version 6","Three tracks","Three lines run side by side round the shape of a D, one for each year, with crimson at the centre. Light, single-line lettering."),
("v7-four-tiles","Version 7","Four tiles","Each letter has its own tile. The tiles sit in a row or stack into a square, which suits signs, social media and merchandise."),
("v8-data-lines","Version 8","Data lines","A D built from five lines of data, with the middle one in crimson. Tall, narrow lettering keeps it compact."),
("v9-shield","Version 9","Pixel shield","A traditional university shield with stepped, pixel edges. The serif letters match the headings on the website."),
("v10-code-d","Version 10","Code D","A square bracket and a round bracket make the D. The crimson square between them is the cursor on a coding screen.")]
css="""*{box-sizing:border-box;margin:0}body{font:400 16px/1.5 Sora,system-ui,sans-serif;color:#1B1517;background:#fff}
main{max-width:1280px;margin:auto;padding:56px 32px}h1{font-size:34px;letter-spacing:-.02em}.lead{color:#555C68;max-width:640px;margin:10px 0 48px}
section{border-top:2px solid #1B1517;padding:28px 0 64px}.h{display:flex;gap:40px;align-items:baseline;margin-bottom:24px}.h h2{font-size:24px;white-space:nowrap}.h p{color:#555C68;max-width:680px}
.g{display:grid;grid-template-columns:repeat(12,1fr);gap:12px}.c{background:#F5F6F8;display:flex;align-items:center;justify-content:center;gap:36px;padding:28px;min-height:190px;position:relative}
.c img{display:block;max-width:100%}.k{background:#1B1517}.r{background:#B0122E}.s6{grid-column:span 6}.s4{grid-column:span 4}.s3{grid-column:span 3}.s12{grid-column:span 12}
.bar{background:#0F0B0C;color:#fff;padding:0;justify-content:flex-start;min-height:84px;height:84px;font-weight:600;font-size:17px;gap:44px}.bar .w{background:#fff;height:84px;display:flex;align-items:center;padding:0 32px 0 28px}.bar b{margin-left:auto;background:#B0122E;height:84px;display:flex;align-items:center;padding:0 36px}
@media(max-width:800px){.s6,.s4,.s3{grid-column:span 12}.h{display:block}.bar span{display:none}}"""
big=lambda n:n.split("-")[0] not in("v3","v4","v7","v10")
h=f"<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content='width=device-width'><title>DITI logo versions</title><link rel=stylesheet href='https://fonts.googleapis.com/css2?family=Sora:wght@400;600;700&display=swap'><style>{css}</style><main><h1>DITI logo versions</h1><p class=lead>Ten directions in charcoal and crimson. Each is shown as the full logo, on dark, short, stacked, as an app icon, at small sizes and in the website header.</p>"
for n,v,t,d in info:
    i=lambda f,H:f"<img src='{n}/{f}.svg' style='height:{H}px' alt='{t}, {f}'>"
    H=88 if big(n) else 62
    h+=f"<section id={n.split('-')[0]}><div class=h><h2>{v}: {t}</h2><p>{d}</p></div><div class=g><div class='c s6'>{i('horizontal',H)}</div><div class='c k s6'>{i('horizontal-reversed',H)}</div><div class='c s3'>{i('compact',64)}</div><div class='c s3'>{i('stacked',130)}</div><div class='c s3'>{i('app-icon',96)}{i('app-icon-crimson',96)}</div><div class='c s3'>{i('mark',48)}{i('mark',32)}{i('mark',20)}{i('app-icon',16)}</div><div class='c bar s12'><div class=w>{i('horizontal',56 if big(n) else 38)}</div><span>Study</span><span>Programmes</span><span>Fees</span><span>Campus</span><b>Apply now</b></div></div></section>"
# build the logos into the page so it works in any viewer
import re,base64
h=re.sub(r"src='([^']+\.svg)'",lambda m:"src='data:image/svg+xml;base64,"+base64.b64encode(open(OUT+"/"+m[1],"rb").read()).decode()+"'",h)
open(OUT+"/index.html","w").write(h+"</main></html>")
