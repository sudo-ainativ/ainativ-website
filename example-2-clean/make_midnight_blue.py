"""Midnight-blue gradient map for the cleaned example 2.

Same ramp as palette-samples' midnight-blue (navy -> blue -> white), but the
input range is normalised to the cleaned clip. With the white light removed,
the clip only reaches ~86/255, so the original LUT stayed almost all navy.

  IN_BLACK : luma treated as black (the flat fill is ~17/255)
  IN_WHITE : luma treated as full white (99.9th percentile of the clean clip)
  GAMMA    : < 1 lifts the dome detail toward blue
"""

NAVY = (7, 17, 31)      # #07111f
BLUE = (18, 87, 255)    # #1257ff
WHITE = (255, 255, 255)

IN_BLACK = 17 / 255
IN_WHITE = 86 / 255
GAMMA = 0.75
STOPS = [(0.0, NAVY), (0.72, BLUE), (1.0, WHITE)]
SIZE = 33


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
    return tuple(c / 255 for c in STOPS[-1][1])


with open("luts/midnight-blue-clean.cube", "w") as fh:
    fh.write("LUT_3D_SIZE %d\n" % SIZE)
    n = SIZE - 1
    for b in range(SIZE):
        for g in range(SIZE):
            for r in range(SIZE):
                l = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                t = max(0.0, (l - IN_BLACK) / (IN_WHITE - IN_BLACK)) ** GAMMA
                fh.write("%.6f %.6f %.6f\n" % ramp(t))
print("wrote luts/midnight-blue-clean.cube")
