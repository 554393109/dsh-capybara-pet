"""Render assets/capybara.svg to a transparent PNG for the desktop companion.

Keeping one SVG source of truth means the sidebar icon, onsen dashboard, and
the cross-window desktop pet show the exact same capybara. Uses only Pillow
and numpy from the bundled DSH runtime.
"""

import math
import os
import re
import xml.etree.ElementTree as ET

import numpy as np
from PIL import Image, ImageDraw

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SVG_PATH = os.path.join(ROOT, "assets", "capybara.svg")
PNG_PATH = os.path.join(ROOT, "assets", "capybara.png")
S = 3
W = H = 240
NS = "{http://www.w3.org/2000/svg}"


def parse_color(value):
    value = value.strip()
    if value.startswith("#"):
        value = value[1:]
        if len(value) == 3:
            value = "".join(ch * 2 for ch in value)
        return tuple(int(value[i:i + 2], 16) for i in (0, 2, 4)) + (255,)
    return (0, 0, 0, 255)


def parse_path(d):
    """Return a list of (closed, points) subpaths so open curves never get closed."""
    tokens = re.findall(r"[A-Za-z]|-?\d*\.?\d+(?:[eE][-+]?\d+)?", d)
    subpaths = []
    cur_pts = None
    i = 0
    cur = (0.0, 0.0)
    start = (0.0, 0.0)

    def emit(kind, pt):
        nonlocal cur_pts
        if cur_pts is None:
            cur_pts = [cur]
            subpaths.append((False, cur_pts))
        if kind != "M":
            cur_pts.append(pt)

    while i < len(tokens):
        c = tokens[i]
        if c.isalpha():
            i += 1
        # repeated implicit command for coordinate sets
        if c in "Mm":
            x, y = float(tokens[i]), float(tokens[i + 1]); i += 2
            nxt = (x, y) if c == "M" else (cur[0] + x, cur[1] + y)
            if cur_pts is not None:
                # Starting a new subpath: previous stays open unless already closed
                pass
            cur_pts = [nxt]
            subpaths.append((False, cur_pts))
            cur = nxt
            start = cur
            c = "L" if c == "M" else "l"
        elif c in "Ll":
            x, y = float(tokens[i]), float(tokens[i + 1]); i += 2
            cur = (x, y) if c == "L" else (cur[0] + x, cur[1] + y)
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            else:
                cur_pts.append(cur)
        elif c in "Hh":
            x = float(tokens[i]); i += 1
            cur = (x if c == "H" else cur[0] + x, cur[1])
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            else:
                cur_pts.append(cur)
        elif c in "Vv":
            y = float(tokens[i]); i += 1
            cur = (cur[0], y if c == "V" else cur[1] + y)
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            else:
                cur_pts.append(cur)
        elif c in "Cc":
            vals = [float(v) for v in tokens[i:i + 6]]; i += 6
            if c == "c":
                vals = [vals[0] + cur[0], vals[1] + cur[1], vals[2] + cur[0],
                        vals[3] + cur[1], vals[4] + cur[0], vals[5] + cur[1]]
            p1, p2, p3 = (vals[0], vals[1]), (vals[2], vals[3]), (vals[4], vals[5])
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            for k in range(1, 17):
                t = k / 16
                u = 1 - t
                cur_pts.append((u**3 * cur[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t**3 * p3[0],
                                u**3 * cur[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t**3 * p3[1]))
            cur = p3
        elif c in "Qq":
            vals = [float(v) for v in tokens[i:i + 4]]; i += 4
            if c == "q":
                vals = [vals[0] + cur[0], vals[1] + cur[1], vals[2] + cur[0], vals[3] + cur[1]]
            p1, p2 = (vals[0], vals[1]), (vals[2], vals[3])
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            for k in range(1, 13):
                t = k / 12
                u = 1 - t
                cur_pts.append((u * u * cur[0] + 2 * u * t * p1[0] + t * t * p2[0],
                                u * u * cur[1] + 2 * u * t * p1[1] + t * t * p2[1]))
            cur = p2
        elif c in "Aa":
            rx, ry, rot, large, sweep, ex, ey = [float(v) for v in tokens[i:i + 7]]; i += 7
            if c == "a":
                ex += cur[0]; ey += cur[1]
            arc = arc_points(cur, rx, ry, rot, large != 0, sweep != 0, (ex, ey))
            if cur_pts is None:
                cur_pts = [cur]; subpaths.append((False, cur_pts))
            cur_pts.extend(arc)
            cur = (ex, ey)
        elif c in "Zz":
            if cur_pts is not None:
                subpaths = [(True, pts) if pts is cur_pts else (cl, pts) for cl, pts in subpaths]
                cur_pts.append(start)
            cur = start
            cur_pts = None
        else:
            raise ValueError(f"unsupported SVG path command: {c}")
        if i >= len(tokens):
            break
    return subpaths


def arc_points(p0, rx, ry, phi_deg, large, sweep, p1):
    """Endpoint-to-center elliptical arc sampling (SVG spec)."""
    phi = math.radians(phi_deg)
    cp, sp = math.cos(phi), math.sin(phi)
    dx, dy = (p0[0] - p1[0]) / 2, (p0[1] - p1[1]) / 2
    x1p, y1p = cp * dx + sp * dy, -sp * dx + cp * dy
    rx, ry = abs(rx), abs(ry)
    lam = (x1p / rx) ** 2 + (y1p / ry) ** 2
    if lam > 1:
        scale = math.sqrt(lam)
        rx *= scale
        ry *= scale
    num = max(0.0, rx * rx * ry * ry - rx * rx * y1p * y1p - ry * ry * x1p * x1p)
    den = rx * rx * y1p * y1p + ry * ry * x1p * x1p
    coef = math.sqrt(num / den) if den else 0.0
    if large == sweep:
        coef = -coef
    cxp, cyp = coef * rx * y1p / ry, -coef * ry * x1p / rx
    cx, cy = cp * cxp - sp * cyp + (p0[0] + p1[0]) / 2, sp * cxp + cp * cyp + (p0[1] + p1[1]) / 2
    a0 = math.atan2((y1p - cyp) / ry, (x1p - cxp) / rx)
    a1 = math.atan2((-y1p - cyp) / ry, (-x1p - cxp) / rx)
    delta = a1 - a0
    if not sweep and delta > 0:
        delta -= 2 * math.pi
    elif sweep and delta < 0:
        delta += 2 * math.pi
    return [(cx + cp * rx * math.cos(a0 + delta * k / 16) - sp * ry * math.sin(a0 + delta * k / 16),
             cy + sp * rx * math.cos(a0 + delta * k / 16) + cp * ry * math.sin(a0 + delta * k / 16))
            for k in range(1, 17)]


def shape_points(el):
    tag = el.tag.replace(NS, "")
    if tag == "circle":
        cx, cy, r = float(el.get("cx", 0)), float(el.get("cy", 0)), float(el.get("r", 0))
        pts = [(cx + r * math.cos(2 * math.pi * k / 48), cy + r * math.sin(2 * math.pi * k / 48)) for k in range(48)]
    elif tag == "ellipse":
        cx, cy = float(el.get("cx", 0)), float(el.get("cy", 0))
        rx, ry = float(el.get("rx", 0)), float(el.get("ry", 0))
        pts = [(cx + rx * math.cos(2 * math.pi * k / 48), cy + ry * math.sin(2 * math.pi * k / 48)) for k in range(48)]
    elif tag == "path":
        return parse_path(el.get("d", ""))
    else:
        return []
    return [(True, pts)]
    transform = el.get("transform", "")
    m = re.match(r"rotate\(([-\d.]+)\s+([-\d.]+)\s+([-\d.]+)\)", transform)
    if m:
        angle, cx, cy = math.radians(float(m.group(1))), float(m.group(2)), float(m.group(3))
        ca, sa = math.cos(angle), math.sin(angle)
        pts = [(cx + (x - cx) * ca - (y - cy) * sa, cy + (x - cx) * sa + (y - cy) * ca) for x, y in pts]
    return pts


def gradient_rgb(grad, x0, y0, x1, y1):
    """Build an RGBA gradient tile over the element's bounding box."""
    w = max(1, int(math.ceil((x1 - x0) * S)))
    h = max(1, int(math.ceil((y1 - y0) * S)))
    stops = []
    for st in grad:
        off = float(st.get("offset", "0").rstrip("%"))
        if off > 1:
            off /= 100
        stops.append((off, np.array(parse_color(st.get("stop-color", "#000000")), dtype=np.float32)))
    stops.sort(key=lambda item: item[0])
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    xx = (xx + 0.5) / S / max(1e-6, x1 - x0)
    yy = (yy + 0.5) / S / max(1e-6, y1 - y0)
    if grad.tag.replace(NS, "") == "radialGradient":
        cx = float(grad.get("cx", "50%").rstrip("%")) / 100
        cy = float(grad.get("cy", "50%").rstrip("%")) / 100
        r = float(grad.get("r", "50%").rstrip("%")) / 100
        t = np.clip(np.sqrt(((xx - cx) / max(1e-6, r)) ** 2 + ((yy - cy) / max(1e-6, r)) ** 2), 0, 1)
    else:
        t = np.clip(yy, 0, 1)
    out = np.zeros((h, w, 4), dtype=np.uint8)
    for ch in range(3):
        vals = np.interp(t, [s[0] for s in stops], [s[1][ch] for s in stops])
        out[:, :, ch] = np.clip(vals, 0, 255).astype(np.uint8)
    out[:, :, 3] = 255
    return Image.fromarray(out, "RGBA")


def main():
    tree = ET.parse(SVG_PATH)
    root = tree.getroot()
    gradients = {el.get("id"): el for el in root.iter() if el.tag.replace(NS, "") in ("linearGradient", "radialGradient")}
    canvas = Image.new("RGBA", (W * S, H * S), (0, 0, 0, 0))

    def walk(el, inherited):
        tag = el.tag.replace(NS, "")
        if tag in ("defs", "svg"):
            attrs = {**inherited, **{k: v for k, v in el.attrib.items() if k in ("stroke", "stroke-width", "stroke-linecap", "fill", "opacity")}}
            for child in el:
                walk(child, attrs)
            return
        if tag == "g":
            attrs = {**inherited, **{k: v for k, v in el.attrib.items() if k in ("stroke", "stroke-width", "stroke-linecap", "fill", "opacity")}}
            for child in el:
                walk(child, attrs)
            return
        if tag not in ("circle", "ellipse", "path"):
            return
        subpaths = shape_points(el)
        if not subpaths:
            return
        attrs = {**inherited, **{k: v for k, v in el.attrib.items() if k in ("stroke", "stroke-width", "stroke-linecap", "fill", "opacity")}}
        all_pts = [p for _, pts in subpaths for p in pts]
        x0, y0 = min(x for x, _ in all_pts), min(y for _, y in all_pts)
        x1, y1 = max(x for x, _ in all_pts), max(y for _, y in all_pts)
        opacity = float(attrs.get("opacity", "1"))
        fill = attrs.get("fill", inherited.get("fill", "none"))
        stroke = attrs.get("stroke", inherited.get("stroke", "none"))
        sw = float(attrs.get("stroke-width", inherited.get("stroke-width", "1")))

        if fill and fill != "none":
            mask = Image.new("L", canvas.size, 0)
            md = ImageDraw.Draw(mask)
            for closed, pts in subpaths:
                if len(pts) >= 3:
                    md.polygon([(x * S, y * S) for x, y in pts], fill=255)
            # Paint this shape onto its own transparent layer, then alpha-blend it over
            # what is underneath (like SVG). Pasting a semi-transparent colour directly
            # would punch translucent holes through opaque fur instead of tinting it.
            paint = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
            if fill.startswith("url(#"):
                gid = fill[5:-1]
                grad = gradients.get(gid)
                if grad is not None:
                    tile = gradient_rgb(grad, x0, y0, x1, y1)
                    region = mask.crop((int(x0 * S), int(y0 * S), int(x0 * S) + tile.width, int(y0 * S) + tile.height))
                    paint.paste(tile, (int(x0 * S), int(y0 * S)), region)
                else:
                    paint.paste(parse_color("#000000"), (0, 0), mask)
            else:
                layer = Image.new("RGBA", canvas.size, parse_color(fill))
                paint.paste(layer, (0, 0), mask)
            if opacity < 1:
                paint.putalpha(paint.getchannel("A").point(lambda v: int(v * opacity + 0.5)))
            canvas.alpha_composite(paint)
        if stroke and stroke != "none" and sw > 0:
            color = parse_color(stroke)
            strokes = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
            d = ImageDraw.Draw(strokes)
            width_px = max(1, int(round(sw * S)))
            r = width_px / 2
            round_caps = attrs.get("stroke-linecap", inherited.get("stroke-linecap", "butt")) == "round"
            for closed, pts in subpaths:
                sp = [(x * S, y * S) for x, y in pts]
                if len(sp) < 2:
                    continue
                if closed:
                    d.line(sp, fill=color, width=width_px, joint="curve")
                else:
                    d.line(sp, fill=color, width=width_px, joint="curve")
                    if round_caps:
                        for ex, ey in (sp[0], sp[-1]):
                            d.ellipse((ex - r, ey - r, ex + r, ey + r), fill=color)
            if opacity < 1:
                strokes.putalpha(strokes.getchannel("A").point(lambda v: int(v * opacity + 0.5)))
            canvas.alpha_composite(strokes)

    for child in root:
        walk(child, {"stroke": "none", "stroke-width": "1", "stroke-linecap": "butt", "fill": "none", "opacity": "1"})

    final = canvas.resize((W, H), Image.Resampling.LANCZOS)
    final.save(PNG_PATH)
    # Interior pixels (cheeks, muzzle, fur) must be fully opaque; only the silhouette edge
    # may be anti-aliased. A semi-transparent cheek would leak desktop content through the pet.
    for cx, cy in ((73, 124), (167, 124), (120, 120), (120, 150), (120, 185)):
        alpha = final.getpixel((cx, cy))[3]
        assert alpha == 255, f"interior pixel ({cx},{cy}) must be opaque, got alpha {alpha}"
    print("rendered", PNG_PATH, final.size, "alpha bbox", final.getbbox(), "interior opaque OK")


if __name__ == "__main__":
    main()
