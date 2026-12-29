"""Cross-window, always-on-top capybara companion for Windows.

Launched by the Host half of dsh-capybara-pet. Uses only the bundled Python
stdlib (tkinter + ctypes) and Pillow from the DSH primary runtime. Draws an
original Q-version capybara based on the user's reference images, supports
dragging anywhere on the desktop, occasional autonomous wandering, and local
interactions (pet / feed / bath / nap / hide).
"""

import ctypes
import json
import math
import os
import queue
import random
import socket
import sys
import threading
import time
import tkinter as tk

from ctypes import wintypes
from PIL import Image, ImageDraw, ImageTk
import numpy as np

ASSET_DIR = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets")
BASE_ART = Image.open(os.path.join(ASSET_DIR, "capybara.png")).convert("RGBA")


# ---------------------------------------------------------------------------
# Win32 helpers for a true click-through transparent layered desktop window
# ---------------------------------------------------------------------------

user32 = ctypes.WinDLL("user32", use_last_error=True)
GWL_EXSTYLE = -20
GWLP_WNDPROC = -4
WS_EX_LAYERED = 0x00080000
WS_EX_TOOLWINDOW = 0x00000080
WS_EX_NOACTIVATE = 0x08000000
ULW_ALPHA = 0x00000002
AC_SRC_OVER = 0x00
AC_SRC_ALPHA = 0x01
WM_NCHITTEST = 0x0084
HTCLIENT = 1
HTTRANSPARENT = -1
HWND_TOPMOST = -1
SWP_NOSIZE = 0x0001
SWP_NOZORDER = 0x0004
SWP_NOACTIVATE = 0x0010
SWP_SHOWWINDOW = 0x0040


class BLENDFUNCTION(ctypes.Structure):
    _fields_ = [("BlendOp", ctypes.c_byte), ("BlendFlags", ctypes.c_byte),
                ("SourceConstantAlpha", ctypes.c_byte), ("AlphaFormat", ctypes.c_byte)]


class BITMAPINFOHEADER(ctypes.Structure):
    _fields_ = [
        ("biSize", wintypes.DWORD), ("biWidth", wintypes.LONG), ("biHeight", wintypes.LONG),
        ("biPlanes", wintypes.WORD), ("biBitCount", wintypes.WORD), ("biCompression", wintypes.DWORD),
        ("biSizeImage", wintypes.DWORD), ("biXPelsPerMeter", wintypes.LONG), ("biYPelsPerMeter", wintypes.LONG),
        ("biClrUsed", wintypes.DWORD), ("biClrImportant", wintypes.DWORD),
    ]


class BITMAPINFO(ctypes.Structure):
    _fields_ = [("bmiHeader", BITMAPINFOHEADER), ("bmiColors", wintypes.DWORD * 3)]


class MONITORINFO(ctypes.Structure):
    _fields_ = [("cbSize", wintypes.DWORD), ("rcMonitor", wintypes.RECT),
                ("rcWork", wintypes.RECT), ("dwFlags", wintypes.DWORD)]


MONITORENUMPROC = ctypes.WINFUNCTYPE(
    wintypes.BOOL, ctypes.c_void_p, ctypes.c_void_p,
    ctypes.POINTER(wintypes.RECT), wintypes.LPARAM,
)

user32.GetWindowLongPtrW.argtypes = [wintypes.HWND, ctypes.c_int]
user32.GetWindowLongPtrW.restype = ctypes.c_void_p
user32.SetWindowLongPtrW.argtypes = [wintypes.HWND, ctypes.c_int, ctypes.c_void_p]
user32.SetWindowLongPtrW.restype = ctypes.c_void_p
user32.SetWindowPos.argtypes = [
    wintypes.HWND, wintypes.HWND, ctypes.c_int, ctypes.c_int, ctypes.c_int, ctypes.c_int, wintypes.UINT,
]
user32.SetWindowPos.restype = wintypes.BOOL
user32.UpdateLayeredWindow.argtypes = [
    wintypes.HWND, wintypes.HDC, ctypes.POINTER(wintypes.POINT), ctypes.POINTER(wintypes.SIZE),
    wintypes.HDC, ctypes.POINTER(wintypes.POINT), wintypes.COLORREF,
    ctypes.POINTER(BLENDFUNCTION), wintypes.DWORD,
]
user32.UpdateLayeredWindow.restype = wintypes.BOOL
user32.GetDC.argtypes = [wintypes.HWND]
user32.GetDC.restype = wintypes.HDC
user32.ReleaseDC.argtypes = [wintypes.HWND, wintypes.HDC]
user32.ReleaseDC.restype = ctypes.c_int
user32.CallWindowProcW.argtypes = [ctypes.c_void_p, wintypes.HWND, wintypes.UINT, ctypes.c_size_t, ctypes.c_ssize_t]
user32.CallWindowProcW.restype = ctypes.c_ssize_t
user32.GetParent.argtypes = [wintypes.HWND]
user32.GetParent.restype = wintypes.HWND

gdi32 = ctypes.WinDLL("gdi32", use_last_error=True)
gdi32.CreateCompatibleDC.argtypes = [wintypes.HDC]
gdi32.CreateCompatibleDC.restype = wintypes.HDC
gdi32.DeleteDC.argtypes = [wintypes.HDC]
gdi32.DeleteDC.restype = wintypes.BOOL
gdi32.CreateDIBSection.argtypes = [
    wintypes.HDC, ctypes.POINTER(BITMAPINFO), wintypes.UINT,
    ctypes.POINTER(ctypes.c_void_p), wintypes.HANDLE, wintypes.DWORD,
]
gdi32.CreateDIBSection.restype = wintypes.HANDLE
gdi32.SelectObject.argtypes = [wintypes.HDC, wintypes.HANDLE]
gdi32.SelectObject.restype = wintypes.HANDLE
gdi32.DeleteObject.argtypes = [wintypes.HANDLE]
gdi32.DeleteObject.restype = wintypes.BOOL
user32.GetSystemMetrics.argtypes = [ctypes.c_int]
user32.GetSystemMetrics.restype = ctypes.c_int
user32.EnumDisplayMonitors.argtypes = [wintypes.HDC, ctypes.c_void_p, MONITORENUMPROC, wintypes.LPARAM]
user32.EnumDisplayMonitors.restype = wintypes.BOOL
user32.GetMonitorInfoW.argtypes = [ctypes.c_void_p, ctypes.POINTER(MONITORINFO)]
user32.GetMonitorInfoW.restype = wintypes.BOOL
user32.SystemParametersInfoW.argtypes = [wintypes.UINT, wintypes.UINT, ctypes.c_void_p, wintypes.UINT]
user32.SystemParametersInfoW.restype = wintypes.BOOL
user32.GetCursorPos.argtypes = [ctypes.POINTER(wintypes.POINT)]
user32.GetCursorPos.restype = wintypes.BOOL
user32.SetCursorPos.argtypes = [ctypes.c_int, ctypes.c_int]
user32.SetCursorPos.restype = wintypes.BOOL

SM_XVIRTUALSCREEN = 76
SM_YVIRTUALSCREEN = 77
SM_CXVIRTUALSCREEN = 78
SM_CYVIRTUALSCREEN = 79
SM_CXSCREEN = 0
SM_CYSCREEN = 1
SPI_GETWORKAREA = 48

TRANSPARENT_KEY = "#010203"
WINDOW_SIZE = 196
PET_SIZE = 160

# Roaming preferences shared with the settings panel (see src/controller.js).
SPEED_PROFILES = {
    "slow": {"px_per_sec": 18.0, "bob_rate": 0.22},
    "medium": {"px_per_sec": 48.0, "bob_rate": 0.45},
    "fast": {"px_per_sec": 110.0, "bob_rate": 0.85},
}
MOVE_INTERVALS = (1, 3, 5, 15, 30, 60, 180, 300)
MOVE_RANGES = (30, 50, 100)
DEFAULT_MOTION = {"speed": "slow", "interval": 30, "range": 30}
MIN_HOP = 36.0
MAX_HOP = 160.0
MIN_WALK_SECONDS = 1.0
MAX_WALK_SECONDS = 12.0

# Pet size choices: medium is the original 160px sprite in a 196px window.
SIZE_OPTIONS = ("small", "medium", "large", "xlarge")
SIZE_SCALES = {"small": 0.5, "medium": 1.0, "large": 1.5, "xlarge": 2.0}
DEFAULT_SIZE = "medium"


def sanitize_size(value, fallback=DEFAULT_SIZE):
    """Accept small/medium/large/xlarge only; anything else keeps the fallback."""
    return value if value in SIZE_SCALES else fallback


def pet_geometry(size=DEFAULT_SIZE):
    """Return (window_size, pet_pixels, sprite_left, sprite_top, bottom_margin).

    Medium reproduces the original geometry exactly (196 / 160 at 18,34).
    Small draws the sprite at 0.5x, large at 1.5x and xlarge at 2.0x, always
    bottom-centred so resizing keeps the pet's feet planted on the same spot.
    """
    scale = SIZE_SCALES.get(size, 1.0)
    pet = max(1, int(round(PET_SIZE * scale)))
    window = max(WINDOW_SIZE, int(round(WINDOW_SIZE * scale)))
    bottom_margin = max(1, int(round(2 * scale)))
    top = window - bottom_margin - pet
    left = (window - pet) // 2
    return window, pet, left, top, bottom_margin


def sanitize_motion(value, fallback=None):
    """Accept only supported discrete options, keeping the fallback for anything else."""
    out = dict(DEFAULT_MOTION if fallback is None else fallback)
    if not isinstance(value, dict):
        return out
    if value.get("speed") in SPEED_PROFILES:
        out["speed"] = value["speed"]
    if value.get("interval") in MOVE_INTERVALS:
        out["interval"] = value["interval"]
    if value.get("range") in MOVE_RANGES:
        out["range"] = value["range"]
    return out


def motion_duration(distance, speed):
    """Walk time in seconds: slow/medium/fast map to 18/48/110 px per second."""
    profile = SPEED_PROFILES.get(speed, SPEED_PROFILES["slow"])
    return max(MIN_WALK_SECONDS, min(MAX_WALK_SECONDS, float(distance) / profile["px_per_sec"]))


def roam_region(anchor, screen, percent, window=WINDOW_SIZE):
    """Allowed top-left area for the pet window.

    A box sized `percent` of the screen that contains the anchor and is clamped
    inside the virtual desktop. 100% always means the whole virtual desktop.
    """
    sx, sy, sw, sh = screen
    max_x = sx + max(0, sw - window)
    max_y = sy + max(0, sh - window)
    if percent >= 100:
        return (float(sx), float(sy), float(max_x), float(max_y))
    span_x = max(0, sw - window)
    span_y = max(0, sh - window)
    region_w = min(float(span_x), sw * percent / 100.0)
    region_h = min(float(span_y), sh * percent / 100.0)
    ax, ay = anchor
    left = ax - region_w / 2.0
    top = ay - region_h / 2.0
    left = max(float(sx), min(left, max_x - region_w))
    top = max(float(sy), min(top, max_y - region_h))
    return (left, top, left + region_w, top + region_h)


def pick_target(position, region, rng=None):
    """Pick a random stroll target inside region, 36-160px from the current spot."""
    rng = rng or random
    left, top, right, bottom = region
    cx, cy = float(position[0]), float(position[1])
    if right <= left + 0.5 or bottom <= top + 0.5:
        return int(round(cx)), int(round(cy)), 0.0
    best = None
    best_dist = -1.0
    for _ in range(24):
        tx = rng.uniform(left, right)
        ty = rng.uniform(top, bottom)
        d = math.hypot(tx - cx, ty - cy)
        if MIN_HOP <= d <= MAX_HOP:
            return int(round(tx)), int(round(ty)), d
        if d > best_dist:
            best_dist = d
            best = (tx, ty)
    tx, ty = best
    if best_dist > MAX_HOP:
        factor = MAX_HOP / best_dist
        tx, ty = cx + (tx - cx) * factor, cy + (ty - cy) * factor
        best_dist = MAX_HOP
    return int(round(tx)), int(round(ty)), best_dist


def virtual_screen():
    x = user32.GetSystemMetrics(SM_XVIRTUALSCREEN)
    y = user32.GetSystemMetrics(SM_YVIRTUALSCREEN)
    w = user32.GetSystemMetrics(SM_CXVIRTUALSCREEN)
    h = user32.GetSystemMetrics(SM_CYVIRTUALSCREEN)
    if w <= 0 or h <= 0:
        w = user32.GetSystemMetrics(SM_CXSCREEN)
        h = user32.GetSystemMetrics(SM_CYSCREEN)
        x = y = 0
    return x, y, w, h


def monitor_work_areas():
    """Return every real monitor's usable work rectangle, not their bounding box.

    A virtual desktop can be L-shaped (for example, landscape + portrait).
    Clamping to its bounding rectangle would allow the pet into empty space
    above or below a shorter monitor. GetMonitorInfo's rcWork also keeps the
    whole pet clear of the taskbar.
    """
    areas = []

    def collect(hmonitor, _hdc, _rect, _data):
        info = MONITORINFO()
        info.cbSize = ctypes.sizeof(MONITORINFO)
        if user32.GetMonitorInfoW(hmonitor, ctypes.byref(info)):
            rect = info.rcWork
            area = (int(rect.left), int(rect.top), int(rect.right), int(rect.bottom))
            if area[2] > area[0] and area[3] > area[1]:
                areas.append(area)
        return True

    callback = MONITORENUMPROC(collect)
    user32.EnumDisplayMonitors(None, None, callback, 0)
    if areas:
        return areas

    # Fallback for an unexpected enumeration failure: primary work area first,
    # then the virtual rectangle. Never return an empty list to movement code.
    rect = wintypes.RECT()
    if user32.SystemParametersInfoW(SPI_GETWORKAREA, 0, ctypes.byref(rect), 0):
        if rect.right > rect.left and rect.bottom > rect.top:
            return [(int(rect.left), int(rect.top), int(rect.right), int(rect.bottom))]
    sx, sy, sw, sh = virtual_screen()
    return [(sx, sy, sx + max(1, sw), sy + max(1, sh))]


def clamp_position(x, y, width=WINDOW_SIZE, height=WINDOW_SIZE, areas=None):
    """Move a window to the nearest fully visible position on a real monitor.

    The nearest clamped candidate wins, so positions in gaps between monitors
    are pulled back onto the closest display. `areas` is injectable for tests.
    """
    x, y = float(x), float(y)
    width, height = max(1, int(width)), max(1, int(height))
    best = None
    for left, top, right, bottom in (monitor_work_areas() if areas is None else areas):
        if right <= left or bottom <= top:
            continue
        max_x = max(left, right - width)
        max_y = max(top, bottom - height)
        nx = min(max(x, left), max_x)
        ny = min(max(y, top), max_y)
        distance = (nx - x) ** 2 + (ny - y) ** 2
        if best is None or distance < best[0]:
            best = (distance, nx, ny)
    if best is None:
        return clamp_position(x, y, width, height, monitor_work_areas())
    return int(round(best[1])), int(round(best[2]))


def default_position(size=DEFAULT_SIZE):
    sx, sy, sw, sh = virtual_screen()
    window = pet_geometry(size)[0]
    return clamp_position(sx + sw - window - 48, sy + sh - window - 130, window, window)


def enable_dpi_awareness():
    """Use physical pixels for Win32 work areas and Tk geometry on mixed-DPI desktops.

    Without this, Windows may virtualize coordinates for this process and report
    a scaled-down screen to one API but not another. Best-effort: older Windows
    versions or a host that already set awareness simply keep their policy.
    """
    try:
        # DPI_AWARENESS_CONTEXT_PER_MONITOR_AWARE_V2 == -4 (Windows 10 1703+).
        if user32.SetProcessDpiAwarenessContext(ctypes.c_void_p(-4)):
            return "per-monitor-v2"
    except (AttributeError, OSError):
        pass
    try:
        # PROCESS_PER_MONITOR_DPI_AWARE == 2 (Windows 8.1+).
        shcore = ctypes.WinDLL("shcore")
        if shcore.SetProcessDpiAwareness(2) == 0:
            return "per-monitor"
    except (AttributeError, OSError):
        pass
    try:
        if user32.SetProcessDPIAware():
            return "system"
    except (AttributeError, OSError):
        pass
    return "unchanged"


def make_layered(hwnd):
    """Install per-pixel layered style without any color-key transparency."""
    style = user32.GetWindowLongPtrW(hwnd, GWL_EXSTYLE) or 0
    wanted = WS_EX_LAYERED | WS_EX_TOOLWINDOW | WS_EX_NOACTIVATE
    if (style & wanted) != wanted:
        user32.SetWindowLongPtrW(hwnd, GWL_EXSTYLE, ctypes.c_void_p(style | wanted))


def to_premul_bgra(img):
    """Convert RGBA to premultiplied BGRA bytes for UpdateLayeredWindow."""
    img = img.convert("RGBA")
    arr = np.asarray(img, dtype=np.uint16).reshape(-1, 4)
    alpha = arr[:, 3]
    out = np.empty((arr.shape[0], 4), dtype=np.uint8)
    out[:, 0] = (arr[:, 2] * alpha + 127) // 255  # B
    out[:, 1] = (arr[:, 1] * alpha + 127) // 255  # G
    out[:, 2] = (arr[:, 0] * alpha + 127) // 255  # R
    out[:, 3] = alpha
    return out.tobytes()


def push_alpha_frame(hwnd, img, x, y):
    """Upload a full RGBA frame to the window with true per-pixel alpha."""
    w, h = img.size
    data = to_premul_bgra(img)
    hdc_screen = user32.GetDC(None)
    hdc_mem = gdi32.CreateCompatibleDC(hdc_screen)
    bmi = BITMAPINFO()
    bmi.bmiHeader.biSize = ctypes.sizeof(BITMAPINFOHEADER)
    bmi.bmiHeader.biWidth = w
    bmi.bmiHeader.biHeight = -h  # negative = top-down rows
    bmi.bmiHeader.biPlanes = 1
    bmi.bmiHeader.biBitCount = 32
    bmi.bmiHeader.biCompression = 0  # BI_RGB
    bits = ctypes.c_void_p()
    hbmp = gdi32.CreateDIBSection(hdc_mem, ctypes.byref(bmi), 0, ctypes.byref(bits), None, 0)
    old = None
    try:
        if not hbmp or not bits.value:
            return False
        ctypes.memmove(bits.value, data, len(data))
        old = gdi32.SelectObject(hdc_mem, hbmp)
        pt_dst = wintypes.POINT(x, y)
        size = wintypes.SIZE(w, h)
        pt_src = wintypes.POINT(0, 0)
        blend = BLENDFUNCTION(AC_SRC_OVER, 0, 255, AC_SRC_ALPHA)
        ok = user32.UpdateLayeredWindow(
            hwnd, hdc_screen, ctypes.byref(pt_dst), ctypes.byref(size),
            hdc_mem, ctypes.byref(pt_src), 0, ctypes.byref(blend), ULW_ALPHA,
        )
        return bool(ok)
    finally:
        if old:
            gdi32.SelectObject(hdc_mem, old)
        if hbmp:
            gdi32.DeleteObject(hbmp)
        if hdc_mem:
            gdi32.DeleteDC(hdc_mem)
        if hdc_screen:
            user32.ReleaseDC(None, hdc_screen)


# ---------------------------------------------------------------------------
# Q-version capybara artwork (reference: 参考/1.jpg, 3.png, 4.png, 5.png)
# ---------------------------------------------------------------------------

INK = (43, 27, 20, 255)
FUR_TOP = (223, 178, 134, 255)
FUR_BOTTOM = (201, 146, 100, 255)
EAR_FUR = (174, 120, 80, 255)
EAR_INNER = (219, 156, 133, 255)
MUZZLE = (142, 92, 58, 255)
CHEEK = (239, 138, 120, 185)
YUZU = (248, 178, 63, 255)
YUZU_LIGHT = (255, 220, 110, 255)
LEAF = (109, 155, 85, 255)
WATER = (128, 210, 206, 210)
FOAM = (245, 253, 248, 235)
TUB = (186, 124, 80, 255)
TUB_DARK = (138, 84, 54, 255)
BUBBLE = (255, 255, 255, 210)
HEART = (239, 125, 136, 255)


def _draw_yuzu(d, cx, cy, r, leaf=True):
    d.ellipse((cx - r, cy - r, cx + r, cy + r), fill=YUZU, outline=INK, width=max(1, int(r * 0.16)))
    d.arc((cx - r * 0.72, cy - r * 0.75, cx + r * 0.2, cy + r * 0.2), 195, 275,
          fill=YUZU_LIGHT, width=max(1, int(r * 0.14)))
    if leaf:
        d.line((cx, cy - r, cx + r * 0.18, cy - r * 1.38), fill=INK, width=max(1, int(r * 0.14)))
        d.polygon([
            (cx + r * 0.12, cy - r * 1.22),
            (cx + r * 0.78, cy - r * 1.75),
            (cx + r * 1.22, cy - r * 1.45),
            (cx + r * 0.82, cy - r * 0.92),
            (cx + r * 0.12, cy - r * 1.08),
        ], fill=LEAF, outline=INK)


def _draw_capybara(d, mode="idle", frame=0, facing=1, walk_rate=0.22):
    """Render the single shared capybara from assets/capybara.png plus mode overlays.

    The SVG in assets/capybara.svg is the source of truth for the sidebar icon,
    the onsen dashboard, and this desktop window; only transient decorations
    (hearts, bath, snack, Zzz) are added here so both views stay identical.
    """
    layer = BASE_ART.copy()
    bob = 0.0
    if mode == "happy":
        bob = -abs(math.sin(frame * 0.36)) * 6
    elif mode == "walk":
        bob = -abs(math.sin(frame * walk_rate)) * 4
    elif mode == "eating":
        bob = -abs(math.sin(frame * 0.26)) * 2
    elif mode == "bath":
        bob = math.sin(frame * 0.12) * 1.5
    elif mode == "nap":
        bob = math.sin(frame * 0.05) * 1.0
    elif mode == "drag":
        bob = math.sin(frame * 0.2) * 2.5
    if bob != 0:
        shifted = Image.new("RGBA", layer.size, (0, 0, 0, 0))
        shifted.paste(layer, (0, round(bob)))
        layer = shifted

    ld = ImageDraw.Draw(layer)
    oy = bob

    if mode == "eating":
        _draw_yuzu(ld, 120, 171 + oy, 13, leaf=False)
    elif mode == "bath":
        ld.rounded_rectangle((42, 150 + oy, 198, 206 + oy), radius=16, fill=TUB, outline=INK, width=4)
        ld.rectangle((42, 150 + oy, 198, 174 + oy), fill=TUB)
        ld.line((42, 150 + oy, 42, 190 + oy), fill=INK, width=4)
        ld.line((198, 150 + oy, 198, 190 + oy), fill=INK, width=4)
        ld.ellipse((34, 140 + oy, 206, 162 + oy), fill=WATER, outline=INK, width=4)
        ld.arc((52, 146 + oy, 112, 160 + oy), 190, 350, fill=FOAM, width=3)
        ld.ellipse((120, 150 + oy, 136, 162 + oy), fill=FOAM, outline=INK, width=2)
        ld.ellipse((168, 146 + oy, 184, 158 + oy), fill=FOAM, outline=INK, width=2)
        ld.line((50, 178 + oy, 190, 178 + oy), fill=TUB_DARK, width=3)
        for idx, bx in enumerate((48, 170, 195)):
            phase = (frame * 0.05 + idx * 0.37) % 1.0
            by = 130 + oy - phase * 36
            ld.arc((bx - 8, by - 12, bx + 8, by + 12), 110, 290, fill=(255, 250, 240, 200), width=3)
        for idx, (bx, by) in enumerate(((66, 136), (180, 128), (155, 142))):
            phase = (frame * 0.045 + idx * 0.31) % 1.0
            r = 3 + int(phase * 3)
            yy = by - phase * 24
            ld.ellipse((bx - r, yy - r, bx + r, yy + r), outline=BUBBLE, width=2)

    if mode == "happy":
        hearts_layer = Image.new("RGBA", (layer.width * 4, layer.height * 4), (0, 0, 0, 0))
        hd = ImageDraw.Draw(hearts_layer)
        for idx, (hx, hy, scale) in enumerate(((203, 72, 1.0), (221, 96, 0.72), (186, 52, 0.62))):
            phase = (frame * 0.055 + idx * 0.33) % 1.0
            yy = hy - phase * 26
            s = scale * (0.72 + 0.1 * math.sin(frame * 0.2))
            pts = []
            for k in range(40):
                t = k / 40 * 2 * math.pi
                px = 16 * math.sin(t) ** 3
                py = -(13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))
                pts.append(((hx + px * s) * 4, (yy + py * s) * 4))
            hd.polygon(pts, fill=HEART)
        hearts_small = hearts_layer.resize(layer.size, Image.Resampling.LANCZOS)
        layer = Image.alpha_composite(layer, hearts_small)

    if mode == "nap":
        for idx, (zx, zy, size) in enumerate(((183, 68, 10), (199, 50, 14), (216, 30, 18))):
            phase = (frame * 0.03 + idx * 0.33) % 1.0
            alpha = int(220 * (1 - abs(phase - 0.5) * 1.6))
            if alpha > 20:
                ld.text((zx, zy - phase * 16), "z" if size < 12 else "Z",
                        fill=(60, 40, 28, alpha), font=_font(size))

    if facing < 0:
        layer = layer.transpose(Image.Transpose.FLIP_LEFT_RIGHT)
    return layer


_FONT_CACHE = {}


def _font(size):
    from PIL import ImageFont
    key = int(size)
    if key not in _FONT_CACHE:
        for candidate in ("msyh.ttc", "simhei.ttf", "segoeui.ttf"):
            try:
                _FONT_CACHE[key] = ImageFont.truetype(candidate, key)
                break
            except OSError:
                continue
        else:
            _FONT_CACHE[key] = ImageFont.load_default()
    return _FONT_CACHE[key]


def draw_bubble(text, size=WINDOW_SIZE):
    """A small speech bubble rendered above the capybara, keyed transparent."""
    img = Image.new("RGBA", (size, 64), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    font = _font(14)
    box = d.textbbox((0, 0), text, font=font)
    tw, th = box[2] - box[0], box[3] - box[1]
    w = min(size - 8, max(72, tw + 24))
    h = max(36, th + 18)
    x0 = (size - w) // 2
    y0 = 4
    d.rounded_rectangle((x0, y0, x0 + w, y0 + h), radius=13, fill=(255, 250, 240, 246), outline=INK, width=2)
    d.polygon([(size // 2 - 6, y0 + h - 1), (size // 2 + 6, y0 + h - 1), (size // 2, y0 + h + 9)],
              fill=(255, 250, 240, 246))
    d.text((x0 + (w - tw) // 2, y0 + (h - th) // 2 - box[1]), text, fill=(60, 40, 28, 255), font=font)
    return img


# ---------------------------------------------------------------------------
# RPC bridge: the Host half sends state and control commands over localhost
# ---------------------------------------------------------------------------

class PetWindow:
    def __init__(self, port, state):
        self.port = port
        self.state = state
        enable_dpi_awareness()
        self.root = tk.Tk()
        self.root.title("Capybara Pet")
        self.root.overrideredirect(True)
        self.root.attributes("-topmost", True)
        self.root.configure(bg="#000000")
        self.size = sanitize_size(state.get("size") if isinstance(state, dict) else None)
        self.window_size, self.pet_size, self.pet_left, self.pet_top, self.bottom_margin = pet_geometry(self.size)
        x, y = state.get("position") or default_position(self.size)
        self.x, self.y = clamp_position(x, y, self.window_size, self.window_size)
        self.root.geometry(f"{self.window_size}x{self.window_size}+{self.x}+{self.y}")
        self.root.resizable(False, False)
        self._frame_img = Image.new("RGBA", (self.window_size, self.window_size), (0, 0, 0, 0))
        self._old_wndproc = None
        self._wndproc_cb = None
        self._hwnd = None
        self.frame = 0
        self.mode = "idle"
        self.mode_until = 0.0
        self.facing = 1
        self.message = ""
        self.message_until = 0.0
        self.drag = None
        self._inbox = queue.Queue()
        self._stop = threading.Event()
        self.wander = {"active": False, "start": 0.0, "from": (0, 0), "to": (0, 0), "mode": "wander"}
        initial_motion = sanitize_motion(state.get("motion") if isinstance(state, dict) else None)
        self.speed = initial_motion["speed"]
        self.interval = initial_motion["interval"]
        self.range_percent = initial_motion["range"]
        # The spot where the user last placed the pet is its home for roaming.
        self.anchor = [self.x, self.y]
        self.next_wander = time.monotonic() + self.interval
        self.visible = True
        self.locale = state.get("locale", "zh")
        self.copy = _copy(self.locale)

        self.root.update_idletasks()
        # Tk wraps the toplevel in a client child HWND; winfo_id() is that child.
        # Layered window operations and hit-testing belong on the outer toplevel HWND.
        client_hwnd = self.root.winfo_id()
        toplevel = user32.GetParent(client_hwnd)
        self._hwnd = toplevel if toplevel else client_hwnd
        make_layered(self._hwnd)
        self._install_hit_test()
        self.root.bind("<ButtonPress-1>", self._on_press)
        self.root.bind("<B1-Motion>", self._on_drag)
        self.root.bind("<ButtonRelease-1>", self._on_release)
        self.root.bind("<Button-3>", self._on_menu)
        self.root.protocol("WM_DELETE_WINDOW", self.shutdown)

    def _install_hit_test(self):
        """Route clicks on transparent pixels straight to apps underneath."""
        wndproc_type = ctypes.WINFUNCTYPE(
            ctypes.c_ssize_t, wintypes.HWND, wintypes.UINT,
            ctypes.c_size_t, ctypes.c_ssize_t,
        )
        self._old_wndproc = user32.GetWindowLongPtrW(self._hwnd, GWLP_WNDPROC)

        def _proc(hwnd, msg, wparam, lparam):
            frame = self._frame_img
            if msg == WM_NCHITTEST and self.visible and frame is not None:
                sx = ctypes.c_short(lparam & 0xFFFF).value
                sy = ctypes.c_short((lparam >> 16) & 0xFFFF).value
                lx, ly = sx - self.x, sy - self.y
                fw, fh = frame.size
                if lx < 0 or ly < 0 or lx >= fw or ly >= fh:
                    return HTTRANSPARENT
                alpha = frame.getpixel((lx, ly))[3]
                return HTCLIENT if alpha >= 20 else HTTRANSPARENT
            return user32.CallWindowProcW(
                ctypes.c_void_p(self._old_wndproc), hwnd, msg, wparam, lparam)

        self._wndproc_cb = wndproc_type(_proc)
        user32.SetWindowLongPtrW(self._hwnd, GWLP_WNDPROC, ctypes.cast(self._wndproc_cb, ctypes.c_void_p).value)

    def _move_to(self, x, y):
        # Final authority for every drag, RPC move and animation frame. Targets
        # alone are not enough: interpolation can cross a gap between monitors,
        # and display layouts can change while a walk is already in progress.
        self.x, self.y = clamp_position(x, y, self.window_size, self.window_size)
        user32.SetWindowPos(self._hwnd, HWND_TOPMOST, self.x, self.y, 0, 0,
                            SWP_NOSIZE | SWP_NOACTIVATE | SWP_SHOWWINDOW)

    def _cancel_wander(self):
        if self.wander["active"]:
            self.wander["active"] = False
            if self.mode == "walk":
                self.mode = "idle"
                self.mode_until = 0
        # A manual move/reset/resize also restarts the roaming clock so the pet
        # stays where it was just placed for the configured interval.
        self.next_wander = time.monotonic() + self.interval

    def _set_size(self, size):
        """Resize the companion while keeping its feet planted on the same spot."""
        new_size = sanitize_size(size, self.size)
        if new_size == self.size:
            return
        old_center_x = self.x + self.window_size / 2.0
        old_bottom = self.y + self.window_size - self.bottom_margin
        self.size = new_size
        self.window_size, self.pet_size, self.pet_left, self.pet_top, self.bottom_margin = pet_geometry(new_size)
        nx = int(round(old_center_x - self.window_size / 2.0))
        ny = int(round(old_bottom - self.window_size + self.bottom_margin))
        self.x, self.y = clamp_position(nx, ny, self.window_size, self.window_size)
        self.anchor = [self.x, self.y]
        self._cancel_wander()
        self._move_to(self.x, self.y)
        self._render()

    def _listen(self):
        try:
            server = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            server.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
            server.bind(("127.0.0.1", self.port))
            server.listen(8)
            server.settimeout(0.5)
        except OSError:
            return

        def loop():
            while not self._stop.is_set():
                try:
                    conn, _ = server.accept()
                except socket.timeout:
                    continue
                except OSError:
                    break
                with conn:
                    conn.settimeout(1.0)
                    try:
                        raw = conn.recv(4096)
                        if not raw:
                            continue
                        req = json.loads(raw.decode("utf-8"))
                        res = self._command(req)
                        conn.sendall(json.dumps(res, ensure_ascii=False).encode("utf-8"))
                    except Exception as exc:
                        try:
                            conn.sendall(json.dumps({"ok": False, "error": str(exc)}).encode("utf-8"))
                        except OSError:
                            pass
            server.close()

        threading.Thread(target=loop, daemon=True).start()

    def _command(self, req):
        """Thread-safe RPC entry: run the command on Tk's thread and wait for its reply.

        Tk/Win32 geometry is single-threaded. Running commands here on the socket
        thread allowed a stale medium-size move to overwrite a concurrent large
        resize. The queue serializes every command with animation frames.
        """
        if not isinstance(req, dict):
            return {"ok": False, "error": "invalid request"}
        done = threading.Event()
        box = {}
        self._inbox.put((req, done, box))
        if not done.wait(timeout=1.5):
            return {"ok": False, "error": "window busy"}
        return box.get("result", {"ok": False, "error": "no response"})

    def _drain_commands(self):
        """Called only on the Tk thread: apply queued RPC commands in order."""
        while not self._stop.is_set():
            try:
                req, done, box = self._inbox.get_nowait()
            except queue.Empty:
                break
            try:
                box["result"] = self._handle_command(req)
            except Exception as exc:
                box["result"] = {"ok": False, "error": str(exc)}
            finally:
                done.set()

    def _handle_command(self, req):
        """Apply one validated command. Tk thread only: no locking needed around UI calls."""
        cmd = req.get("cmd")
        now = time.monotonic()
        if cmd == "ping":
            return {"ok": True, "pid": os.getpid(), "position": [self.x, self.y], "mode": self.mode,
                    "motion": {"speed": self.speed, "interval": self.interval, "range": self.range_percent},
                    "size": self.size, "windowSize": self.window_size, "petSize": self.pet_size,
                    "nextWanderIn": round(max(0.0, self.next_wander - now), 2)}
        if cmd == "config":
            current = {"speed": self.speed, "interval": self.interval, "range": self.range_percent}
            if "motion" in req:
                motion = sanitize_motion(req.get("motion"), current)
                self.speed = motion["speed"]
                self.interval = motion["interval"]
                self.range_percent = motion["range"]
                # Apply the new interval from now (or after the current activity ends).
                base = self.mode_until if self.mode in ("happy", "eating", "bath", "nap") else now
                self.next_wander = max(now, base) + self.interval
            if "size" in req:
                new_size = sanitize_size(req.get("size"), self.size)
                if new_size != self.size:
                    self._set_size(new_size)
            else:
                new_size = self.size
            return {"ok": True, "motion": {"speed": self.speed, "interval": self.interval, "range": self.range_percent}, "size": self.size}
        if cmd == "state":
            self.locale = req.get("locale", self.locale)
            self.copy = _copy(self.locale)
            return {"ok": True}
        if cmd == "quit":
            # Reply first; the queued shutdown runs on the next Tk loop turn.
            self.root.after(0, self.shutdown)
            return {"ok": True}
        if cmd == "move":
            self._cancel_wander()
            self.x, self.y = clamp_position(req.get("x", self.x), req.get("y", self.y), self.window_size, self.window_size)
            self.anchor = [self.x, self.y]
            self._move_to(self.x, self.y)
            return {"ok": True}
        if cmd == "reset":
            self._cancel_wander()
            self.x, self.y = default_position(self.size)
            self.anchor = [self.x, self.y]
            self._move_to(self.x, self.y)
            return {"ok": True}
        if cmd == "visible":
            self.visible = bool(req.get("value", True))
            if self.visible:
                self.root.deiconify()
                make_layered(self._hwnd)
                self._render()
                self.next_wander = time.monotonic() + self.interval
            else:
                self.root.withdraw()
            return {"ok": True}
        if cmd in ("pet", "feed", "bath", "nap", "wake", "wander"):
            self._act(cmd)
            return {"ok": True}
        return {"ok": False, "error": "unknown command"}

    def _act(self, cmd):
        now = time.monotonic()
        if cmd == "pet":
            self.mode = "happy"
            self.mode_until = now + 2.8
            self.message = self.copy["pet"]
            self.message_until = now + 3.0
            self.next_wander = self.mode_until + self.interval
        elif cmd == "feed":
            self.mode = "eating"
            self.mode_until = now + 3.6
            self.message = self.copy["feed"]
            self.message_until = now + 3.4
            self.next_wander = self.mode_until + self.interval
        elif cmd == "bath":
            self.mode = "bath"
            self.mode_until = now + 6.5
            self.message = self.copy["bath"]
            self.message_until = now + 3.8
            self.next_wander = self.mode_until + self.interval
        elif cmd == "nap":
            self.mode = "nap"
            self.mode_until = now + 12
            self.message = self.copy["nap"]
            self.message_until = now + 3.0
            self.next_wander = self.mode_until + self.interval
        elif cmd == "wake":
            self.mode = "idle"
            self.mode_until = 0
            self.message = self.copy["wake"]
            self.message_until = now + 3.0
            self.next_wander = now + self.interval
        elif cmd == "wander":
            self._start_wander(now, force=True)
        self._render()

    def _start_wander(self, now, force=False):
        sx, sy, sw, sh = virtual_screen()
        region = roam_region(self.anchor, (sx, sy, sw, sh), self.range_percent, self.window_size)
        nx, ny, distance = pick_target((self.x, self.y), region, random)
        nx, ny = clamp_position(nx, ny, self.window_size, self.window_size)
        if distance <= 0.0 or (nx == self.x and ny == self.y):
            return False
        self.facing = 1 if nx >= self.x else -1
        duration = motion_duration(distance, self.speed)
        self.wander = {"active": True, "start": now,
                       "from": (self.x, self.y), "to": (nx, ny), "mode": "wander",
                       "duration": duration}
        self.mode = "walk"
        self.mode_until = now + duration + 0.2
        self.message = self.copy.get("wander") if force else ""
        self.message_until = now + 2.2 if force else 0
        return True

    def _on_press(self, event):
        self._press_pos = (event.x_root, event.y_root)
        self._origin = (self.x, self.y)
        self.drag = {"moved": False}
        self.wander["active"] = False

    def _on_drag(self, event):
        if self.drag is None:
            return
        dx = event.x_root - self._press_pos[0]
        dy = event.y_root - self._press_pos[1]
        if not self.drag["moved"] and math.hypot(dx, dy) > 4:
            self.drag["moved"] = True
            self.mode = "drag"
            self.mode_until = 0
        if not self.drag["moved"]:
            return
        self.x, self.y = clamp_position(self._origin[0] + dx, self._origin[1] + dy, self.window_size, self.window_size)
        self._move_to(self.x, self.y)

    def _on_release(self, event):
        drag = self.drag
        self.drag = None
        if drag is not None and drag["moved"]:
            self.mode = "happy"
            now = time.monotonic()
            self.mode_until = now + 1.6
            # Wherever the user drops it becomes the new home for roaming.
            self.anchor = [self.x, self.y]
            self.next_wander = self.mode_until + self.interval
            self._render()
            return
        # A click on the capybara pets it.
        self._act("pet")

    def _on_menu(self, event):
        menu = tk.Menu(self.root, tearoff=0)
        for label, cmd in [
            (self.copy["menu_pet"], "pet"),
            (self.copy["menu_feed"], "feed"),
            (self.copy["menu_bath"], "bath"),
            (self.copy["menu_nap"], "nap"),
            (self.copy["menu_wander"], "wander"),
            (self.copy["menu_reset"], "reset"),
            (self.copy["menu_hide"], "hide"),
        ]:
            menu.add_command(label=label, command=lambda c=cmd: self._menu_action(c))
        try:
            menu.tk_popup(event.x_root, event.y_root)
        finally:
            menu.grab_release()

    def _menu_action(self, cmd):
        if cmd == "hide":
            self.root.after(0, self.shutdown)
            return
        self._act(cmd)

    def shutdown(self):
        self._stop.set()
        self._frame_img = Image.new("RGBA", (self.window_size, self.window_size), (0, 0, 0, 0))
        try:
            self.root.destroy()
        except tk.TclError:
            pass

    def _tick(self):
        if not self._stop.is_set():
            self._drain_commands()
            if self._stop.is_set():
                return
            now = time.monotonic()
            if self.mode != "idle" and self.mode_until and now >= self.mode_until:
                self.mode = "idle"
                self.mode_until = 0
            if self.wander["active"]:
                elapsed = now - self.wander["start"]
                duration = max(0.1, float(self.wander.get("duration", 5.4)))
                if elapsed >= duration:
                    tx, ty = self.wander["to"]
                    self._move_to(tx, ty)
                    self.wander["active"] = False
                    self.mode = "happy"
                    self.mode_until = now + 1.1
                    self.next_wander = self.mode_until + self.interval
                else:
                    t = elapsed / duration
                    t = t * t * (3 - 2 * t)  # smoothstep
                    fx, fy = self.wander["from"]
                    tx, ty = self.wander["to"]
                    self._move_to(fx + (tx - fx) * t, fy + (ty - fy) * t)
            elif (self.mode == "idle" and self.drag is None and now >= self.next_wander
                  and self.visible):
                self._start_wander(now)
            if self.message and self.message_until and now >= self.message_until:
                self.message = ""
                self.message_until = 0
            self.frame += 1
            # Redraw only when something is animated or a bubble is on screen.
            if self.mode != "idle" or self.message or self.wander["active"]:
                self._render()
            self.root.after(50, self._tick)

    def _render(self):
        rate = SPEED_PROFILES.get(self.speed, SPEED_PROFILES["slow"])["bob_rate"]
        art = _draw_capybara(None, self.mode, self.frame, self.facing, rate)
        scaled = art.resize((self.pet_size, self.pet_size), Image.Resampling.LANCZOS)
        frame = Image.new("RGBA", (self.window_size, self.window_size), (0, 0, 0, 0))
        frame.paste(scaled, (self.pet_left, self.pet_top), scaled)
        if self.message:
            # Keep the speech bubble legible at every pet size; place it just above the head.
            bubble = draw_bubble(self.message, WINDOW_SIZE)
            bx = (self.window_size - WINDOW_SIZE) // 2
            by = max(0, self.pet_top - 44)
            frame.alpha_composite(bubble, (bx, by))
        self._frame_img = frame
        if self._hwnd and self.visible:
            push_alpha_frame(self._hwnd, frame, self.x, self.y)

    def run(self):
        self._listen()
        self._render()
        self.root.after(50, self._tick)
        self.root.mainloop()


def _copy(locale):
    zh = {
        "pet": "摸摸头，好舒服呀～", "feed": "啊呜，柚子真甜！", "bath": "咕噜咕噜，暖呼呼～",
        "nap": "呼…打个甜甜的盹…", "wake": "伸个懒腰，睡饱啦～", "wander": "散个小步，溜达溜达～",
        "menu_pet": "摸摸头", "menu_feed": "喂柚子", "menu_bath": "泡温泉",
        "menu_nap": "打个盹", "menu_wander": "去溜达", "menu_reset": "回到角落", "menu_hide": "收起桌宠",
    }
    en = {
        "pet": "Head pats feel nice~", "feed": "Nom nom, sweet yuzu!", "bath": "Bloop bloop, so warm~",
        "nap": "Zzz... a little dream...", "wake": "All rested and stretchy~", "wander": "Going for a little stroll~",
        "menu_pet": "Head pats", "menu_feed": "Feed yuzu", "menu_bath": "Bath time",
        "menu_nap": "Take a nap", "menu_wander": "Go wandering", "menu_reset": "Reset position", "menu_hide": "Hide pet",
    }
    return en if str(locale).lower().startswith("en") else zh


def main():
    if len(sys.argv) >= 2 and sys.argv[1] == "--check":
        for mode in ("idle", "happy", "eating", "bath", "nap", "walk", "drag"):
            img = _draw_capybara(None, mode, 8, 1)
            assert img.size == (240, 240), mode
            assert img.getbbox() is not None, mode
            premul = to_premul_bgra(img)
            assert len(premul) == 240 * 240 * 4, mode
            # Top-left corner is fully transparent: premultiplied B, G, R must all be zero (no black halo).
            assert premul[0] == 0 and premul[1] == 0 and premul[2] == 0 and premul[3] == 0, mode
            # Semi-transparent edge pixels must have premultiplied channels <= alpha (never darkened toward black).
        bubble = draw_bubble("摸摸头，好舒服呀～")
        bp = to_premul_bgra(bubble)
        assert bp[3] == 0 and bp[0] == 0, "bubble corner transparent"
        idle = _draw_capybara(None, "idle", 8, 1)
        for cx, cy in ((73, 124), (167, 124), (120, 120), (120, 150), (120, 190)):
            assert idle.getpixel((cx, cy))[3] == 255, f"cheek/body pixel ({cx},{cy}) must be opaque"
        x, y = clamp_position(99999, 99999)
        sx, sy, sw, sh = virtual_screen()
        assert sx <= x <= sx + sw - WINDOW_SIZE
        assert sy <= y <= sy + sh - WINDOW_SIZE
        assert any(left <= x and top <= y and x + WINDOW_SIZE <= right and y + WINDOW_SIZE <= bottom
                   for left, top, right, bottom in monitor_work_areas())
        # Real landscape + portrait layout: the virtual bounding box contains
        # non-existent space above/below the primary monitor. Every clamp must
        # land wholly inside one actual monitor work area, taskbar excluded.
        areas = [(0, 0, 1920, 1050), (1920, -413, 3000, 1507)]
        impossible = [(900, -300), (900, 1400), (-500, -500), (5000, -2000),
                      (5000, 5000), (1800, 1000), (2000, -500)]
        for size in (196, 294, 392):
            for px, py in impossible:
                cx, cy = clamp_position(px, py, size, size, areas)
                assert any(left <= cx and top <= cy and cx + size <= right and cy + size <= bottom
                           for left, top, right, bottom in areas), (px, py, size, cx, cy)
        assert clamp_position(900, -300, areas=areas) == (900, 0)
        assert clamp_position(900, 1400, areas=areas) == (900, 1050 - WINDOW_SIZE)
        assert clamp_position(5000, -2000, areas=areas) == (3000 - WINDOW_SIZE, -413)
        # Even every intermediate point of a cross-monitor walk is clamped to
        # the union of actual displays, never merely its start and target.
        start, target = (100, 1000), (2800, -300)
        for step in range(101):
            t = step / 100.0
            px = start[0] + (target[0] - start[0]) * t
            py = start[1] + (target[1] - start[1]) * t
            cx, cy = clamp_position(px, py, areas=areas)
            assert any(left <= cx and top <= cy and cx + WINDOW_SIZE <= right and cy + WINDOW_SIZE <= bottom
                       for left, top, right, bottom in areas), (step, cx, cy)
        # --- Roaming preferences -------------------------------------------------
        assert DEFAULT_MOTION == {"speed": "slow", "interval": 30, "range": 30}
        assert sanitize_motion(None) == DEFAULT_MOTION
        assert sanitize_motion({"speed": "fast", "interval": 60, "range": 50}) == {"speed": "fast", "interval": 60, "range": 50}
        # Invalid values keep the previous setting rather than breaking the window.
        assert sanitize_motion({"speed": "turbo", "interval": 7, "range": -1}, {"speed": "medium", "interval": 15, "range": 50}) == {"speed": "medium", "interval": 15, "range": 50}
        # Short one- and three-second intervals are first-class stops; 2 and 7 are not options.
        assert sanitize_motion({"interval": 1}) == {"speed": "slow", "interval": 1, "range": 30}
        assert sanitize_motion({"interval": 3}) == {"speed": "slow", "interval": 3, "range": 30}
        assert sanitize_motion({"interval": 2}) == DEFAULT_MOTION
        for interval in MOVE_INTERVALS:
            assert sanitize_motion({"interval": interval})["interval"] == interval
        for percent in MOVE_RANGES:
            assert sanitize_motion({"range": percent})["range"] == percent
        # Same distance: slow > medium > fast duration, all bounded.
        d_slow, d_med, d_fast = (motion_duration(120, s) for s in ("slow", "medium", "fast"))
        assert d_slow > d_med > d_fast > 0
        assert abs(d_slow - 120 / 18.0) < 1e-6 and abs(d_med - 120 / 48.0) < 1e-6 and abs(d_fast - 120 / 110.0) < 1e-6
        assert motion_duration(10000, "slow") == MAX_WALK_SECONDS
        assert motion_duration(1, "fast") == MIN_WALK_SECONDS
        # Roaming region: proportional to the chosen share of the screen and inside the desktop.
        screen = (0, 0, 1536, 864)
        anchor = (1536 - WINDOW_SIZE, 864 - WINDOW_SIZE)
        r30 = roam_region(anchor, screen, 30)
        r50 = roam_region(anchor, screen, 50)
        r100 = roam_region(anchor, screen, 100)
        assert abs((r30[2] - r30[0]) - 1536 * 0.30) < 1e-6
        assert abs((r50[2] - r50[0]) - 1536 * 0.50) < 1e-6
        assert r30[2] <= 1536 - WINDOW_SIZE + 1e-6 and r30[0] >= 0 and r30[1] >= 0
        assert (r100[0], r100[1], r100[2], r100[3]) == (0.0, 0.0, 1536 - WINDOW_SIZE, 864 - WINDOW_SIZE)
        assert r100[2] - r100[0] > r50[2] - r50[0] > r30[2] - r30[0]
        # Targets stay in the region and strolls remain gentle hops.
        rng = random.Random(7)
        for _ in range(200):
            tx, ty, dist = pick_target(anchor, r30, rng)
            assert r30[0] - 1 <= tx <= r30[2] + 1 and r30[1] - 1 <= ty <= r30[3] + 1
            assert MIN_HOP - 1.5 <= dist <= MAX_HOP + 1.5
        # --- Pet size (small 0.5x / medium 1.0x / large 1.5x / xlarge 2.0x) ------
        assert SIZE_OPTIONS == ("small", "medium", "large", "xlarge")
        assert SIZE_SCALES == {"small": 0.5, "medium": 1.0, "large": 1.5, "xlarge": 2.0}
        assert DEFAULT_SIZE == "medium"
        assert sanitize_size(None) == "medium"
        assert sanitize_size("large") == "large" and sanitize_size("xlarge") == "xlarge" and sanitize_size("tiny") == "medium"
        assert pet_geometry("medium") == (196, 160, 18, 34, 2), pet_geometry("medium")
        assert pet_geometry("small") == (196, 80, 58, 115, 1), pet_geometry("small")
        assert pet_geometry("large") == (294, 240, 27, 51, 3), pet_geometry("large")
        assert pet_geometry("xlarge") == (392, 320, 36, 68, 4), pet_geometry("xlarge")
        # Sprite pixels are exactly 0.5x / 1.0x / 1.5x / 2.0x; medium stays pixel-identical to the original.
        w_m, p_m, l_m, t_m, b_m = pet_geometry("medium")
        w_s, p_s, l_s, t_s, b_s = pet_geometry("small")
        w_l, p_l, l_l, t_l, b_l = pet_geometry("large")
        w_x, p_x, l_x, t_x, b_x = pet_geometry("xlarge")
        assert p_s == p_m * 0.5 and p_l == p_m * 1.5 and p_x == p_m * 2.0
        # Bottom-centre stays centred horizontally and close to the bottom edge.
        assert abs((l_s + p_s / 2) - w_s / 2) <= 0.5 and abs((l_l + p_l / 2) - w_l / 2) <= 0.5
        assert abs((l_x + p_x / 2) - w_x / 2) <= 0.5
        assert abs((t_m + p_m + b_m) - w_m) == 0
        assert abs((t_x + p_x + b_x) - w_x) == 0
        print("desktop pet artwork OK")
        return 0
    if len(sys.argv) < 3:
        print("usage: pet_window.py <port> <state-json>", file=sys.stderr)
        return 2
    port = int(sys.argv[1])
    state = json.loads(sys.argv[2])
    PetWindow(port, state).run()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
