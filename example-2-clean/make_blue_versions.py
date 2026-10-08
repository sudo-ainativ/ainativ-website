"""Three blue colourways for example-2-no-numbers.mp4 (light kept, numbers removed).

Brand colours (brand.html):
  Midnight     #07111F   base
  Signal Blue  #1257FF   primary
  Mist         #F2F6FA / White #FFFFFF
Cinematic blue comes from cinematic.html "Layers": MID #10348C, DEEP #02060D.

The top of the clip is one bright wash: the white light in the centre
(luma ~195-233) sits inside a wide grey halo (luma ~85-195). In the first
version that halo mapped to blue, giving a blue band next to the white.

Now each ramp is a "knee": everything below KNEE stays dark Midnight, and only
the light itself (above KNEE) rises steeply to white. So the halo goes dark and
the white light sits directly on Midnight, with no blue between them.
The dome (luma below ~85) keeps a little of the version's blue so its shape
still reads.

  cinematic  dome -> MID tint, light -> soft blue-white
  signal     dome -> Signal Blue tint, light -> White
  midnight   dome -> deep navy, light -> muted blue-white

Writes luts/<name>.cube
"""

DEEP = (2, 6, 13)
MIDNIGHT = (7, 17, 31)
MID = (16, 52, 140)
SIGNAL = (18, 87, 255)
WHITE = (255, 255, 255)

# Input luma (0-255) landmarks, measured on example-2-no-numbers.mp4
DOME_HI = 85     # top of the dome / lower scene
KNEE = 190       # where the white light begins; halo below this goes dark
LIGHT_HI = 233   # brightest point of the light

VERSIONS = {
    # light colours are kept near-neutral so the edge fades navy -> white,
    # never through a blue band
    "cinematic": dict(dome=(10, 30, 80),  halo=MIDNIGHT, light=(228, 233, 242), knee=196),
    "signal":    dict(dome=(12, 48, 150), halo=MIDNIGHT, light=WHITE,           knee=190),
    "midnight":  dict(dome=(8, 24, 64),   halo=DEEP,     light=(176, 184, 200), knee=198),
}
SIZE = 65   # finer LUT so the knee stays a clean edge


def lin(c):
    c /= 255
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def srgb(c):
    c = max(0.0, min(1.0, c))
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def mix(a, b, f):
    return tuple(srgb(lin(x) + (lin(y) - lin(x)) * f) for x, y in zip(a, b))


def smooth(e0, e1, x):
    t = max(0.0, min(1.0, (x - e0) / (e1 - e0)))
    return t * t * (3 - 2 * t)


def colour(cfg, l):
    v = l * 255
    base = tuple(c / 255 for c in MIDNIGHT)
    # dome: midnight -> a little blue, peaking at DOME_HI
    dome = smooth(10, DOME_HI, v) * (1 - smooth(DOME_HI, DOME_HI + 40, v))
    c = mix(MIDNIGHT, cfg["dome"], dome)
    # halo (DOME_HI .. KNEE): settle to the halo colour, i.e. dark, no blue
    halo = smooth(DOME_HI, DOME_HI + 40, v)
    c = tuple(x + (y - x) * halo for x, y in zip(c, tuple(k / 255 for k in cfg["halo"])))
    # light: from the knee straight up to the version's white
    knee = cfg.get("knee", KNEE)
    lift = smooth(knee - 4, LIGHT_HI - 4, v) ** 0.8
    if lift <= 0:
        return c
    light_c = tuple(k / 255 for k in cfg["light"])
    return tuple(x + (y - x) * lift for x, y in zip(c, light_c))


for name, cfg in VERSIONS.items():
    path = "luts/%s.cube" % name
    with open(path, "w") as fh:
        fh.write("LUT_3D_SIZE %d\n" % SIZE)
        n = SIZE - 1
        for b in range(SIZE):
            for g in range(SIZE):
                for r in range(SIZE):
                    l = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                    fh.write("%.6f %.6f %.6f\n" % colour(cfg, l))
    print("wrote", path)
