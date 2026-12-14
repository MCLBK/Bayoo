"""Génère l'image Open Graph par défaut (public/og/default.jpg, 1200x630).
Usage : python scripts/make_og.py <chemin vers BigShoulders[opsz,wght].ttf>"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
font_path = sys.argv[1]
W, H = 1200, 630
INK, BONE, LATERITE = (10, 10, 11), (237, 232, 223), (212, 86, 42)

canvas = Image.new("RGB", (W, H), INK)
photo = Image.open(ROOT / "public/media/photos/femua-bras-leve-1280.webp").convert("L")
photo = ImageOps.fit(photo, (760, H), centering=(0.55, 0.3))
photo = ImageOps.autocontrast(photo, cutoff=1).convert("RGB")
mask = Image.linear_gradient("L").rotate(90).resize((760, H))  # transparent à gauche → opaque à droite
mask = mask.point(lambda v: min(255, int(v * 1.6)))
canvas.paste(photo, (W - 760, 0), mask)

def font(size, weight):
    f = ImageFont.truetype(font_path, size)
    try:
        f.set_variation_by_axes([weight, min(size, 72)])
    except Exception:
        pass
    return f

d = ImageDraw.Draw(canvas)
d.text((64, 60), "THE EXPERIENCE", font=font(26, 700), fill=LATERITE)
d.text((56, 170), "DIDI B", font=font(250, 900), fill=BONE)
d.text((64, 470), "De Kiff No Beat à SHOGUN IN LAGOS", font=font(40, 700), fill=BONE)
d.rectangle([64, 540, 184, 546], fill=LATERITE)
d.text((64, 560), "Photo : BorisAhonon · CC BY-SA 4.0", font=font(20, 600), fill=(150, 147, 140))
canvas.save(ROOT / "public/og/default.jpg", quality=86)
print("ok")
