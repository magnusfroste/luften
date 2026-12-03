#!/usr/bin/env python3
"""Ikoner för Luften: tre bubblor i luften på himmelsblå botten. Kör: python3 gor_ikon.py"""
import os
from PIL import Image, ImageDraw

BLA = (43, 110, 140)
PAPER = (251, 247, 239)
LJUS = (127, 182, 207)
HERE = os.path.dirname(os.path.abspath(__file__))
PUB = os.path.join(HERE, "public")


def bubbla(d, cx, cy, r, fyll):
    d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=fyll)


def draw(size, maskable=False):
    S = size * 4
    im = Image.new("RGB", (S, S), BLA)
    d = ImageDraw.Draw(im)
    cx, cy = S // 2, S // 2
    r = int(S * 0.17)
    bubbla(d, cx - int(S * 0.14), cy + int(S * 0.10), r, PAPER)
    bubbla(d, cx + int(S * 0.13), cy - int(S * 0.02), int(r * 0.72), LJUS)
    bubbla(d, cx + int(S * 0.02), cy - int(S * 0.20), int(r * 0.40), PAPER)
    if not maskable:
        rq = int(S * 0.055)
        d.ellipse([S * .80 - rq, S * .20 - rq, S * .80 + rq, S * .20 + rq], fill=PAPER)
    return im.resize((size, size), Image.LANCZOS)


def main():
    draw(48).save(os.path.join(PUB, "favicon-48.png"))
    draw(192).save(os.path.join(PUB, "icon-192.png"))
    draw(512).save(os.path.join(PUB, "icon-512.png"))
    draw(180).save(os.path.join(PUB, "apple-touch-icon.png"))
    m = draw(512, maskable=True)
    full = Image.new("RGB", (512, 512), BLA)
    inner = m.resize((int(512 * 0.8), int(512 * 0.8)), Image.LANCZOS)
    full.paste(inner, (51, 51))
    full.save(os.path.join(PUB, "icon-maskable-512.png"))
    print("ikoner klara")


main()
