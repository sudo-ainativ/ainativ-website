"""Render stylistically different treatments of both videos, all locked to
the same 5-colour brand palette.

Styles
  poster   flat screen-print bands (hard steps, no gradients)
  light    inverted editorial "light mode" on the mist background
  contour  topographic contour lines over a dark teal wash
  bloom    neon glow: highlights bloom in blue over navy
  led      chunky LED / pixel board with a navy grid
  dither   retro ordered (Bayer) dithering, strictly palette colours only

Usage: python3 make_styles.py [style ...]   (default: all styles)
"""
import os
import subprocess
import sys

FF = os.path.expanduser("~/.local/ffmpeg/ffmpeg-7.0.2-amd64-static/ffmpeg")

PALETTE = {
    "navy": "#07111f",
    "teal": "#075b4c",
    "blue": "#1257ff",
    "mist": "#f2f6fa",
    "white": "#ffffff",
}

SOURCES = {
    "example-one": "/home/gokul/ai-nativ/vesper/example-one.mp4",
    "example-2": "/home/gokul/ai-nativ/evolve/example 2.mp4",
}

# Per-video tone normalisation, measured from the clips' luma distribution.
#   lo / hi  : black / white points (0-255)
#   gamma    : lifts mids so both clips land in a similar range
#   bands    : luma thresholds (0-255) for the 5 hard poster bands
TONE = {
    "example-one": dict(lo=4, hi=216, gamma=0.40, bands=(20, 55, 100, 165)),
    "example-2": dict(lo=2, hi=233, gamma=0.60, bands=(40, 110, 175, 215)),
}

SIZE = 33
LUT_DIR = "luts-styles"
OUT_DIR = "styles"


# ---------- colour helpers ----------
def rgb(key):
    h = PALETTE[key].lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


def lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb(c):
    c = max(0.0, min(1.0, c))
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def ramp(stops, t, smooth=True):
    t = max(0.0, min(1.0, t))
    for (p0, k0), (p1, k1) in zip(stops, stops[1:]):
        if t <= p1:
            f = 0.0 if p1 == p0 else (t - p0) / (p1 - p0)
            if smooth:
                f = f * f * (3 - 2 * f)
            a, b = rgb(k0), rgb(k1)
            return tuple(srgb(lin(x) + (lin(y) - lin(x)) * f) for x, y in zip(a, b))
    return rgb(stops[-1][1])


def normalise(l, tone):
    lo, hi = tone["lo"] / 255.0, tone["hi"] / 255.0
    t = max(0.0, min(1.0, (l - lo) / (hi - lo)))
    return t ** tone["gamma"]


def write_cube(path, fn):
    n = SIZE - 1
    with open(path, "w") as fh:
        fh.write(f"LUT_3D_SIZE {SIZE}\n")
        for b in range(SIZE):
            for g in range(SIZE):
                for r in range(SIZE):
                    l = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                    fh.write("%.6f %.6f %.6f\n" % fn(l))


# ---------- per-style LUTs ----------
def build_luts(video):
    tone = TONE[video]
    order = ["navy", "teal", "blue", "mist", "white"]
    th = [x / 255.0 for x in tone["bands"]]

    def poster(l):
        for i, t in enumerate(th):
            if l < t:
                return rgb(order[i])
        return rgb(order[-1])

    def light(l):
        t = normalise(l, tone)
        return ramp([(0.0, "mist"), (0.45, "blue"), (0.8, "navy"), (1.0, "navy")], t)

    def contour_bands(l):  # 12 grey steps; edges between them become the lines
        t = normalise(l, tone)
        v = min(11, int(t * 12)) / 11.0
        return (v, v, v)

    def contour_wash(l):  # dim navy -> teal base under the lines
        t = normalise(l, tone)
        return ramp([(0.0, "navy"), (1.0, "teal")], t * 0.85)

    def bloom(l):
        t = normalise(l, tone)
        return ramp([(0.0, "navy"), (0.55, "navy"), (0.85, "blue"), (1.0, "mist")], t)

    def spectrum(l):  # smooth input for the dither pass
        t = normalise(l, tone)
        return ramp([(0.0, "navy"), (0.35, "teal"), (0.7, "blue"), (1.0, "white")], t)

    luts = {
        "poster": poster,
        "light": light,
        "contour-bands": contour_bands,
        "contour-wash": contour_wash,
        "bloom": bloom,
        "spectrum": spectrum,
    }
    paths = {}
    for name, fn in luts.items():
        p = os.path.join(LUT_DIR, f"{video}_{name}.cube")
        write_cube(p, fn)
        paths[name] = p
    return paths


def write_palette_image(path):
    """16x16 PPM (256 entries) containing only the 5 palette colours."""
    cols = [tuple(round(c * 255) for c in rgb(k)) for k in PALETTE]
    with open(path, "wb") as fh:
        fh.write(b"P6 16 16 255\n")
        for i in range(256):
            fh.write(bytes(cols[i % len(cols)]))


# ---------- filter graphs ----------
F32 = "format=gbrpf32le"


def graph(style, L):
    if style == "poster":
        return f"[0:v]{F32},lut3d=file={L['poster']}:interp=nearest,format=yuv420p[out]"
    if style == "light":
        return f"[0:v]{F32},lut3d=file={L['light']}:interp=tetrahedral,format=yuv420p[out]"
    if style == "contour":
        # Edge mask from 12 hard luma steps -> blue lines merged over a dim
        # navy/teal wash. maskedmerge avoids a gray->float LUT conversion.
        return (
            f"[0:v]split[a][b];"
            f"[a]{F32},lut3d=file={L['contour-bands']}:interp=nearest,format=gray,"
            f"gblur=sigma=1.2,edgedetect=low=0.02:high=0.06,dilation,format=gbrp[mask];"
            f"[b]{F32},lut3d=file={L['contour-wash']}:interp=tetrahedral,format=gbrp[wash];"
            f"color=c={PALETTE['blue']}:s=1920x1080:r=24,format=gbrp[ink];"
            f"[wash][ink][mask]maskedmerge,format=yuv420p[out]"
        )
    if style == "bloom":
        return (
            f"[0:v]{F32},lut3d=file={L['bloom']}:interp=tetrahedral,format=gbrp,split[base][g];"
            f"[g]gblur=sigma=38[glow];"
            f"[base][glow]blend=all_mode=screen:all_opacity=0.85,format=yuv420p[out]"
        )
    if style == "led":
        return (
            f"[0:v]scale=160:90:flags=area,{F32},lut3d=file={L['poster']}:interp=nearest,"
            f"format=gbrp,scale=1920:1080:flags=neighbor,"
            f"drawgrid=w=12:h=12:t=2:c=0x07111f@1,format=yuv420p[out]"
        )
    if style == "dither":
        return (
            f"[0:v]scale=480:270:flags=area,{F32},lut3d=file={L['spectrum']}:interp=tetrahedral,"
            f"format=rgb24[s];"
            f"[s][1:v]paletteuse=dither=bayer:bayer_scale=1:diff_mode=none,"
            f"scale=1920:1080:flags=neighbor,format=yuv420p[out]"
        )
    raise ValueError(style)


STYLES = ["poster", "light", "contour", "bloom", "led", "dither"]


def render(video, style, luts, palette_img):
    out = os.path.join(OUT_DIR, f"{video}_{style}.mp4")
    cmd = [FF, "-hide_banner", "-v", "error", "-y", "-i", SOURCES[video]]
    if style == "dither":
        cmd += ["-i", palette_img]
    # Standard 4:2:0 High profile so every browser can play the files.
    # Hard-edged styles get a slightly lower CRF and a bitrate cap.
    hard = style in ("poster", "led", "dither")
    cmd += [
        "-filter_complex", graph(style, luts), "-map", "[out]",
        "-c:v", "libx264", "-preset", "slow", "-crf", "17" if hard else "18",
        "-maxrate", "14M", "-bufsize", "28M",
        "-pix_fmt", "yuv420p", "-profile:v", "high",
        "-movflags", "+faststart", "-an", out,
    ]
    subprocess.run(cmd, check=True)
    print("ok", out)


if __name__ == "__main__":
    os.makedirs(LUT_DIR, exist_ok=True)
    os.makedirs(OUT_DIR, exist_ok=True)
    pal = os.path.join(LUT_DIR, "palette16.ppm")
    write_palette_image(pal)
    wanted = sys.argv[1:] or STYLES
    for video in SOURCES:
        luts = build_luts(video)
        for style in wanted:
            render(video, style, luts, pal)
