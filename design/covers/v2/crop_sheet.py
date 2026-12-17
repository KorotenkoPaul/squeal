#!/usr/bin/env python3
"""Free check: how each cover looks in every place the app cuts it.

  python3 design/covers/v2/crop_sheet.py <image or folder> ... -o sheet.jpg

One row per image, with a letter (A, B, C...) for the owner to answer with:
full frame | home slider (wide) | story page (top) | tile (tall) | search (square).
Crops follow web/template.html: object-fit cover, object-position center 35%.
"""
import argparse, pathlib, string
from PIL import Image, ImageDraw, ImageFont

CROPS = [("full", None), ("slider", 361 / 200), ("story page", 393 / 300), ("tile", 1 / 1.22), ("search", 1.0)]
H = 220
FONT = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def crop(img, ratio):
    if ratio is None:
        return img
    w, h = img.size
    if w / h > ratio:   # too wide: cut the sides, keep the middle
        nw = round(h * ratio); x = (w - nw) // 2
        return img.crop((x, 0, x + nw, h))
    nh = round(w / ratio); y = round((h - nh) * 0.35)
    return img.crop((0, y, w, y + nh))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("paths", nargs="+")
    ap.add_argument("-o", "--out", default="crop-sheet.jpg")
    a = ap.parse_args()
    files = []
    for p in map(pathlib.Path, a.paths):
        files += sorted(f for f in p.iterdir() if f.suffix.lower() in (".jpg", ".jpeg", ".png")) if p.is_dir() else [p]
    font, small = ImageFont.truetype(FONT, 44), ImageFont.truetype(FONT, 16)
    rows = []
    for i, f in enumerate(files):
        img = Image.open(f).convert("RGB")
        tiles = [crop(img, r).resize((round(H * (r or img.width / img.height)), H)) for _, r in CROPS]
        row = Image.new("RGB", (70 + sum(t.width + 12 for t in tiles), H + 30), (14, 12, 25))
        d = ImageDraw.Draw(row)
        d.text((14, H // 2 - 22), (string.ascii_uppercase * 2)[i], fill="white", font=font)
        x = 70
        for (name, _), t in zip(CROPS, tiles):
            row.paste(t, (x, 0)); d.text((x, H + 6), name, fill=(170, 170, 190), font=small); x += t.width + 12
        rows.append((row, f.name))
    W = max(r.width for r, _ in rows)
    sheet = Image.new("RGB", (W, sum(r.height + 16 for r, _ in rows)), (14, 12, 25))
    y = 0
    for r, name in rows:
        sheet.paste(r, (0, y)); y += r.height + 16
    sheet.save(a.out, quality=88)
    for i, (_, name) in enumerate(rows):
        print((string.ascii_uppercase * 2)[i], name)
    print("saved", a.out)


if __name__ == "__main__":
    main()
