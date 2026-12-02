"""
Prepares every website image from the client's reference folder, optimised for speed.

    python scripts/prepare-assets.py "e:/ks/noolam-saree-showcase-main/refrence"

What it does
  • hero + empty-stage backdrop  -> public/images/hero/   (corner watermark patched, WebP)
  • 6 mood scenes                -> public/images/moods/  (corner sparkle patched, WebP)
  • 12 real dresses              -> public/images/poshak/
        NN-slug.webp         the full set (poshak + pagdi + patka + mala), text/badges removed
        NN-slug-poshak.webp  only the poshak, isolated by tracing its edge from the neck hole (used on the rail)
        pieces/NN-kind.webp  thumbnails of each piece in a set (Shringar Darshan panel)
  • background bhajan            -> public/audio/bhajan.m4a (64 kb/s AAC, streams instantly; was 21 MB)

New poshak photos added later by the admin do NOT need this script: drop a transparent PNG/WebP into
public/images/poshak/ and Next.js optimises it on request.
"""
import math, os, subprocess, sys
from collections import deque

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

_args = [a for a in sys.argv[1:] if not a.startswith("--")]
SRC = _args[0] if _args else r"e:\ks\noolam-saree-showcase-main\refrence"
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PUB = os.path.join(ROOT, "public")
S = 4  # analysis scale


def path(*p):
    full = os.path.join(PUB, *p)
    os.makedirs(os.path.dirname(full), exist_ok=True)
    return full


def save_webp(im, *p, q=82, max_side=None):
    if max_side and max(im.size) > max_side:
        im = im.copy()
        im.thumbnail((max_side, max_side), Image.LANCZOS)
    im.save(path(*p), "WEBP", quality=q, method=6)
    return im.size


# ───────────────────────── watermark patch ─────────────────────────
def patch(im, cx, cy, r, dx=None, dy=0):
    """Cover a small corner mark by cloning a feathered patch from beside it."""
    dx = dx if dx is not None else -int(r * 2.4)
    R = int(r * 1.5)
    box = (cx - R, cy - R, cx + R, cy + R)
    donor = im.crop((box[0] + dx, box[1] + dy, box[2] + dx, box[3] + dy))
    m = Image.new("L", donor.size, 0)
    ImageDraw.Draw(m).ellipse((R - r - 4, R - r - 4, R + r + 4, R + r + 4), fill=255)
    m = m.filter(ImageFilter.GaussianBlur(r * 0.35))
    im.paste(donor, box[:2], m)
    return im


# ───────────────────────── blob / isolation helpers ─────────────────────────
def components(mask):
    h, w = mask.shape
    lab = np.zeros((h, w), np.int32)
    out, n = [], 0
    for y in range(h):
        for x in range(w):
            if mask[y, x] and not lab[y, x]:
                n += 1
                q = deque([(y, x)]); lab[y, x] = n; pts = []
                while q:
                    cy, cx = q.popleft(); pts.append((cy, cx))
                    for ddy, ddx in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                        ny, nx = cy + ddy, cx + ddx
                        if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not lab[ny, nx]:
                            lab[ny, nx] = n; q.append((ny, nx))
                out.append((n, pts))
    return lab, out


def small_mask(im):
    a = np.asarray(im.split()[3])
    sm = Image.fromarray(a).resize((im.width // S, im.height // S))
    m = Image.fromarray(((np.asarray(sm) > 110) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    return np.asarray(m) > 0


def largest_blob_only(im):
    """Keep only the largest opaque blob (drops text, badges, stray bits)."""
    mask = small_mask(im)
    lab, comps = components(mask)
    n, _ = max(comps, key=lambda c: len(c[1]))
    keep = Image.fromarray(((lab == n) * 255).astype(np.uint8)).resize(im.size, Image.NEAREST).filter(ImageFilter.MaxFilter(9))
    a = np.minimum(np.asarray(im.split()[3]), np.asarray(keep))
    res = im.copy(); res.putalpha(Image.fromarray(a.astype(np.uint8)))
    return res


def isolate_poshak(im, cap=1.12, pct=60, hint=None):
    """Trace the round poshak's own edge from its neck hole; trims pagdi/patka/mala that stick out."""
    W, H = im.size
    a = np.asarray(im.split()[3])
    small = small_mask(im)
    if hint:
        cx, cy = hint
    else:
        holes = []
        _, comps = components(~small)
        for _, pts in comps:
            ys = [p[0] for p in pts]; xs = [p[1] for p in pts]
            if min(ys) == 0 or min(xs) == 0 or max(ys) == small.shape[0] - 1 or max(xs) == small.shape[1] - 1 or len(pts) < 40:
                continue
            holes.append((len(pts), sum(xs) / len(xs) * S, sum(ys) / len(ys) * S))
        if holes:
            _, cx, cy = max(holes)
        else:  # neck opening covered: use the centre of the largest blob
            _, comps = components(small)
            big = max(comps, key=lambda c: len(c[1]))[1]
            cx = sum(p[1] for p in big) / len(big) * S
            cy = sum(p[0] for p in big) / len(big) * S
    op = a > 110
    angles = [k * math.pi / 180 for k in range(360)]
    radii = []
    for t in angles:
        r = last = gap = 0
        inside = False
        while True:
            r += 2
            x, y = int(cx + math.cos(t) * r), int(cy + math.sin(t) * r)
            if not (0 <= x < W and 0 <= y < H):
                break
            if op[y, x]:
                inside, last, gap = True, r, 0
            elif inside:
                gap += 2
                if gap > 14:
                    break
        radii.append(last)
    base = float(np.percentile(radii, pct))
    capped = [min(r, base * cap) for r in radii]
    smooth = [sum(capped[(k + d) % 360] for d in range(-2, 3)) / 5 for k in range(360)]
    poly = [(cx + math.cos(t) * (r + 6), cy + math.sin(t) * (r + 6)) for t, r in zip(angles, smooth)]
    m = Image.new("L", (W, H), 0)
    ImageDraw.Draw(m).polygon(poly, fill=255)
    m = m.filter(ImageFilter.GaussianBlur(1.5))
    res = im.copy()
    res.putalpha(Image.fromarray(np.minimum(a, np.asarray(m)).astype(np.uint8)))
    return res.crop(res.getbbox())


def erase(im, boxes):
    a = np.asarray(im.split()[3]).copy()
    for x0, y0, x1, y1 in boxes:
        a[y0:y1, x0:x1] = 0
    res = im.copy(); res.putalpha(Image.fromarray(a))
    return res


def trim(im, pad=12):
    b = im.getbbox()
    im = im.crop(b)
    out = Image.new("RGBA", (im.width + pad * 2, im.height + pad * 2), (0, 0, 0, 0))
    out.paste(im, (pad, pad))
    return out


# ───────────────────────── the 12 real dresses ─────────────────────────
# slug, isolation settings, pieces {kind: box in the original photo}
DRESSES = {
    1: ("haldi-bandhani-poshak", {"blob": True}, {}),
    2: ("neel-bandhani-poshak", {"blob": True, "erase": [(0, 0, 1254, 400)]}, {}),
    3: ("hariyali-zari-poshak", {"blob": True}, {}),
    4: ("gulabi-gota-shringar-set", {"hint": (527, 714), "cap": 1.03, "pre_erase": [(465, 30, 700, 335), (800, 200, 1000, 480)]}, {"pagdi": (465, 30, 700, 310), "patka": (0, 130, 440, 500), "mala": (700, 200, 990, 510)}),
    5: ("jamuni-lehenga-set", {"full": True}, {}),
    6: ("lavender-gota-shringar-set", {"cap": 1.05}, {"pagdi": (440, 60, 710, 360), "patka": (760, 670, 1144, 1140), "mala": (90, 780, 320, 1252)}),
    7: ("jamuni-kundan-poshak", {"cap": 1.04, "hint": (549, 608)},{"patka": (0, 230, 300, 730)}),
    8: ("rani-sheesha-poshak", {"cap": 1.02}, {"pagdi": (540, 170, 900, 500), "patka": (0, 520, 250, 1000)}),
    9: ("teej-special-mor-poshak", {}, {"mukut": (270, 740, 470, 920), "mala": (20, 540, 280, 940), "patka": (390, 890, 940, 1200)}),
    10: ("mor-kamal-poshak", {"full": True}, {"pagdi": (390, 140, 700, 380)}),
    11: ("pitambar-brocade-poshak", {}, {"pagdi": (255, 100, 440, 310), "patka": (550, 1180, 750, 1440)}),
    12: ("prem-gulab-poshak", {}, {"pagdi": (560, 40, 940, 420), "patka": (1300, 640, 1587, 1450), "mala": (40, 820, 330, 1500)}),
}


def dresses():
    for i, (slug, cfg, pieces) in DRESSES.items():
        im = Image.open(os.path.join(SRC, f"real-dress{i}.png")).convert("RGBA")
        nn = f"{i:02d}"
        # full set (text / badges removed)
        if cfg.get("erase"):
            im = erase(im, cfg["erase"])
        if cfg.get("blob"):
            full = largest_blob_only(im)
        elif i == 9:
            # remove the "Teej special" sticker and the patka under it from the set photo
            full = erase(im, [(470, 740, 960, 1210), (330, 940, 470, 1210)])
        else:
            full = im
        full = trim(full)
        print(nn, "set", save_webp(full, "images", "poshak", f"{nn}-{slug}.webp", max_side=1400))
        # poshak only (for the rail)
        if cfg.get("blob") or cfg.get("full"):
            only = full
        else:
            src_im = erase(im, cfg["pre_erase"]) if cfg.get("pre_erase") else im
            only = trim(largest_blob_only(isolate_poshak(src_im, cap=cfg.get("cap", 1.12), hint=cfg.get("hint"))))
        print(nn, "poshak", save_webp(only, "images", "poshak", f"{nn}-{slug}-poshak.webp", max_side=1000))
        # piece thumbnails
        thumb = only.copy(); thumb.thumbnail((320, 320), Image.LANCZOS)
        save_webp(thumb, "images", "poshak", "pieces", f"{nn}-poshak.webp", q=80)
        for kind, box in pieces.items():
            p = trim(im.crop(box), pad=6)
            p.thumbnail((320, 320), Image.LANCZOS)
            save_webp(p, "images", "poshak", "pieces", f"{nn}-{kind}.webp", q=80)


# ───────────────────────── scenes ─────────────────────────
def scenes():
    hero = Image.open(os.path.join(SRC, "hero-1.png")).convert("RGB")
    hero = patch(hero, 1606, 96, 34)
    print("hero", save_webp(hero, "images", "hero", "hero.webp", q=84))
    og = hero.crop((236, 0, 1436, 630)).resize((1200, 630), Image.LANCZOS)
    og.save(path("images", "hero", "og.jpg"), "JPEG", quality=84, optimize=True, progressive=True)
    stage = Image.open(os.path.join(SRC, "hero-parallax.png")).convert("RGB")
    print("stage", save_webp(stage, "images", "hero", "stage.webp", q=78))

    moods = {
        "yamuna-teal": ("mood-1.png", (648, 1256, 32)),
        "mor-pankh": ("mood-2.png", (648, 1256, 32)),
        "gulabi-jhulan": ("mood-4.png", (648, 1256, 32)),
        "laal-chunri": ("mood-5.png", (648, 1256, 32)),
        "phool-bangla": ("jhulla.png", (875, 72, 30)),
    }
    for name, (f, wm) in moods.items():
        im = Image.open(os.path.join(SRC, f)).convert("RGB")
        im = patch(im, *wm)
        print(name, save_webp(im, "images", "moods", f"{name}.webp", q=80, max_side=1376))
    # Radha Rani in her white shringar, cropped from the hero darshan
    radha = hero.crop((851, 0, 1378, 941))
    print("shwet-shringar", save_webp(radha, "images", "moods", "shwet-shringar.webp", q=82))


def audio():
    src = os.path.join(SRC, "bg-sound.aac")
    if not os.path.exists(src):
        return
    dst = path("audio", "bhajan.m4a")
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-ac", "2", "-c:a", "aac", "-b:a", "64k", "-movflags", "+faststart", dst], check=True)
    print("audio", round(os.path.getsize(dst) / 1e6, 2), "MB")


def manifest():
    """src/data/image-sizes.json: width/height of every image, so layouts reserve the right space (no jumping)."""
    import json
    sizes = {}
    base = os.path.join(PUB, "images")
    for dirpath, _, files in os.walk(base):
        for f in files:
            if f.lower().endswith((".webp", ".png", ".jpg", ".jpeg", ".avif")):
                full = os.path.join(dirpath, f)
                with Image.open(full) as im:
                    sizes["/" + os.path.relpath(full, PUB).replace(os.sep, "/")] = [im.width, im.height]
    with open(os.path.join(ROOT, "src", "data", "image-sizes.json"), "w") as fh:
        json.dump(dict(sorted(sizes.items())), fh, indent=1)
    print("manifest", len(sizes), "images")


if __name__ == "__main__":
    if "--manifest-only" not in sys.argv:
        scenes()
        dresses()
        audio()
    manifest()
