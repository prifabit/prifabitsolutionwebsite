"""Trace the PriFab logo master into an SVG (full logo: PF symbol + wordmark).
Usage: python3 vectorize.py <master.png> <out.svg> <text-hex> [--dark]"""
import sys, time
from PIL import Image; import numpy as np
import potrace
src, dst, text_hex = sys.argv[1], sys.argv[2], sys.argv[3]
im = np.array(Image.open(src)).astype(float)
H, W = im.shape[:2]
A = im[..., 3]
SPLIT = 1500

def trace(mask):
    bm = potrace.Bitmap(~mask)  # potracer inverts: False = ink
    plist = bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)
    parts = []
    for curve in plist:
        s = curve.start_point
        d = [f"M{s.x:.1f} {s.y:.1f}"]
        for seg in curve.segments:
            if seg.is_corner:
                d.append(f"L{seg.c.x:.1f} {seg.c.y:.1f}L{seg.end_point.x:.1f} {seg.end_point.y:.1f}")
            else:
                d.append(f"C{seg.c1.x:.1f} {seg.c1.y:.1f} {seg.c2.x:.1f} {seg.c2.y:.1f} {seg.end_point.x:.1f} {seg.end_point.y:.1f}")
        d.append("Z")
        parts.append("".join(d))
    return "".join(parts)

mark = np.zeros((H, W), bool); mark[:, :SPLIT] = A[:, :SPLIT] >= 128
text = np.zeros((H, W), bool); text[:, SPLIT:] = A[:, SPLIT:] >= 128
t = time.time()
pm, pt = trace(mark), trace(text)
# gradient stops for the PF symbol, sampled from the artwork's columns
xs = np.where(A[:, :SPLIT].max(0) == 255)[0]
x0, x1 = xs.min(), xs.max()
stops = []
for f in np.linspace(0, 1, 9):
    x = int(round(x0 + f * (x1 - x0)))
    lo, hi = max(x - 6, x0), min(x + 7, x1 + 1)
    sel = A[:, lo:hi] == 255
    c = im[:, lo:hi, :3][sel].mean(0)
    stops.append(f'<stop offset="{f:.3f}" stop-color="#{int(round(c[0])):02x}{int(round(c[1])):02x}{int(round(c[2])):02x}"/>')
P = 24  # clear-space margin on every side, so no edge of the PF symbol touches the image edge
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-P} {-P} {W + 2 * P} {H + 2 * P}" width="{W + 2 * P}" height="{H + 2 * P}" role="img" aria-label="PriFab IT Solutions">'
       f'<title>PriFab IT Solutions</title>'
       f'<defs><linearGradient id="pf" gradientUnits="userSpaceOnUse" x1="{x0}" y1="0" x2="{x1}" y2="0">{"".join(stops)}</linearGradient></defs>'
       f'<path fill="url(#pf)" d="{pm}"/><path fill="{text_hex}" d="{pt}"/></svg>\n')
open(dst, "w").write(svg)
print(dst, len(svg) // 1024, "KB", "%.0fs" % (time.time() - t))
