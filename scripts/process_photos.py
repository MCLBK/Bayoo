"""
Pipeline photo — télécharge les photographies sous licence libre (Wikimedia Commons),
génère des déclinaisons WebP responsives et écrit le manifeste des crédits.

Usage :  python scripts/process_photos.py
Sortie : public/media/photos/<id>-<largeur>.webp
         src/content/data/photos.generated.json  (dimensions, auteur, licence, source)

Pour ajouter une photo : ajouter une entrée dans SELECTION (id, titre Commons),
relancer le script, puis décrire la photo (alt, légende) dans src/content/media.ts.
Pour une photo fournie directement (hors Commons), la déposer dans
media-src/<id>.jpg et l'ajouter dans LOCAL avec son crédit.
"""
import json
import re
import time
import urllib.parse
import urllib.request
from io import BytesIO
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
OUT_DIR = ROOT / "public" / "media" / "photos"
MANIFEST = ROOT / "src" / "content" / "data" / "photos.generated.json"
WIDTHS = [640, 1280, 1920]  # tailles de vignettes standard Wikimedia
UA = {"User-Agent": "didi-b-experience/1.0 (editorial site build script)"}

SELECTION = [
    ("femua-portrait-nb", "File:Image de DIDI B 15ème édition du FEMUA - 01.jpg"),
    ("femua-micro-nb", "File:Image de DIDI B 15ème édition du FEMUA - 04.jpg"),
    ("femua-bras-leve", "File:Image de DIDI B 15ème édition du FEMUA - 13.jpg"),
    ("femua-bleu", "File:Image de DIDI B 15ème édition du FEMUA - 02.jpg"),
    ("femua-crew", "File:Image de DIDI B 15ème édition du FEMUA - 03.jpg"),
    ("femua-magenta", "File:Image de DIDI B 15ème édition du FEMUA - 08.jpg"),
    ("femua-salut", "File:Image de DIDI B 15ème édition du FEMUA - 09.jpg"),
    ("femua-gros-plan", "File:Image de DIDI B 15ème édition du FEMUA - 12.jpg"),
    ("femua-rouge", "File:Image de DIDI B 15ème édition du FEMUA - 07.jpg"),
    ("femua-or", "File:Image de DIDI B 15ème édition du FEMUA - 06.jpg"),
    ("femua-scene-large", "File:Image de DIDI B 15ème édition du FEMUA - 20.jpg"),
    ("femua-orchestre", "File:Image de DIDI B 15ème édition du FEMUA - 17.jpg"),
    ("femua-foule", "File:Image de DIDI B 15ème édition du FEMUA - 15.jpg"),
    ("femua-faisceaux", "File:Image de DIDI B 15ème édition du FEMUA - 18.jpg"),
    ("femua-final", "File:Image de DIDI B 15ème édition du FEMUA - 25.jpg"),
    ("femua-ouverture-01", "File:Didi B 01.jpg"),
    ("femua-ouverture-02", "File:Didi B 02.jpg"),
    ("cotonou-2025", "File:Didi B à WeLoveEya 2025 à Cotonou.jpg"),
]


def strip_html(value: str) -> str:
    return re.sub(r"<[^>]+>", "", value or "").strip()


def commons_info(title: str) -> dict:
    query = urllib.parse.urlencode(
        {
            "action": "query",
            "prop": "imageinfo",
            "iiprop": "url|size|extmetadata",
            "iiurlwidth": max(WIDTHS),
            "format": "json",
            "titles": title,
        }
    )
    req = urllib.request.Request(f"https://commons.wikimedia.org/w/api.php?{query}", headers=UA)
    with urllib.request.urlopen(req, timeout=60) as res:
        data = json.load(res)
    page = next(iter(data["query"]["pages"].values()))
    info = page["imageinfo"][0]
    meta = info["extmetadata"]
    return {
        "download": info.get("thumburl") or info["url"],
        "page": info["descriptionurl"],
        "author": strip_html(meta.get("Artist", {}).get("value", "")),
        "license": meta.get("LicenseShortName", {}).get("value", ""),
        "licenseUrl": meta.get("LicenseUrl", {}).get("value", ""),
        "date": strip_html(meta.get("DateTimeOriginal", {}).get("value", ""))[:10],
    }


def retry(fn, *args, attempts: int = 5):
    for i in range(attempts):
        try:
            return fn(*args)
        except Exception as exc:  # réseau instable : on réessaie avec un délai croissant
            if i == attempts - 1:
                raise
            print(f"    retry {i + 1}: {exc}")
            time.sleep(20 * (i + 1))


def fetch_image(url: str) -> Image.Image:
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=120) as res:
        return ImageOps.exif_transpose(Image.open(BytesIO(res.read()))).convert("RGB")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    manifest = {}
    for photo_id, title in SELECTION:
        info = retry(commons_info, title)
        img = retry(fetch_image, info["download"])
        sizes = []
        for width in WIDTHS:
            target = OUT_DIR / f"{photo_id}-{width}.webp"
            w = min(width, img.width)
            h = round(img.height * w / img.width)
            if not target.exists():
                img.resize((w, h), Image.LANCZOS).save(target, "WEBP", quality=78, method=6)
            sizes.append(w)
        manifest[photo_id] = {
            "width": img.width,
            "height": img.height,
            "widths": sorted(set(sizes)),
            "author": info["author"],
            "license": info["license"],
            "licenseUrl": info["licenseUrl"],
            "sourceUrl": info["page"],
            "date": info["date"],
        }
        time.sleep(4)
        print(f"ok  {photo_id:22} {img.width}x{img.height}  {info['license']}  {info['author']}")
    MANIFEST.write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"\n{len(manifest)} photos -> {MANIFEST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
