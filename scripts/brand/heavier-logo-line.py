"""Usage: python3 scripts/brand/heavier-logo-line.py <original-master.png> <out.png> 11
Heavier 'IT solutions' line for the PriFab logo master.
Each glyph keeps its exact shape and is grown evenly by R px (a heavier weight).
Glyphs are re-spaced so the gaps between them stay as in the original, then the
line is scaled uniformly to its original width, so it still ends flush with
'PriFab' above it. The PF symbol and 'PriFab' are untouched."""
import sys
from PIL import Image; import numpy as np
from scipy.ndimage import distance_transform_edt, label, find_objects
src, dst, R = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = np.array(Image.open(src))
H, W = im.shape[:2]
y0, x0 = 520, 1520
reg = im[y0:, x0:].astype(np.float64)
a = reg[..., 3] / 255.0
inside = a >= 0.5
color = reg[inside][:, :3].mean(0)
lab, n = label(inside)
boxes = find_objects(lab)
# group components whose x ranges overlap (i + its dot)
comps = sorted(range(n), key=lambda k: boxes[k][1].start)
groups = []
for k in comps:
    s, e = boxes[k][1].start, boxes[k][1].stop
    if groups and s < groups[-1][2]:
        groups[-1][0].append(k + 1); groups[-1][2] = max(groups[-1][2], e)
    else:
        groups.append([[k + 1], s, e])
rh, rw = a.shape
P = R + 2
big = np.zeros((rh + 2 * P, rw + 2 * R * len(groups) + 2 * P))
for i, (ks, s, e) in enumerate(groups):
    m = np.isin(lab, ks)
    # keep the anti-aliased edge of this glyph only
    ga = np.where(np.isin(lab, ks) | (distance_transform_edt(~m) <= 1.5), a, 0)
    d = distance_transform_edt(~m)
    na = np.maximum(np.clip(R + 0.5 - d, 0, 1), ga)
    na[:, :max(s - R - 2, 0)] = 0; na[:, e + R + 2:] = 0
    off = R + 2 * R * i
    big[P:P + rh, P + off:P + off + rw] = np.maximum(big[P:P + rh, P + off:P + off + rw], na)
ys, xs = np.where(big > 0)
crop = big[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
oys, oxs = np.where(a > 0)
ow, oh = oxs.max() - oxs.min() + 1, oys.max() - oys.min() + 1
scale = ow / crop.shape[1]
nw, nh = ow, int(round(crop.shape[0] * scale))
small = np.array(Image.fromarray((crop * 255).astype(np.uint8), 'L').resize((nw, nh), Image.LANCZOS)).astype(np.float64)
newa = np.zeros_like(a)
cy = (oys.min() + oys.max()) / 2
top = int(round(cy - nh / 2))
newa[top:top + nh, oxs.min():oxs.min() + nw] = small / 255
out = im.copy()
r2 = out[y0:, x0:]
r2[..., 3] = np.round(newa * 255).astype(np.uint8)
r2[..., :3] = np.where(newa[..., None] > 0, np.round(color).astype(np.uint8), 0)
out[y0:, x0:] = r2
Image.fromarray(out, 'RGBA').save(dst, optimize=True)
print(dst, out.shape, 'groups', len(groups), 'scale %.3f' % scale, 'stroke ~%.0f px (was ~26)' % ((26 + 2 * R) * scale))
