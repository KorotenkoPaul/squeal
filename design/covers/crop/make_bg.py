"""Tiny blurred, darkened copy of every cover (web/covers/bg/<name>.jpg) used to fill the edges when a cover is
shrunk so its important zone fits (BUGS 172). Run after adding or replacing a cover."""
from pathlib import Path
from PIL import Image, ImageFilter, ImageEnhance
ROOT = Path(__file__).resolve().parents[3]
src, out = ROOT / "web" / "covers", ROOT / "web" / "covers" / "bg"
out.mkdir(exist_ok=True)
for f in sorted(src.glob("*.jpg")):
    im = Image.open(f).convert("RGB"); im.thumbnail((96, 96))
    im = im.filter(ImageFilter.GaussianBlur(4)); im = ImageEnhance.Brightness(im).enhance(.8)
    im.save(out / f.name, quality=70)
print(len(list(out.glob("*.jpg"))), "backgrounds")
