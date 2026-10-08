"""Wave LUTs for the landing background.

Maps input luma to a blue ramp so the moving curves read clearly blue.
  cinematic : Deep #02060D -> Cinematic MID #10348C -> soft blue-white
  signal    : Midnight #07111F -> Signal Blue #1257FF -> white
Writes ../tools/luts/wave-<name>.cube
"""
import os

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "luts")
os.makedirs(OUT, exist_ok=True)

STOPS = {
    "cinematic": [
        (0.00, (0, 0, 0)),
        (0.04, (2, 6, 13)),
        (0.22, (10, 30, 82)),
        (0.45, (16, 52, 140)),
        (0.70, (44, 98, 200)),
        (0.90, (150, 182, 236)),
        (1.00, (228, 236, 248)),
    ],
    "signal": [
        (0.00, (0, 0, 0)),
        (0.04, (4, 10, 22)),
        (0.20, (8, 32, 105)),
        (0.42, (18, 87, 255)),
        (0.68, (70, 135, 255)),
        (0.88, (175, 205, 255)),
        (1.00, (255, 255, 255)),
    ],
}
SIZE = 33


def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb(c):
    c = max(0.0, min(1.0, c))
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def ramp(stops, l):
    for (p0, c0), (p1, c1) in zip(stops, stops[1:]):
        if l <= p1:
            t = (l - p0) / (p1 - p0) if p1 > p0 else 0
            t = t * t * (3 - 2 * t)
            return tuple(srgb(lin(a) + (lin(b) - lin(a)) * t) for a, b in zip(c0, c1))
    return tuple(c / 255 for c in stops[-1][1])


for name, stops in STOPS.items():
    n = SIZE - 1
    with open(os.path.join(OUT, "wave-%s.cube" % name), "w") as fh:
        fh.write("LUT_3D_SIZE %d\n" % SIZE)
        for b in range(SIZE):
            for g in range(SIZE):
                for r in range(SIZE):
                    l = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                    fh.write("%.6f %.6f %.6f\n" % ramp(stops, l))
    print("wrote wave-%s.cube" % name)
