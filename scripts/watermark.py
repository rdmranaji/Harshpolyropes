"""Watermark product photos with the Harsh Poly Ropes logo.

Originals (never published) live in assets/originals/. Run this after adding a
photo there; it writes the watermarked copy into public/products/.
  - a clear logo in the bottom-right corner (white plate so it reads on any photo)
  - a faint, diagonal repeated logo across the whole image, so the corner mark
    can't simply be cropped off
"""
import glob, os
from PIL import Image, ImageEnhance

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, OUT = os.path.join(ROOT, 'assets/originals'), os.path.join(ROOT, 'public/products')
LOGO = Image.open(os.path.join(ROOT, 'public/brand/logo.png')).convert('RGBA')

def faded(im, alpha):
    im = im.copy(); a = im.getchannel('A'); im.putalpha(ImageEnhance.Brightness(a).enhance(alpha)); return im

def mark(path):
    im = Image.open(path).convert('RGBA'); W, H = im.size; S = min(W, H)
    # 1) faint repeated diagonal pattern
    tw = int(S * 0.26); tile = faded(LOGO.resize((tw, int(tw * LOGO.height / LOGO.width)), Image.LANCZOS), 0.10)
    tile = tile.rotate(28, expand=True, resample=Image.BICUBIC)
    layer = Image.new('RGBA', (W, H), (0, 0, 0, 0))
    sx, sy = int(tile.width * 1.55), int(tile.height * 1.9)
    for row, y in enumerate(range(-tile.height, H + tile.height, sy)):
        for x in range(-tile.width + (row % 2) * sx // 2, W + tile.width, sx):
            layer.alpha_composite(tile, (x, y))
    im = Image.alpha_composite(im, layer)
    # 2) clear corner logo on a soft white plate
    cw = int(W * 0.22) if W / H < 1.6 else int(W * 0.17)
    cw = max(cw, 180); ch = int(cw * LOGO.height / LOGO.width)
    corner = faded(LOGO.resize((cw, ch), Image.LANCZOS), 0.9)
    pad = int(ch * 0.18); m = int(S * 0.03)
    plate = Image.new('RGBA', (cw + 2 * pad, ch + 2 * pad), (255, 255, 255, 150))
    px, py = W - plate.width - m, H - plate.height - m
    im.alpha_composite(plate, (px, py)); im.alpha_composite(corner, (px + pad, py + pad))
    return im.convert('RGB')

if __name__ == '__main__':
    for f in sorted(glob.glob(os.path.join(SRC, '*.jpg'))):
        mark(f).save(os.path.join(OUT, os.path.basename(f)), quality=86)
        print('watermarked', os.path.basename(f))
