"""Builds the FORAY mark, favicon and logo files.

The mark is three ridges of a fingerprint. The two white ridges are the record. The green
ridge is the part pinned to the chain. The wordmark is Outfit SemiBold (SIL Open Font
License), converted to outlines so the logo files need no font.

Run: python3 scripts/make-brand.py   (needs fonttools and pillow; PNG and ICO need playwright)
Colours here match app/tokens.css: dark theme bg, text and signal; light theme bg, text and signal.
"""
import io, pathlib, subprocess, sys
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

ROOT = pathlib.Path(__file__).resolve().parent.parent
DARK = dict(bg="#000000", fg="#eceef1", gr="#22c55e")
LIGHT = dict(bg="#fafaf8", fg="#14161a", gr="#15803d")

def ridges(fg, gr):
    return (f'<g fill="none" stroke-width="5.5" stroke-linecap="round">'
            f'<path d="M17 54V33a21 21 0 0 1 21-21h8" stroke="{fg}"/>'
            f'<path d="M27 54V33a11 11 0 0 1 11-11h8" stroke="{fg}"/>'
            f'<path d="M37 54V30" stroke="{gr}"/></g>')

def tile(c, rad=14):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><title>FORAY</title>'
            f'<rect width="64" height="64" rx="{rad}" fill="{c["bg"]}"/>{ridges(c["fg"], c["gr"])}</svg>\n')

def mark(c):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 4 46 58"><title>FORAY</title>{ridges(c["fg"], c["gr"])}</svg>\n')

def wordmark_path(text, size, x, baseline, fill):
    font = TTFont(ROOT / "app/fonts/wordmark-semibold.ttf")
    gs, cmap, hmtx = font.getGlyphSet(), font.getBestCmap(), font["hmtx"]
    s = size / font["head"].unitsPerEm
    pen_x, parts = x, []
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(gs)
        gs[name].draw(TransformPen(pen, (s, 0, 0, -s, pen_x, baseline)))
        parts.append(pen.getCommands())
        pen_x += hmtx[name][0] * s
    return f'<path fill="{fill}" d="{" ".join(parts)}"/>', pen_x

def lockup(c):
    path, end = wordmark_path("foray", 62, 64, 54.5, c["fg"])
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="8 4 {end - 8 + 4:.1f} 58"><title>FORAY</title>'
            f'{ridges(c["fg"], c["gr"])}{path}</svg>\n')

def write(path, text):
    p = ROOT / path
    p.parent.mkdir(parents=True, exist_ok=True)
    p.write_text(text)

write("app/icon.svg", tile(DARK))
write("public/brand/foray-mark.svg", mark(LIGHT))
write("public/brand/foray-mark-dark.svg", mark(DARK))
write("public/brand/foray-logo.svg", lockup(LIGHT))
write("public/brand/foray-logo-dark.svg", lockup(DARK))
write("public/brand/foray-icon.svg", tile(DARK))
print("svg files written")
