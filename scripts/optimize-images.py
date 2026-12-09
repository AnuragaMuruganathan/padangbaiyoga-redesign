"""Build web-ready WebP images from assets-original/ (run with: python scripts/optimize-images.py)."""
import json, os
from PIL import Image

SRC = "assets-original"
OUT = "public/img"
TILES = "public/tiles"
WIDTHS = [640, 1280, 1920]
Q = 72

PHOTOS = {
    "hero-bay-class": "bg-846442243.jpg",
    "hero-meditation": "poster-image-version-2.jpg",
    "hero-circle": "img-0101-copy.jpg",
    "welcome-class": "20141204-171536-copy.jpg",
    "welcome-floor": "p1090140-copy_big.jpg",
    "teacher-kimberley": "newest-kim-portrait_1_big.png",
    "teacher-sunset": "image2-2.jpg",
    "studio-bale": "bg-1707667720.jpg",
    "studio-dancers": "p1090159-copy_1_big.jpg",
    "studio-wheel": "p1090166-copy-2_big.jpg",
    "studio-fold": "img-0109.jpg",
    "studio-beach": "img-4072.jpg",
    "about-panorama": "p1090116-copy-retouched.jpg",
}
TEXTURES = ["bg-1248842897.jpg", "bg-1617590375.jpg", "bg-1752937368.jpg",
            "bg-499803228.jpg", "bg-88236331.jpg"]

manifest = {}
for name, f in PHOTOS.items():
    im = Image.open(os.path.join(SRC, f))
    alpha = im.mode in ("RGBA", "LA", "P") and name == "teacher-kimberley"
    im = im.convert("RGBA" if alpha else "RGB")
    w0, h0 = im.size
    widths = [w for w in WIDTHS if w < w0] + ([min(w0, WIDTHS[-1])] if w0 >= WIDTHS[0] else [w0])
    widths = sorted(set(widths))
    for w in widths:
        h = round(h0 * w / w0)
        im.resize((w, h), Image.LANCZOS).save(f"{OUT}/{name}-{w}.webp", "WEBP", quality=Q, method=6)
    manifest[name] = {"w": w0 if w0 <= WIDTHS[-1] else WIDTHS[-1],
                      "h": round(h0 * min(w0, WIDTHS[-1]) / w0), "sizes": widths}

# Square tile crops: left and right square of every texture strip.
tiles = []
for i, f in enumerate(TEXTURES):
    im = Image.open(os.path.join(SRC, f)).convert("RGB")
    w, h = im.size
    s = min(h, w // 2)
    for j, box in enumerate([(0, 0, s, s), (w - s, 0, w, s)]):
        n = f"tile-{i}{j}"
        crop = im.crop(box)
        crop.resize((560, 560), Image.LANCZOS).save(f"{TILES}/{n}.webp", "WEBP", quality=70, method=6)
        crop.resize((320, 320), Image.LANCZOS).save(f"{TILES}/{n}-320.webp", "WEBP", quality=70, method=6)
        tiles.append(n)
    # wide strip for backgrounds: strip-N.webp (1600w) and strip-N-800.webp
    im.resize((1600, round(h * 1600 / w)), Image.LANCZOS).save(f"{TILES}/strip-{i}.webp", "WEBP", quality=70, method=6)
    im.resize((800, round(h * 800 / w)), Image.LANCZOS).save(f"{TILES}/strip-{i}-800.webp", "WEBP", quality=70, method=6)
    # single tiles (one painted tile filling the frame) from the top row
    t = h // 2
    for k in range(4):
        x = min(k * (w // 4), w - t)
        im.crop((x, 0, x + t, t)).resize((480, 480), Image.LANCZOS).save(f"{TILES}/solo-{i}{k}.webp", "WEBP", quality=70, method=6)

json.dump({"photos": manifest, "tiles": tiles}, open("lib/images.json", "w"), indent=1)
print(json.dumps(manifest, indent=0)); print(tiles)
