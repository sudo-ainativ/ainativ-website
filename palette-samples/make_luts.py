"""Generate gradient-map 3D LUTs (.cube) from the brand palette.

Each LUT maps a pixel's luminance onto a multi-stop colour ramp, so the
video's motion and detail are kept while the colours become the palette.
"""
import os

PALETTE = {
    "navy": "#07111f",
    "teal": "#075b4c",
    "blue": "#1257ff",
    "mist": "#f2f6fa",
    "white": "#ffffff",
}

# name -> list of (position 0..1, palette key)
RAMPS = {
    "midnight-blue": [(0.0, "navy"), (0.55, "blue"), (1.0, "white")],
    "midnight-teal": [(0.0, "navy"), (0.6, "teal"), (1.0, "mist")],
    "full-spectrum": [(0.0, "navy"), (0.35, "teal"), (0.7, "blue"), (1.0, "white")],
    "teal-to-blue": [(0.0, "teal"), (0.6, "blue"), (1.0, "white")],
}

SIZE = 33


def hex_to_rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i + 2], 16) / 255.0 for i in (0, 2, 4))


def to_linear(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def to_srgb(c):
    c = max(0.0, min(1.0, c))
    return c * 12.92 if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def sample(stops, t):
    t = max(0.0, min(1.0, t))
    for (p0, k0), (p1, k1) in zip(stops, stops[1:]):
        if t <= p1:
            f = 0.0 if p1 == p0 else (t - p0) / (p1 - p0)
            # smoothstep for softer transitions between stops
            f = f * f * (3 - 2 * f)
            a, b = hex_to_rgb(PALETTE[k0]), hex_to_rgb(PALETTE[k1])
            # interpolate in linear light to avoid muddy midtones
            return tuple(
                to_srgb(to_linear(x) + (to_linear(y) - to_linear(x)) * f)
                for x, y in zip(a, b)
            )
    return hex_to_rgb(PALETTE[stops[-1][1]])


def write_cube(path, stops):
    with open(path, "w") as fh:
        fh.write(f'TITLE "{os.path.basename(path)}"\n')
        fh.write(f"LUT_3D_SIZE {SIZE}\n")
        n = SIZE - 1
        # .cube order: red varies fastest
        for b in range(SIZE):
            for g in range(SIZE):
                for r in range(SIZE):
                    luma = 0.2126 * r / n + 0.7152 * g / n + 0.0722 * b / n
                    out = sample(stops, luma)
                    fh.write("%.6f %.6f %.6f\n" % out)


if __name__ == "__main__":
    os.makedirs("luts", exist_ok=True)
    for name, stops in RAMPS.items():
        write_cube(os.path.join("luts", name + ".cube"), stops)
        print("wrote", name)
