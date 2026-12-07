"""Génère les images optimisées du site à partir des sources (à lancer manuellement).

    python3 tools/images.py

Les fichiers produits sont versionnés dans src/assets/img et public/ : le build
Netlify n'a donc besoin ni de Python ni de Pillow.
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageFilter

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "tools" / "sources"
IMG = ROOT / "src" / "assets" / "img"
PUB = ROOT / "public"
IMG.mkdir(parents=True, exist_ok=True)

BG = (8, 10, 15)  # fond Appsgard (--bg)


def save_webp(im, path, q=82):
    im.save(path, "WEBP", quality=q, method=6)


def emblem():
    """Extrait l'emblème doré (arche + A) du logo historique, sur fond transparent."""
    logo = Image.open(PUB / "Logo_v4.png").convert("RGB")
    crop = logo.crop((262, 50, 762, 660))
    # Alpha dérivé de la luminance : l'or ressort, le fond sombre disparaît.
    gray = crop.convert("L")
    alpha = gray.point(lambda v: 0 if v < 45 else min(255, int((v - 45) * 2.6)))
    alpha = alpha.filter(ImageFilter.GaussianBlur(0.4))
    rgba = crop.copy()
    rgba.putalpha(alpha)
    bbox = alpha.point(lambda v: 255 if v > 30 else 0).getbbox()
    rgba = rgba.crop(bbox)
    w, h = rgba.size
    side = max(w, h)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(rgba, ((side - w) // 2, (side - h) // 2))
    for size in (512, 384, 256, 128):
        out = sq.resize((size, size), Image.LANCZOS)
        if size != 384:
            out.save(IMG / f"emblem-{size}.png", optimize=True)
        save_webp(out, IMG / f"emblem-{size}.webp", 80)
    return sq


def favicons(sq):
    def on_bg(size, pad):
        canvas = Image.new("RGBA", (size, size), BG + (255,))
        inner = size - 2 * pad
        em = sq.resize((inner, inner), Image.LANCZOS)
        canvas.alpha_composite(em, (pad, pad))
        return canvas

    on_bg(180, 18).convert("RGB").save(PUB / "apple-touch-icon.png", optimize=True)
    on_bg(192, 18).save(PUB / "icon-192.png", optimize=True)
    on_bg(512, 48).save(PUB / "icon-512.png", optimize=True)
    on_bg(512, 96).save(PUB / "icon-maskable-512.png", optimize=True)
    on_bg(32, 2).save(PUB / "favicon-32.png", optimize=True)
    ico = on_bg(48, 3)
    ico.save(PUB / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])


def banner():
    b = Image.open(PUB / "Banniere_v1.png").convert("RGB")
    for w in (1536, 768):
        h = round(b.height * w / b.width)
        save_webp(b.resize((w, h), Image.LANCZOS), IMG / f"banner-{w}.webp", 78)


def lebanc():
    og = Image.open(SRC / "lebanc-og-image.png").convert("RGB")
    # Recadrage sur le logo + signature (fond crème conservé).
    bg = Image.new("RGB", og.size, og.getpixel((5, 5)))
    diff = ImageChops.difference(og, bg).convert("L").point(lambda v: 255 if v > 24 else 0)
    l, t, r, btm = diff.getbbox()
    pad = 24
    logo = og.crop((l - pad, t - pad, r + pad, btm + pad))
    for w in (720, 360):
        h = round(logo.height * w / logo.width)
        im = logo.resize((w, h), Image.LANCZOS)
        save_webp(im, IMG / f"lebanc-logo-{w}.webp", 90)
        im.save(IMG / f"lebanc-logo-{w}.png", optimize=True)
    og.save(PUB / "og" / "lebanc.png", optimize=True)


def squadmaster():
    icon = Image.open(SRC / "squadmaster-icon.png").convert("RGBA")
    bbox = icon.getchannel("A").getbbox()
    icon = icon.crop(bbox)
    w, h = icon.size
    side = max(w, h)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(icon, ((side - w) // 2, (side - h) // 2))
    for size in (480, 256, 128):
        out = sq.resize((size, size), Image.LANCZOS)
        if size != 480:
            out.save(IMG / f"squadmaster-icon-{size}.png", optimize=True)
        save_webp(out, IMG / f"squadmaster-icon-{size}.webp", 90)
    shot = Image.open(SRC / "squadmaster-main-window.png").convert("RGB")
    for w in (1238, 640):
        h = round(shot.height * w / shot.width)
        save_webp(shot.resize((w, h), Image.LANCZOS), IMG / f"squadmaster-window-{w}.webp", 84)


def lebanc_icon():
    im = Image.open(SRC / "lebanc-icon.png").convert("RGB")
    o = im.resize((128, 128), Image.LANCZOS)
    save_webp(o, IMG / "lebanc-icon-128.webp", 90)
    o.save(IMG / "lebanc-icon-128.png", optimize=True)


def lebanc_captures():
    """Captures réelles du site public lebanc.app (thème clair, FR), réalisées le 7/12/2026."""
    specs = {
        "lebanc-capture-accueil": (1440, 960, 640),
        "lebanc-capture-fonctionnalites": (1440, 960),
        "lebanc-capture-mobile": (560, 375),
    }
    for name, widths in specs.items():
        im = Image.open(SRC / f"{name}.png").convert("RGB")
        for w in widths:
            h = round(im.height * w / im.width)
            save_webp(im.resize((w, h), Image.LANCZOS), IMG / f"{name}-{w}.webp", 84)


def leparvis():
    """Charte officielle LeParvis (dépôt Appsgard/LeParvis, branding/) : voir tools/sync-leparvis.sh."""
    icon = Image.open(SRC / "leparvis-icon-512.png").convert("RGB")
    for size in (128, 256):
        o = icon.resize((size, size), Image.LANCZOS)
        save_webp(o, IMG / f"leparvis-icon-{size}.webp", 90)
        if size == 128:
            o.save(IMG / "leparvis-icon-128.png", optimize=True)
    logo = Image.open(SRC / "leparvis-full-light.png").convert("RGBA")
    for w in (480, 960):
        h = round(logo.height * w / logo.width)
        im = logo.resize((w, h), Image.LANCZOS)
        save_webp(im, IMG / f"leparvis-logo-{w}.webp", 90)
        if w == 480:
            im.save(IMG / "leparvis-logo-480.png", optimize=True)
    Image.open(SRC / "leparvis-og-image.png").convert("RGB").save(PUB / "og" / "leparvis.png", optimize=True)


def atelier103():
    """Capture réelle de l'Atelier 103 (Leidvor/atelier-103-t16, rendu local) recadrée sur la maquette."""
    shot = Image.open(SRC / "atelier103-app.png").convert("RGB")  # 3200×2000 (2x)
    crop = shot.crop((660, 500, 2460, 1500))  # 1800×1000
    for w in (1200, 640):
        h = round(crop.height * w / crop.width)
        save_webp(crop.resize((w, h), Image.LANCZOS), IMG / f"atelier103-{w}.webp", 84)


if __name__ == "__main__":
    import sys
    (PUB / "og").mkdir(exist_ok=True)
    only = sys.argv[1:]
    steps = {"emblem": None, "banner": banner, "lebanc": lebanc, "lebanc_captures": lebanc_captures,
             "lebanc_icon": lebanc_icon, "squadmaster": squadmaster, "leparvis": leparvis, "atelier103": atelier103}
    if not only or "emblem" in only:
        favicons(emblem())
    for name, fn in steps.items():
        if fn and (not only or name in only):
            fn()
    for p in sorted(list(IMG.iterdir()) + list(PUB.glob("*.png")) + list(PUB.glob("*.ico"))):
        print(f"{p.relative_to(ROOT)}  {p.stat().st_size // 1024} KB")
