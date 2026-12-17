"""Colour-correct only (no generative edits): saturation, white balance, contrast.
Usage: python3 scripts/grade.py SRC OUT_BASE [grade|keep]  -> OUT_BASE-{800,1600}.webp"""
import sys
from PIL import Image, ImageEnhance
src, base, mode = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(src).convert('RGB')
if mode == 'grade':
    im = ImageEnhance.Color(im).enhance(0.84)           # slightly reduced saturation
    r, g, b = im.split()                                  # subtle warm, neutral white balance
    r = r.point(lambda v: min(255, round(v * 1.015)))
    b = b.point(lambda v: round(v * 0.975))
    im = Image.merge('RGB', (r, g, b))
    im = ImageEnhance.Contrast(im).enhance(0.97)          # balanced, softer contrast
for w in (800, 1600):
    out = im if im.width <= w else im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    out.save(f'{base}-{w}.webp', 'WEBP', quality=86, method=6)
    print(f'{base}-{w}.webp', out.size)
