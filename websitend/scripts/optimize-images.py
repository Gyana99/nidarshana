"""
Regenerates the optimized images in public/images from the originals in design-source/.

    pip install Pillow          # Pillow >= 11.3 includes AVIF support
    python scripts/optimize-images.py

To add a real project photograph: save it as design-source/<name>.jpg, add an entry to
PHOTOS below, run the script, then set `image` on the project in src/app/data/projects.ts
(e.g. { base: '<name>', widths: [800, 1600], ratio: w / h, alt: '…' }).
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / 'design-source', ROOT / 'public' / 'images'
OUT.mkdir(parents=True, exist_ok=True)

# Company "concept -> reality" sliders: photo-half crop boxes in 6000x3375 source space
SLIDERS = {
    'residential': ('slider1.jpg', (3000, 560, 6000, 2760)),
    'resort': ('slider2.jpg', (3120, 600, 6000, 2950)),
    'ferrocement': ('slider3.jpg', (3000, 640, 6000, 3375)),
    'wtp': ('slider4.jpg', (3000, 560, 6000, 2900)),
    'beach': ('slider5.jpg', (3000, 640, 6000, 3375)),
}
# Plain photographs: name -> file in design-source (exported at 800 + 1600 px wide)
PHOTOS: dict[str, str] = {}


def save(im: Image.Image, base: str, widths: list[int]) -> None:
    for w in widths:
        r = im.copy()
        if r.width > w:
            r = r.resize((w, round(r.height * w / r.width)), Image.LANCZOS)
        r.save(OUT / f'{base}-{w}.webp', 'WEBP', quality=78, method=6)
        r.save(OUT / f'{base}-{w}.avif', 'AVIF', quality=55)
        print(f'{base}-{w}', r.size)


for name, (file, box) in SLIDERS.items():
    im = Image.open(SRC / file).convert('RGB')
    photo = im.crop(box)
    save(photo, name, [800, 1600])
    hh = round(photo.width * 9 / 16)
    top = max(0, (photo.height - hh) // 2)
    save(photo.crop((0, top, photo.width, top + hh)), f'{name}-hero', [960, 1920])
    save(im.crop((0, box[1], 6000, box[3])), f'{name}-split', [800, 1600])

for name, file in PHOTOS.items():
    save(Image.open(SRC / file).convert('RGB'), name, [800, 1600])

logo = Image.open(SRC / 'logo.png')
logo = logo.crop(logo.getbbox())
for s in (96, 192, 512):
    l = logo.copy()
    l.thumbnail((s, s), Image.LANCZOS)
    l.save(OUT / f'logo-{s}.png', optimize=True)
    l.save(OUT / f'logo-{s}.webp', 'WEBP', quality=90)

fav = logo.copy()
fav.thumbnail((48, 48), Image.LANCZOS)
bg = Image.new('RGBA', (48, 48), (20, 40, 61, 255))
bg.alpha_composite(fav, ((48 - fav.width) // 2, (48 - fav.height) // 2))
bg.save(ROOT / 'public' / 'favicon.ico', sizes=[(16, 16), (32, 32), (48, 48)])

og = Image.open(SRC / 'slider5.jpg').convert('RGB').resize((1200, 675), Image.LANCZOS).crop((0, 0, 1200, 630))
og.save(OUT / 'og-cover.jpg', quality=82)
