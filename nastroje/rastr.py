"""Logo v hlavičce (assets/kudrlinky/logo-<obdobi>.webp) a obrázky mimo šablonu z kreseb nastroje/strom.mjs:
záhlaví e-mailu (zahlavi-<obdobi>.png) a do nastavení Ghostu ikona webu (ikona.png) a logo (logo-ghost.png, léto).

    node nastroje/strom.mjs --rastr <dir>
    python nastroje/rastr.py <dir> [kam uložit obrázky mimo šablonu]      (potřebuje playwright a Pillow)

Nápis „dovolit.si“ se bere z dosavadního loga (400 × 100 px, písmo od x = 130), mění se jen strom vlevo.
"""
import io
import pathlib
import sys

from PIL import Image
from playwright.sync_api import sync_playwright

KRESBY = pathlib.Path(__file__).resolve().parent.parent / 'assets/kudrlinky'
zdroj = pathlib.Path(sys.argv[1])
zahlavi = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else None


def vykresli(page, svg, sirka, vyska):
    """SVG na průhledný obrázek; kreslí se 4× větší a zmenší, aby tenké větve neroztřepily."""
    page.set_viewport_size({'width': sirka * 4, 'height': vyska * 4})
    page.set_content(f'<body style="margin:0">{svg.read_text(encoding="utf-8")}</body>')
    velky = Image.open(io.BytesIO(page.screenshot(omit_background=True))).convert('RGBA')
    return velky.resize((sirka, vyska), Image.LANCZOS)


with sync_playwright() as p:
    prohlizec = p.chromium.launch()
    stranka = prohlizec.new_page()
    for obdobi in ('jaro', 'leto', 'podzim', 'zima'):
        soubor = KRESBY / f'logo-{obdobi}.webp'
        stare = Image.open(soubor).convert('RGBA')
        logo = Image.new('RGBA', (400, 100), (0, 0, 0, 0))
        logo.paste(stare.crop((130, 0, 400, 100)), (130, 0))
        logo.alpha_composite(vykresli(stranka, zdroj / f'logo-{obdobi}.svg', 113, 79), (0, 11))
        logo.save(soubor, quality=92, method=6)
        if zahlavi:
            obr = Image.new('RGBA', (1200, 255), (0, 0, 0, 0))
            obr.alpha_composite(vykresli(stranka, zdroj / f'zahlavi-{obdobi}.svg', 330, 230), (435, 12))
            obr.save(zahlavi / f'zahlavi-{obdobi}.png', optimize=True)
    if zahlavi:
        vykresli(stranka, zdroj / 'ikona.svg', 512, 512).save(zahlavi / 'ikona.png', optimize=True)
        Image.open(KRESBY / 'logo-leto.webp').save(zahlavi / 'logo-ghost.png', optimize=True)
    prohlizec.close()
