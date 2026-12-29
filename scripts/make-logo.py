"""Make web logos from the master logo file (white background JPG/PNG).
Usage: python3 scripts/make-logo.py assets/logo-master.jpg  (logo from the client brief)
Writes public/brand/logo.png (original colours, transparent background; used everywhere, on a white plate over dark areas),
public/brand/mark.png and app/icon.png + app/apple-icon.png (the S mark, for browser tabs / phones)."""
import sys
from PIL import Image

src = Image.open(sys.argv[1]).convert("RGB")
W, H = src.size
px = src.load()

# bounding box of non-white ink and the empty column between mark and wordmark
def ink(p): return sum(p) < 690
cols = [0] * W; x0, x1, y0, y1 = W, 0, H, 0
step = max(1, W // 1500)
for y in range(0, H, step):
    for x in range(0, W, step):
        if ink(px[x, y]):
            cols[x] += 1; x0, x1, y0, y1 = min(x0, x), max(x1, x), min(y0, y), max(y1, y)
gap = next(x for x in range(x0 + 20 * step, x1, step) if cols[x] == 0)
pad = int((y1 - y0) * 0.02)
box = (x0 - pad, y0 - pad, x1 + pad, y1 + pad)

def to_alpha(img):
    img = img.convert("RGBA"); d = img.load()
    for y in range(img.height):
        for x in range(img.width):
            r, g, b, _ = d[x, y]
            a = max(255 - r, 255 - g, 255 - b) / 255
            if max(r, g, b) - min(r, g, b) > 90:   # solid brand colour (orange): keep fully opaque
                d[x, y] = (r, g, b, 255); continue
            if a < 0.04: d[x, y] = (0, 0, 0, 0); continue
            f = lambda c: max(0, min(255, round((c - 255 * (1 - a)) / a)))
            d[x, y] = (f(r), f(g), f(b), round(a * 255))
    return img

def fit(img, h):
    return img.resize((round(img.width * h / img.height), h), Image.LANCZOS)

full = to_alpha(fit(src.crop(box), 160))
full.save("public/brand/logo.png", optimize=True)

# light version: dark ink -> white, except the text inside the orange band
light = full.copy(); d = light.load(); w, h = light.size
gx = round((gap - box[0]) * h / (box[3] - box[1]))
orange = [(x, y) for y in range(h) for x in range(gx, w)
          if d[x, y][3] > 200 and d[x, y][0] > 200 and 120 < d[x, y][1] < 200 and d[x, y][2] < 90]
bx0, bx1 = min(p[0] for p in orange), max(p[0] for p in orange)
by0, by1 = min(p[1] for p in orange), max(p[1] for p in orange)
for y in range(h):
    for x in range(w):
        r, g, b, a = d[x, y]
        if a and max(r, g, b) - min(r, g, b) < 60 and not (bx0 <= x <= bx1 and by0 <= y <= by1):
            d[x, y] = (255, 255, 255, a)
# (logo-light removed: client wants the original colours everywhere)

# square mark for favicon / app icon
mark = src.crop((box[0], box[1], gap, box[3]))
side = max(mark.size); sq = Image.new("RGB", (side, side), "white"); sq.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2))
to_alpha(sq.resize((256, 256), Image.LANCZOS)).save("public/brand/mark.png", optimize=True)
to_alpha(sq.resize((64, 64), Image.LANCZOS)).save("app/icon.png", optimize=True)
sq.resize((180, 180), Image.LANCZOS).save("app/apple-icon.png", optimize=True)
print("done", full.size, light.size)
