"""Cuts the Power on logo (V) and prints it as shapes for draw.js.
Run: pip install fonttools skia-pathops, then python3 cut.py. Paste the result over powerOn in draw.js."""
from math import hypot, sin, cos, radians
from pathops import Path, op, PathOp
from fontTools.pens.svgPathPen import SVGPathPen
def poly(*p):
    s = Path(); q = s.getPen(); q.moveTo(p[0]); [q.lineTo(v) for v in p[1:]]; q.closePath(); return s
def rect(x, y, w, h): return poly((x, y), (x + w, y), (x + w, y + h), (x, y + h))
def disc(x, y, r):
    s = Path(); q = s.getPen(); k = r * .55228; q.moveTo((x + r, y))
    for a, b, c in [((x+r,y+k),(x+k,y+r),(x,y+r)), ((x-k,y+r),(x-r,y+k),(x-r,y)), ((x-r,y-k),(x-k,y-r),(x,y-r)), ((x+k,y-r),(x+r,y-k),(x+r,y))]: q.curveTo(a, b, c)
    q.closePath(); return s
def add(*s):
    o = s[0]
    for v in s[1:]: o = op(o, v, PathOp.UNION)
    return o
sub = lambda a, b: op(a, b, PathOp.DIFFERENCE)
both = lambda a, b: op(a, b, PathOp.INTERSECTION)
def D(L, y=0, h=12, x=0): r = h / 2; return add(rect(x, y, L - x, h), both(disc(L, y + r, r), rect(L, y, r, h)))
def line(w, *p):
    o = []
    for (a, b), (c, d) in zip(p, p[1:]):
        l = hypot(c - a, d - b); u, v = -(d - b) / l * w / 2, (c - a) / l * w / 2
        o += [poly((a + u, b + v), (c + u, d + v), (c - u, d - v), (a - u, b - v)), disc(c, d, w / 2)]
    return add(*o)
def out(s):
    s = Path(s); s.convertConicsToQuads(); p = SVGPathPen(None, lambda v: f"{v:.3f}".rstrip("0").rstrip(".")); s.draw(p); return p.getCommands()
R = {}
def mark(name, w, a, b, hidden): R[name] = f'const {name}=flat({w},"{out(a)}","{out(b)}","{out(hidden)}");'
def cut(name, w, L, holes, accent): d = D(L); mark(name, w, sub(d, holes), accent, both(d, holes))
# V: the power symbol. A line and a ring are 1 and 0
bar = rect(4.45, 0, 2.2, 6.6)
ring = sub(sub(D(5.8, 1.2, 10.8), D(5.8, 3.4, 6.4, 2.2)), rect(3.55, 0, 4, 4.5))
mark("powerOn", 11.2, ring, bar, add(ring, bar))
print("\n".join(R.values()))
