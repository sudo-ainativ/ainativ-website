"""Generate script-free Rive geometry. Run with python3 generate_feather.py."""

from pathlib import Path
import math
import random


random.seed(731)
layers = []
points = []


def number(value):
    return f"{value:.4f}"


def vertex(point, incoming=None, outgoing=None):
    points.append(point)
    attrs = f'x="{number(point[0])}" y="{number(point[1])}"'
    for label, handle in (("in", incoming), ("out", outgoing)):
        if handle is not None:
            points.append(handle)
            dx, dy = handle[0] - point[0], handle[1] - point[1]
            attrs += f' {label}Rotation="{number(math.atan2(dy, dx))}" {label}Distance="{number(math.hypot(dx, dy))}"'
    return f"<CubicDetachedVertex {attrs}/>"


def paint(colors, start=(180, 140), end=(420, 490)):
    if len(colors) == 1:
        return f'<SolidColor colorValue="{colors[0]}"/>'
    stops = "".join(f'<GradientStop position="{i / (len(colors) - 1):.4f}" colorValue="{color}"/>' for i, color in enumerate(colors))
    return f'<LinearGradient startX="{start[0]}" startY="{start[1]}" endX="{end[0]}" endY="{end[1]}">{stops}</LinearGradient>'


def curve(name, p0, p1, p2, p3, colors, width, tapered=False):
    if tapered:
        # Exact Bezier subdivision keeps the narrowing sections continuous.
        def at(t):
            return tuple((1-t)**3*p0[k] + 3*(1-t)**2*t*p1[k] + 3*(1-t)*t*t*p2[k] + t**3*p3[k] for k in (0, 1))

        def tangent(t):
            return tuple(3*(1-t)**2*(p1[k]-p0[k]) + 6*(1-t)*t*(p2[k]-p1[k]) + 3*t*t*(p3[k]-p2[k]) for k in (0, 1))

        for j, (a, b, weight) in enumerate(((0, .48, 1), (.48, .78, .65), (.78, 1, .28))):
            start, end = at(a), at(b)
            d0, d1 = tangent(a), tangent(b)
            curve(f"{name} taper {j}", start,
                  tuple(start[k] + d0[k]*(b-a)/3 for k in (0, 1)),
                  tuple(end[k] - d1[k]*(b-a)/3 for k in (0, 1)), end, colors, width*weight)
        return
    layers.append(f'<Shape name="{name}"><PointsPath>{vertex(p0, outgoing=p1)}{vertex(p3, incoming=p2)}</PointsPath><Stroke thickness="{number(width)}" cap="round">{paint(colors, p0, p3)}</Stroke></Shape>')


def contour(name, rx, ry, cy, colors, kidney=False):
    # Slightly pear-shaped ocellus rather than a stack of mechanical ellipses.
    anchors = []
    for i in range(48):
        a = math.tau * i / 48
        notch = math.exp(-((a - math.pi / 2) / .43) ** 2) if kidney else 0
        ripple = 1 + .012 * math.sin(7*a) + .008 * math.cos(11*a)
        anchors.append((300 + rx * math.cos(a) * (1 - .17 * math.sin(a)) * ripple + (5 * math.sin(a) if kidney else 0),
                        cy + ry * (math.sin(a) * ripple - .48 * notch)))
    verts = []
    for i, p in enumerate(anchors):
        before, after = anchors[(i - 1) % 48], anchors[(i + 1) % 48]
        tangent = ((after[0] - before[0]) / 6, (after[1] - before[1]) / 6)
        verts.append(vertex(p, (p[0] - tangent[0], p[1] - tangent[1]), (p[0] + tangent[0], p[1] + tangent[1])))
    layers.append(f'<Shape name="{name}"><PointsPath isClosed="true">{"".join(verts)}</PointsPath><Fill>{paint(colors, (240, 145), (365, 360))}</Fill></Shape>')


# Author back-to-front, then reverse once for Rive's first-sibling-on-top order.
palettes = [
    ["B35E6035", "DC9E9250", "BD7E8341", "487B8547"],
    ["A369713C", "DD8D9450", "C6AD9750", "508E783F"],
    ["A3556940", "D59A9852", "B16F814C", "405B7244"],
    ["A0756136", "DBB49D5C", "C18A8148", "506B8850"],
    ["B1697040", "D595A060", "C09A8950", "405A7040"],
]
for side in (-1, 1):
    for i in range(290):
        t = i / 289
        y = 612 - 426 * t
        spread = 26 + 154 * math.sin(math.pi * t * .88) ** .8
        spread *= 1 + .045 * math.sin(i * .53) + random.uniform(-.075, .065)
        spread *= 1 if side < 0 else .94
        tip_y = y - 74 - 65 * t + random.uniform(-11, 11)
        shaft_x = 300 + 10 * math.sin((y - 180) / 570 * math.pi)
        start = (shaft_x, y)
        end = (300 + side * spread, tip_y)
        curve(f"Vane {'L' if side < 0 else 'R'} {i:03}", start,
              (shaft_x + side * spread * .43, y - 18),
              (end[0] + side * (12 + 10 * t), tip_y + 53), end,
               palettes[(i + (2 if side == 1 else 0)) % len(palettes)], random.uniform(.48, .86), tapered=True)
        if i % 3 == 0:
            curve(f"Split silk {side} {i}", (end[0] - side * 20, tip_y + 40),
                  (end[0] - side * 4, tip_y + 23), (end[0] + side * 5, tip_y + 6),
                  (end[0] + side * random.uniform(3, 10), tip_y - random.uniform(5, 12)),
                   ["708E9C63"], .34, tapered=True)

# Fine crown filaments close the airy fan above the eye.
for i in range(125):
    a = math.pi + math.pi * i / 124
    reach = random.uniform(.93, 1.07)
    end = (300 + 153 * math.cos(a) * reach, 210 + 147 * math.sin(a) * reach)
    curve(f"Crown silk {i:03}", (300 + 65 * math.cos(a), 267 + 85 * math.sin(a)),
          (300 + 140 * math.cos(a), 210 + 80 * math.sin(a)),
           (end[0] + 12 * math.cos(a), end[1] + 30), end, palettes[i % 5], random.uniform(.4, .7), tapered=True)

curve("Bronze rachis", (300, 750), (327, 583), (303, 420), (300, 165), ["FFAF935C", "FF9B985D", "80577846"], 2.1)
curve("Shaft light", (299.5, 748), (324.5, 582), (301.5, 420), (299.5, 166), ["BFE3D5A0", "857EB29A", "205A986E"], .65)

# The bronze perimeter is individual barbs, never a filled leaf silhouette.
for i in range(440):
    a = math.tau * i / 440
    radius = random.uniform(.94, 1.09)
    start = (300 + 70 * math.cos(a), 242 + 91 * math.sin(a))
    end = (300 + 104 * radius * math.cos(a) * (1 - .13 * math.sin(a)), 249 + 132 * radius * math.sin(a))
    curve(f"Bronze eye fringe {i:03}", start,
          (start[0] + (end[0]-start[0])*.36, start[1] + (end[1]-start[1])*.22),
          (start[0] + (end[0]-start[0])*.8, start[1] + (end[1]-start[1])*.72), end,
          [["FF69824A", "E6B49B50", "7087733A"], ["FF7D9855", "ED978341", "606C743C"]][i % 2], random.uniform(.65, 1.05), tapered=True)
contour("Ocellus emerald", 76, 98, 242, ["FF3C8D64", "FF3BBA9C", "FF176F66", "FF6A924B"])
contour("Ocellus turquoise", 64, 83, 240, ["FF55D9BF", "FF24AFB2", "FF198593", "FF54B395"])
contour("Ocellus cobalt", 47, 65, 235, ["FF176C9D", "FF155C99", "FF23408C", "FF127E97"])
for i in range(240):
    a = math.tau * i / 240
    radius = random.uniform(.81, .98)
    p0 = (300 + 51 * math.cos(a), 240 + 72 * math.sin(a))
    end = (300 + 100 * radius * math.cos(a) * (1 - .13 * math.sin(a)), 249 + 127 * radius * math.sin(a))
    curve(f"Eye iridescent grain {i:03}", p0,
          (p0[0] + (end[0] - p0[0]) * .38, p0[1] + (end[1] - p0[1]) * .25),
          (p0[0] + (end[0] - p0[0]) * .72, p0[1] + (end[1] - p0[1]) * .78), end,
          [["505BDDCE"], ["508EDD81"], ["60765826"], ["487AE4B1"]][i % 4], .4)
contour("Ocellus midnight heart", 35, 47, 231, ["FF061326", "FF091A39", "FF102951"], kidney=True)
# Short cobalt crescents give the dark center a velvety, non-glossy edge.
for i in range(24):
    a = .12 + i * math.pi / 27
    p0 = (300 + 35 * math.cos(a), 231 + 50 * math.sin(a))
    end = (300 + 41 * math.cos(a + .025), 233 + 57 * math.sin(a + .025))
    curve(f"Cobalt nap {i}", p0, p0, end, end, ["602769AE"], .5)

# Bound every control point over the entire sway, including stroke clearance.
# A Bezier stays inside its control hull; rotation extrema are checked as well.
baseline, sway = math.radians(20), math.radians(1.1)
bounds = []
for x, y in points:
    angles = [baseline - sway, baseline + sway]
    phase = math.atan2(y - 750, x - 300)
    angles += [k * math.pi / 2 - phase for k in range(-4, 5)
               if baseline - sway <= k * math.pi / 2 - phase <= baseline + sway]
    for angle in angles:
        xx = 175 + (x - 300) * math.cos(angle) - (y - 750) * math.sin(angle)
        yy = 750 + (x - 300) * math.sin(angle) + (y - 750) * math.cos(angle)
        assert 10 < xx < 590 and 10 < yy < 790, (xx, yy)
        bounds.append((xx, yy))

keys = "\n".join(f'<KeyFrameDouble frame="{frame}" value="{number(baseline + sway * math.sin(math.tau * frame / 480))}" interpolationType="linear"/>' for frame in range(0, 481, 8))
rml = f'''<Rive version="1" kind="fragment">
  <!-- Generated by generate_feather.py; no embedded runtime scripts. -->
  <Artboard width="600" height="800" name="Artboard" id="0:2" defaultStateMachineId="0:7" styleId="0:5">
    <LayoutComponentStyle name="Artboard Style" id="0:5"/>
    <Node x="175" y="750" rotation="{number(baseline)}" name="Feather base pivot" id="0:20">
      <Node x="-300" y="-750" name="Feather artwork">
        {chr(10).join(reversed(layers))}
      </Node>
    </Node>
    <StateMachine name="State Machine 1" id="0:7">
      <StateMachineLayer name="Gentle breeze" id="0:8">
        <AnyState x="200" y="-120"/>
        <ExitState x="400" y="-120"/>
        <EntryState x="0" y="0"><StateTransition stateToId="0:12"/></EntryState>
        <AnimationState x="200" y="0" animationId="0:6" id="0:12"/>
      </StateMachineLayer>
    </StateMachine>
    <LinearAnimation name="Living shimmer" id="0:6" fps="60" duration="480" loopValue="loop">
      <KeyedObject objectId="0:20"><KeyedProperty propertyKey="15">
        {keys}
      </KeyedProperty></KeyedObject>
    </LinearAnimation>
  </Artboard>
</Rive>
'''
Path(__file__).with_name("scene.rml").write_text(rml, encoding="utf-8")
print(f"Generated {len(layers)} shapes on transparent 600x800 artboard; sway bounds checked.")
print(f"Full-sway control bounds: x={min(p[0] for p in bounds):.2f}..{max(p[0] for p in bounds):.2f}, y={min(p[1] for p in bounds):.2f}..{max(p[1] for p in bounds):.2f}")
