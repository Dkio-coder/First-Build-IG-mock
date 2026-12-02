"""Build an APPROXIMATE dark theme for the internal training copy.

The platform loads one stylesheet per theme (assets/themes/default-*.css, dark-*.css, navy-*.css).  Only the default (light) one was ever recorded,
so this script derives dark-*.css from it by remapping colours.  It is NOT IG's dark theme: it is a best-effort stand-in so that the Dark setting
visibly works.  If a recording with Dark selected is ever made, replace the generated file with the real one.

usage: make_dark_theme.py [site-dir]        (default: ../site)
"""
import colorsys
import glob
import os
import re
import sys

SITE = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), 'site')
THEMES = os.path.join(SITE, 'web-platform', 'assets', 'themes')
DARK_NAME = 'dark-a548a7f420efa19f414eb40e8f93c2a7.css'          # the name the platform asks for (platform/theme-urls)

NAMED = {'white': (255, 255, 255), 'black': (0, 0, 0)}

TEXT_PROPS = {'color', 'fill', 'stroke', 'caret-color', 'text-decoration-color', '-webkit-text-decoration-color', '-webkit-text-fill-color',
              '-webkit-text-stroke-color', 'column-rule-color'}
NOT_COLOUR_WORDS = ('shadow', 'icon', 'image', 'url', 'font', 'size', 'padding', 'margin', 'width', 'height', 'radius', 'spacing', 'duration',
                    'transition', 'z-index', 'opacity', 'line-height', 'family', 'weight', 'transform', 'animation', 'content', 'cursor', 'display', 'position')


def kind_of(prop):
    """how a colour is used by this property: 'bg', 'text', 'border' (or None: left alone)"""
    p = prop.strip().lower()
    if p.startswith('--'):                                      # the theme's variables: judged by name
        if any(w in p for w in NOT_COLOUR_WORDS):
            return None
        if any(w in p for w in ('border', 'keyline', 'outline', 'separator', 'divider', 'stroke')):
            return 'border'
        if any(w in p for w in ('bg', 'background', 'mask', 'panel', 'surface', 'overlay', 'fill')):
            return 'bg'
        if any(w in p for w in ('color', 'colour', 'text', 'link', 'title', 'label', 'value')):
            return 'text'
        return 'bg'
    if p in TEXT_PROPS:
        return 'text'
    if p.startswith('background'):
        return 'bg'
    if p.startswith('border') or p.startswith('outline') or p.startswith('column-rule'):
        return 'border'
    return None                                                  # box-shadow, filters, etc.


def remap(r, g, b, a, kind):
    """(r, g, b) 0..255 -> remapped colour for a dark page, by how the colour is used"""
    if a < 1.0:                                                  # translucent colours (shadows, overlays, hover tints) work on a dark page too
        return r, g, b
    h, l, s = colorsys.rgb_to_hls(r / 255.0, g / 255.0, b / 255.0)
    neutral = s < 0.22
    if kind == 'bg':
        if neutral:
            l2 = 0.09 + (1.0 - l) * 0.7 if l > 0.5 else l        # light surfaces go dark; dark ones stay dark
        else:
            l2 = 0.12 + (1.0 - l) * 0.9 if l > 0.8 else l        # pale tints -> dark tints; brand colours unchanged
    elif kind == 'text':
        if neutral:
            l2 = 0.93 - l * 0.7 if l <= 0.45 else l              # dark text -> light; mid greys and white stay
        else:
            l2 = min(0.78, 1.0 - l * 0.9) if l < 0.3 else l      # very dark colours (navy text) -> lighter; others unchanged
    else:                                                        # border
        if neutral:
            l2 = 0.10 + (1.0 - l) * 0.6 if l > 0.5 else l
        else:
            l2 = 0.12 + (1.0 - l) * 0.9 if l > 0.8 else l
    r2, g2, b2 = colorsys.hls_to_rgb(h, max(0.0, min(1.0, l2)), s)
    return int(round(r2 * 255)), int(round(g2 * 255)), int(round(b2 * 255))


def _make(kind):
    def hexf(m):
        t = m.group(1)
        if len(t) in (3, 4):
            t = ''.join(c * 2 for c in t)
        if len(t) not in (6, 8):
            return m.group(0)
        r, g, b = int(t[0:2], 16), int(t[2:4], 16), int(t[4:6], 16)
        a = int(t[6:8], 16) / 255.0 if len(t) == 8 else 1.0
        r, g, b = remap(r, g, b, a, kind)
        return '#%02x%02x%02x%s' % (r, g, b, t[6:8] if len(t) == 8 else '')

    def num(x):
        x = x.strip()
        return float(x[:-1]) * 2.55 if x.endswith('%') else float(x)

    def rgbf(m):
        parts = [p for p in re.split(r'[\s,/]+', m.group(2).strip()) if p]
        if len(parts) < 3:
            return m.group(0)
        try:
            r, g, b = (num(p) for p in parts[:3])
            a = (float(parts[3][:-1]) / 100 if parts[3].endswith('%') else float(parts[3])) if len(parts) > 3 else 1.0
        except ValueError:
            return m.group(0)
        r, g, b = remap(r, g, b, a, kind)
        return '%s(%d,%d,%d%s)' % (m.group(1), r, g, b, (',' + parts[3]) if len(parts) > 3 else '')

    def hslf(m):
        parts = [p for p in re.split(r'[\s,/]+', m.group(2).strip()) if p]
        if len(parts) < 3:
            return m.group(0)
        try:
            h = float(parts[0].replace('deg', '')) / 360.0
            sa = float(parts[1].rstrip('%')) / 100.0
            li = float(parts[2].rstrip('%')) / 100.0
            a = (float(parts[3].rstrip('%')) / (100 if parts[3].endswith('%') else 1)) if len(parts) > 3 else 1.0
        except ValueError:
            return m.group(0)
        r, g, b = (int(round(x * 255)) for x in colorsys.hls_to_rgb(h, li, sa))
        r, g, b = remap(r, g, b, a, kind)
        return '%s(%d,%d,%d%s)' % ('rgba' if len(parts) > 3 else 'rgb', r, g, b, (',' + parts[3]) if len(parts) > 3 else '')

    def named(m):
        r, g, b = remap(*NAMED[m.group(0).lower()], 1.0, kind)
        return '#%02x%02x%02x' % (r, g, b)
    return hexf, rgbf, hslf, named


HEX = re.compile(r'#([0-9a-fA-F]{3,8})(?![0-9a-zA-Z_-])')
RGB = re.compile(r'\b(rgba?)\(([^()]*)\)')
HSL = re.compile(r'\b(hsla?)\(([^()]*)\)')
NAME = re.compile(r'(?<![-\w.#])(white|black)(?![-\w])', re.I)
URL = re.compile(r'url\([^)]*\)')


def recolour(value, kind):
    hexf, rgbf, hslf, named = _make(kind)
    value = HEX.sub(hexf, value)
    value = RGB.sub(rgbf, value)
    value = HSL.sub(hslf, value)
    return NAME.sub(named, value)


def convert_declarations(block):
    """recolour one declaration block (the text between { and }), property by property; url(...) is left untouched"""
    keep = []
    block = URL.sub(lambda m: keep.append(m.group(0)) or '\x00%d\x00' % (len(keep) - 1), block)
    out = []
    for decl in block.split(';'):
        if ':' in decl:
            prop, value = decl.split(':', 1)
            kind = kind_of(prop)
            if kind:
                decl = prop + ':' + recolour(value, kind)
        out.append(decl)
    return re.sub('\x00(\\d+)\x00', lambda m: keep[int(m.group(1))], ';'.join(out))


def convert(css):
    out, buf = [], []
    for ch in css:
        if ch == '{':
            out.append(''.join(buf) + '{'); buf = []         # what came before '{' is a selector or an at-rule: untouched
        elif ch == '}':
            out.append(convert_declarations(''.join(buf)) + '}'); buf = []
        else:
            buf.append(ch)
    out.append(''.join(buf))
    return ''.join(out)


SVG_COLOUR = re.compile(r'(fill|stroke|stop-color|color)(\s*[:=]\s*)(["\']?)(#[0-9a-fA-F]{3,8}|rgba?\([^)]*\))(["\']?)')


def lighten_svg(text):
    """a copy of an icon with dark neutral colours made light (so it shows on a dark page); returns None when the icon should stay as it is"""
    changed = [False]

    def fix(m):
        col = m.group(4)
        if col.startswith('#'):
            t = col[1:]
            t = ''.join(c * 2 for c in t[:3]) if len(t) in (3, 4) else t
            if len(t) < 6:
                return m.group(0)
            r, g, b = int(t[0:2], 16), int(t[2:4], 16), int(t[4:6], 16)
        else:
            nums = re.findall(r'[\d.]+', col)[:3]
            if len(nums) < 3:
                return m.group(0)
            r, g, b = (float(x) for x in nums)
        h, l, sa = colorsys.rgb_to_hls(r / 255.0, g / 255.0, b / 255.0)
        if (sa < 0.3 and l < 0.5) or l < 0.3:                      # a dark glyph (black, grey, navy) -> light
            r2, g2, b2 = colorsys.hls_to_rgb(h, (0.93 - l * 0.7) if sa < 0.3 else min(0.78, 1.0 - l * 0.9), sa)
            changed[0] = True
            return '%s%s%s#%02x%02x%02x%s' % (m.group(1), m.group(2), m.group(3), round(r2 * 255), round(g2 * 255), round(b2 * 255), m.group(5))
        return m.group(0)
    out = SVG_COLOUR.sub(fix, text)
    if not SVG_COLOUR.search(text) and '<svg' in text and 'fill=' not in text.split('>', 1)[0]:     # no colours at all: the default fill is black
        out = text.replace('<svg', '<svg fill="#d0d0d3"', 1)
        changed[0] = True
    return out if changed[0] else None


def dark_icons(css):
    """give every dark-glyph icon the stylesheet points at a light twin (name-dark.svg) and point the stylesheet at it"""
    assets = os.path.join(SITE, 'web-platform', 'ig-styles', 'assets')
    made = {}

    def swap(m):
        raw = m.group(1).strip('\'" ')
        mm = re.search(r'ig-styles/assets/(.+\.svg)$', raw)
        if not mm:
            return m.group(0)
        rel = mm.group(1)
        if rel in made:
            return 'url(' + raw[:raw.rfind(rel)] + made[rel] + ')' if made[rel] else m.group(0)
        src = os.path.join(assets, rel)
        made[rel] = None
        if os.path.isfile(src) and 'logo' not in rel:
            try:
                new = lighten_svg(open(src, encoding='utf-8', errors='replace').read())
            except OSError:
                new = None
            if new:
                twin = rel[:-4] + '-dark.svg'
                open(os.path.join(assets, twin), 'w', encoding='utf-8').write(new)
                made[rel] = twin
        return 'url(' + raw[:raw.rfind(rel)] + made[rel] + ')' if made[rel] else m.group(0)
    return re.sub(r'url\(([^)]+\.svg[\'"]?)\)', swap, css), sum(1 for v in made.values() if v)


def main():
    src = (glob.glob(os.path.join(THEMES, 'default-*.css')) or [None])[0]
    if not src:
        print('no default theme stylesheet found in', THEMES); return 1
    css = open(src, encoding='utf-8', errors='surrogateescape').read()
    dark = convert(css)
    dark, n_icons = dark_icons(dark)
    # a dark page also needs dark form controls and scrollbars
    dark += '\n/* generated dark theme (approximation) */\nhtml,body{color-scheme:dark}\n'
    dst = os.path.join(THEMES, DARK_NAME)
    open(dst, 'w', encoding='utf-8', errors='surrogateescape').write(dark)
    print('dark theme written: %s (%d bytes, from %s; %d icons lightened)' % (os.path.relpath(dst, SITE), len(dark), os.path.basename(src), n_icons))
    return 0


if __name__ == '__main__':
    sys.exit(main())
