"""Colour the cleaned example 2 to match cinematic.html (Layers, dark mode).

Values come straight from that shader:
  NAVY = #07111f, DEEP = #02060d, MID = #10348c (restrained midnight blue)
  sky  = mix(NAVY, MID*0.55, haze*0.22), haze peaks 66% up from the bottom
  vignette factor = mix(0.58, 1.0, smoothstep(1.0, 0.2, |q|)), q.x *= aspect*0.75
  floor = DEEP*0.6, grain ~ +-9/255 in the shadows

Outputs (in luts/):
  cinematic-blue.cube  luma -> DEEP/NAVY -> MID ramp for the video
  sky.ppm              the haze gradient (RGB)
  vignette.pgm         the vignette multiplier (gray)
"""
import math

NAVY = (7, 17, 31)
DEEP = (2, 6, 13)
MID = (16, 52, 140)

# cleaned clip: fill sits at ~17/255, 99.9th percentile at ~86/255
IN_BLACK = 17 / 255
IN_WHITE = 86 / 255
GAMMA = 0.85

# ramp, measured against the live page (p50 #061123, p90 #071c50, max #143075)
def sc(c, k):
    return tuple(v * k for v in c)

STOPS = [
    (0.00, NAVY),
    (0.45, sc(MID, 0.40)),
    (0.80, sc(MID, 0.70)),
    (1.00, sc(MID, 1.10)),
]
SIZE = 33
W, H = 960, 540  # gradient images, upscaled smoothly by ffmpeg


def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb(c):
    c = max(0.0, min(1.0, c))
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def ramp(t):
    t = max(0.0, min(1.0, t))
    for (p0, a), (p1, b) in zip(STOPS, STOPS[1:]):
        if t <= p1:
            f = (t - p0) / (p1 - p0)
            f = f * f * (3 - 2 * f)
            return tuple(srgb(lin(x) + (lin(y) - lin(x)) * f) for x, y in zip(a, b))
    return tuple(srgb(lin(v)) for v in STOPS[-1][1])


def smoothstep(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3 - 2 * t)


with open("luts/cinematic-blue.cube", "w") as fh:
    fh.write("LUT_3D_SIZE %d\n" % SIZE)
    n = SIZE - 1
    for b in range(SIZE):
        for g in range(SIZE):
            for r in range(SIZE):
                l = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                t = max(0.0, (l - IN_BLACK) / (IN_WHITE - IN_BLACK)) ** GAMMA
                fh.write("%.6f %.6f %.6f\n" % ramp(t))

sky = bytearray()
vig = bytearray()
aspect = W / H
for y in range(H):
    uvy = 1.0 - (y + 0.5) / H          # shader uv.y runs bottom -> top
    haze = math.exp(-abs(uvy - 0.66) * 5.0) * 0.22
    col = [NAVY[i] + (MID[i] * 0.55 - NAVY[i]) * haze for i in range(3)]
    qy = (y + 0.5) / H - 0.5
    for x in range(W):
        sky += bytes(round(c) for c in col)
        qx = ((x + 0.5) / W - 0.5) * aspect * 0.75
        v = smoothstep(1.0, 0.2, math.hypot(qx, qy))
        vig.append(round((0.58 + 0.42 * v) * 255))

with open("luts/sky.ppm", "wb") as fh:
    fh.write(b"P6 %d %d 255\n" % (W, H))
    fh.write(sky)
with open("luts/vignette.pgm", "wb") as fh:
    fh.write(b"P5 %d %d 255\n" % (W, H))
    fh.write(vig)
print("wrote luts/cinematic-blue.cube, luts/sky.ppm, luts/vignette.pgm")
