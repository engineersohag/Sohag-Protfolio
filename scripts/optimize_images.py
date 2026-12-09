"""Generate optimised WebP copies of large images plus the Open Graph image.

Originals are never modified. Run from the repo root:  python scripts/optimize_images.py
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageOps

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

def to_webp(src: Path, dest: Path, max_width: int, quality: int = 78) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    with Image.open(src) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        if im.width > max_width:
            im = im.resize((max_width, round(im.height * max_width / im.width)), Image.LANCZOS)
        im.save(dest, "WEBP", quality=quality, method=6)
    print(f"{src.relative_to(ROOT)} ({src.stat().st_size//1024} KB) -> {dest.relative_to(ROOT)} ({dest.stat().st_size//1024} KB)")

for png in sorted((PUBLIC / "project").glob("*.png")):
    to_webp(png, PUBLIC / "project" / "optimized" / f"{png.stem}.webp", 1200)

to_webp(PUBLIC / "sohag.jpg", PUBLIC / "sohag.webp", 720, 82)

def font(names, size):
    for name in names:
        p = Path("C:/Windows/Fonts") / name
        if p.exists():
            return ImageFont.truetype(str(p), size)
    return ImageFont.load_default()

W, H = 1200, 630
og = Image.new("RGB", (W, H), "#0b1220")
d = ImageDraw.Draw(og)
for x in range(0, W, 56):
    d.line([(x, 0), (x, H)], fill="#121b2c")
for y in range(0, H, 56):
    d.line([(0, y), (W, y)], fill="#121b2c")
d.rectangle([72, 96, 72 + 48, 100], fill="#16db65")
d.text((132, 84), "BUSINESS GROWTH & TECHNOLOGY CONSULTANT", font=font(["seguisb.ttf", "segoeuib.ttf", "arialbd.ttf"], 22), fill="#16db65")
d.text((72, 140), "Sohag Hosen", font=font(["segoeuib.ttf", "arialbd.ttf"], 84), fill="#ffffff")
body = font(["segoeui.ttf", "arial.ttf"], 36)
d.text((72, 260), "Helping businesses grow through", font=body, fill="#cbd5e1")
d.text((72, 306), "smart digital solutions.", font=body, fill="#cbd5e1")
small = font(["segoeui.ttf", "arial.ttf"], 24)
d.text((72, 520), "Websites  ·  AI Solutions  ·  Workflow Automation", font=small, fill="#94a3b8")
with Image.open(PUBLIC / "sohag.jpg") as photo:
    photo = ImageOps.fit(ImageOps.exif_transpose(photo).convert("RGB"), (340, 340), Image.LANCZOS)
    mask = Image.new("L", (340, 340), 0)
    ImageDraw.Draw(mask).ellipse([0, 0, 340, 340], fill=255)
    d.ellipse([786 - 6, 145 - 6, 786 + 346, 145 + 346], fill="#16db65")
    og.paste(photo, (786, 145), mask)
og.save(PUBLIC / "og-image.jpg", "JPEG", quality=86, optimize=True, progressive=True)
print("public/og-image.jpg", (PUBLIC / "og-image.jpg").stat().st_size // 1024, "KB")
