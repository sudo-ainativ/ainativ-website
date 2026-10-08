#!/usr/bin/env python3
"""Generates scene.rml for the Ascent workflow. No scripts, pure RML."""
from xml.sax.saxutils import quoteattr

W, H = 1280, 720
FPS = 60
DURATION = 720  # frames, 12s loop

NAVY, CARD, EDGE = "FF07111F", "FF0C1828", "FF22324A"
TEAL, BLUE, GREEN = "FF16A996", "FF1F74CC", "FF075B4C"
WHITE, MUTED, DIM = "FFF2F6FA", "FF9AA9BC", "FF5F7088"

_next = [100]


def nid():
    _next[0] += 1
    return f"0:{_next[0]}"


FONT_SANS, FONT_SERIF, FONT_MONO, FONT_MONOM = "0:10", "0:11", "0:12", "0:13"


def q(s):
    return quoteattr(s)


def node(children, x=0, y=0, name="Group", id=None, opacity=None):
    """children are listed back-to-front; Rive draws the first sibling on top."""
    a = f'x="{x}" y="{y}" name={q(name)}'
    if id:
        a += f' id="{id}"'
    if opacity is not None:
        a += f' opacity="{opacity}"'
    return f"<Node {a}>\n" + "\n".join(reversed(children)) + "\n</Node>"


def rect(x, y, w, h, r=0, fill=None, stroke=None, sw=1, name="Rect", id=None):
    paint = ""
    if stroke:
        paint += f'<Stroke thickness="{sw}" name="Stroke"><SolidColor colorValue="{stroke}" name="C"/></Stroke>'
    if fill:
        paint += f'<Fill name="Fill"><SolidColor colorValue="{fill}" name="C"/></Fill>'
    ida = f' id="{id}"' if id else ""
    return (
        f'<Shape x="{x}" y="{y}" name={q(name)}{ida}>'
        f'<Rectangle width="{w}" height="{h}" originX="0" originY="0" linkCornerRadius="true" cornerRadiusTL="{r}"/>'
        f"{paint}</Shape>"
    )


def circle(cx, cy, r, fill=None, stroke=None, sw=1, name="Dot", id=None):
    paint = ""
    if stroke:
        paint += f'<Stroke thickness="{sw}" name="Stroke"><SolidColor colorValue="{stroke}" name="C"/></Stroke>'
    if fill:
        paint += f'<Fill name="Fill"><SolidColor colorValue="{fill}" name="C"/></Fill>'
    ida = f' id="{id}"' if id else ""
    return (
        f'<Shape x="{cx}" y="{cy}" name={q(name)}{ida}>'
        f'<Ellipse width="{2*r}" height="{2*r}"/>{paint}</Shape>'
    )


def line(x1, y1, x2, y2, color, sw=2, name="Line", id=None, cap="round"):
    ida = f' id="{id}"' if id else ""
    return (
        f'<Shape name={q(name)}{ida}><PointsPath>'
        f'<CubicDetachedVertex x="{x1}" y="{y1}" outRotation="0" outDistance="0" inRotation="0" inDistance="0"/>'
        f'<CubicDetachedVertex x="{x2}" y="{y2}" outRotation="0" outDistance="0" inRotation="0" inDistance="0"/>'
        f'</PointsPath><Stroke thickness="{sw}" cap="{cap}" name="Stroke"><SolidColor colorValue="{color}" name="C"/></Stroke></Shape>'
    )


def text(x, y, s, size, color, font=FONT_SANS, ox=0.0, oy=0.0, width=None, lh=None, ls=0, name=None):
    sid = nid()
    size_attrs = f'sizingValue="fixed" width="{width}" height="{size * 4}" wrapValue="wrap"' if width else 'sizingValue="autoWidth"'
    extra = ""
    if lh:
        extra += f' lineHeight="{lh}"'
    if ls:
        extra += f' letterSpacing="{ls}"'
    return (
        f'<Text x="{x}" y="{y}" originX="{ox}" originY="{oy}" {size_attrs} name={q(name or s[:24])}>'
        f'<TextStylePaint fontSize="{size}" fontAssetId="{font}"{extra} name="Style" id="{sid}">'
        f'<Fill name="Fill"><SolidColor colorValue="{color}" name="C"/></Fill></TextStylePaint>'
        f'<TextValueRun styleId="{sid}" text={q(s)} name="Run"/></Text>'
    )


# ---- layout ---------------------------------------------------------------
CARD_W, CARD_H, GAP, MARGIN = 272, 330, 24, 60
CARD_Y = 208
cx = [MARGIN + i * (CARD_W + GAP) for i in range(4)]
centers = [x + CARD_W / 2 for x in cx]
RAIL_Y = 572
BAND_Y = 608

stages = [
    ("01", "Context", "Goals, constraints and the systems you already run, read as evidence."),
    ("02", "Evidence", "Every figure carries an honest tag, so no one mistakes a guess for a measure."),
    ("03", "Decision", "A ranked portfolio. Fund what is ready, prove what is promising, wait on the rest."),
    ("04", "Delivery and proof", "The funded case stays attached to the build, then to the result."),
]
captions = [
    "Context: connected systems are read-only evidence, not a new estate.",
    "Evidence: each number is tagged Measured, Sample or Estimated.",
    "Decision: opportunities ranked by value, VERTEX readiness and TCO.",
    "Delivery: build, prove, then improve, expand, pause or retire.",
]

anims = []  # (objectId, propertyKey, [(frame, value)])


def track(obj, prop, keys):
    anims.append((obj, prop, keys))


START = [40 + i * 160 for i in range(4)]
IN, HOLD, OUT = 30, 120, 24


def window(base, peak, s, delay=0):
    s = s + delay
    return [(0, base), (s, base), (s + IN, peak), (s + IN + HOLD - delay, peak), (s + IN + HOLD - delay + OUT, base), (DURATION, base)]


layers = []  # back-to-front

# header
layers.append(text(MARGIN, 44, "ASCENT  ·  HOW IT WORKS", 13, TEAL, FONT_MONOM, ls=2.2, name="Kicker"))
layers.append(text(W - MARGIN, 44, "ILLUSTRATIVE", 12, DIM, FONT_MONO, ox=1.0, ls=2, name="Illustrative"))
layers.append(text(MARGIN, 70, "From scattered signals to a funded, proven case", 40, WHITE, FONT_SERIF, name="Headline"))
layers.append(text(MARGIN, 122, "Ascent reads what you already have, ranks the use cases, and keeps each decision attached to its delivery.", 17, MUTED, name="Subline"))

# pillar brackets
def pillar(x0, x1, label, name):
    y = 188
    return node([
        line(x0, y, x1, y, EDGE, 2, name=f"{name} bracket"),
        text(x0, y - 8, label, 12, DIM, FONT_MONOM, oy=1.0, ls=1.8, name=f"{name} label"),
    ], name=f"Pillar {name}")

layers.append(pillar(cx[0], cx[1] + CARD_W, "DISCOVER", "Discover"))
layers.append(pillar(cx[2], cx[2] + CARD_W, "DECIDE", "Decide"))
layers.append(pillar(cx[3], cx[3] + CARD_W, "DELIVER AND PROVE", "Deliver"))

# rail
layers.append(line(centers[0], RAIL_Y, centers[3], RAIL_Y, EDGE, 2, name="Rail"))


def pill_row(x, y, w, h, label, accent, tag=None, tag_color=None, id=None, name="Row"):
    kids = [
        rect(x, y, w, h, 8, fill="FF101F33", stroke=EDGE, sw=1, name=f"{name} plate"),
        circle(x + 16, y + h / 2, 4, fill=accent, name=f"{name} dot"),
        text(x + 30, y + h / 2, label, 13, WHITE, oy=0.5, name=f"{name} label"),
    ]
    if tag:
        kids.append(text(x + w - 12, y + h / 2, tag, 11, tag_color or accent, FONT_MONOM, ox=1.0, oy=0.5, ls=1.2, name=f"{name} tag"))
    return node(kids, id=id, name=name)


MINI_Y = 392
ROW_H, ROW_GAP = 34, 10
rows_ids = [[], [], [], []]


def mini_rows(i, specs):
    out = []
    for j, spec in enumerate(specs):
        rid = nid()
        rows_ids[i].append(rid)
        out.append(pill_row(cx[i] + 24, MINI_Y + j * (ROW_H + ROW_GAP), CARD_W - 48, ROW_H, id=rid, name=f"Row {i+1}.{j+1}", **spec))
    return out


mini = [
    mini_rows(0, [
        dict(label="Strategy and goals", accent=BLUE),
        dict(label="Connected systems", accent=TEAL, tag="READ"),
        dict(label="Constraints", accent=BLUE),
    ]),
    mini_rows(1, [
        dict(label="Cycle time", accent=TEAL, tag="MEASURED"),
        dict(label="Ticket sample", accent=BLUE, tag="SAMPLE"),
        dict(label="Savings case", accent=DIM, tag="ESTIMATED", tag_color=MUTED),
    ]),
    mini_rows(2, [
        dict(label="Invoice exceptions", accent=TEAL, tag="FUND"),
        dict(label="Service-desk triage", accent=BLUE, tag="PROVE"),
        dict(label="Customer assistant", accent=DIM, tag="WAIT", tag_color=MUTED),
    ]),
    mini_rows(3, [
        dict(label="Improve", accent=TEAL, tag="LIVE"),
        dict(label="Expand or pause", accent=BLUE),
        dict(label="Retire", accent=DIM),
    ]),
]

card_ids, glow_ids, tick_ids, node_ids, cap_ids = [], [], [], [], []

for i, (num, title, desc) in enumerate(stages):
    cid, gid = nid(), nid()
    card_ids.append(cid)
    glow_ids.append(gid)
    x = cx[i]
    kids = [
        rect(x, CARD_Y, CARD_W, CARD_H, 18, fill=CARD, stroke=EDGE, sw=1, name="Card plate"),
        node([rect(x, CARD_Y, CARD_W, CARD_H, 18, stroke=TEAL, sw=2, name="Active edge")], id=gid, name="Active edge group", opacity=0),
        text(x + 24, CARD_Y + 26, num, 12, TEAL, FONT_MONOM, ls=1.5, name="Number"),
        text(x + 24, CARD_Y + 46, title, 28, WHITE, FONT_SERIF, name="Title"),
        text(x + 24, CARD_Y + 90, desc, 13, MUTED, width=CARD_W - 48, lh=19, name="Description"),
    ] + mini[i]
    layers.append(node(kids, id=cid, name=f"Stage {num} {title}", opacity=0.8))

# rail nodes, connectors, record band
band_kids = [
    rect(MARGIN, BAND_Y, 4 * CARD_W + 3 * GAP, 56, 14, fill="FF0A1626", stroke=EDGE, sw=1, name="Band plate"),
    text(MARGIN + 24, BAND_Y + 28, "ONE CASE RECORD", 12, TEAL, FONT_MONOM, oy=0.5, ls=2, name="Band label"),
    text(MARGIN + 190, BAND_Y + 28, "Context, evidence, decision and proof stay in a single record, so the funded case never loses its build.", 14, MUTED, oy=0.5, name="Band text"),
]
layers.append(node(band_kids, name="Record band"))

for i in range(4):
    tid, nodeid = nid(), nid()
    tick_ids.append(tid)
    node_ids.append(nodeid)
    layers.append(node([line(centers[i], RAIL_Y, centers[i], BAND_Y, TEAL, 2, name="Connector")], id=tid, name=f"Connector {i+1}", opacity=0.18))
    layers.append(node([
        circle(centers[i], RAIL_Y, 8, fill=NAVY, stroke=TEAL, sw=2, name="Node ring"),
    ], id=nodeid, name=f"Rail node {i+1}", opacity=0.45))

# pulse
pulse_id = nid()
layers.append(node([
    circle(0, 0, 16, stroke=TEAL, sw=1.5, name="Pulse halo"),
    circle(0, 0, 6, fill=TEAL, name="Pulse core"),
], x=centers[0], y=RAIL_Y, id=pulse_id, name="Pulse", opacity=0))

# captions (overlaid, cross-faded)
for i, c in enumerate(captions):
    kid = nid()
    cap_ids.append(kid)
    layers.append(node([text(W / 2, 696, c, 16, WHITE, ox=0.5, oy=0.5, name=f"Caption {i+1}")], id=kid, name=f"Caption {i+1}", opacity=0))

# ---- animation tracks ------------------------------------------------------
for i in range(4):
    s = START[i]
    track(card_ids[i], 18, window(0.8, 1.0, s))
    track(glow_ids[i], 18, window(0.0, 1.0, s))
    track(node_ids[i], 18, [(0, 0.45), (s, 0.45), (s + IN, 1.0), (DURATION - 50, 1.0), (DURATION, 0.45)])
    track(tick_ids[i], 18, [(0, 0.18), (s + IN + 40, 0.18), (s + IN + 70, 1.0), (DURATION - 50, 1.0), (DURATION, 0.18)])
    track(cap_ids[i], 18, window(0.0, 1.0, s - 6))
    for j, rid in enumerate(rows_ids[i]):
        d = 12 + j * 14
        track(rid, 18, [(0, 0.7), (s + d, 0.7), (s + d + 24, 1.0), (s + IN + HOLD + 6, 1.0), (s + IN + HOLD + OUT + 6, 0.7), (DURATION, 0.7)])

pulse_x = [(0, centers[0]), (START[0], centers[0])]
for i in range(3):
    pulse_x.append((START[i] + IN + 100, centers[i]))
    pulse_x.append((START[i + 1], centers[i + 1]))
pulse_x += [(START[3] + IN + 100, centers[3]), (DURATION, centers[3])]
track(pulse_id, 13, pulse_x)
track(pulse_id, 18, [(0, 0.0), (START[0] - 10, 0.0), (START[0] + 10, 1.0), (START[3] + IN + 100, 1.0), (START[3] + IN + 130, 0.0), (DURATION, 0.0)])


def kf(frame, value, last):
    if last:
        return f'<KeyFrameDouble frame="{frame}" value="{value:.4f}" interpolationType="linear"/>'
    return (f'<KeyFrameDouble frame="{frame}" value="{value:.4f}" interpolationType="cubic">'
            f'<CubicEaseInterpolator x1="0.32" y1="0.72" x2="0" y2="1"/></KeyFrameDouble>')


by_obj = {}
for obj, prop, keys in anims:
    by_obj.setdefault(obj, []).append((prop, keys))

anim_xml = []
for obj, props in by_obj.items():
    inner = ""
    for prop, keys in props:
        cleaned = []
        for f, v in keys:
            f = min(max(int(round(f)), 0), DURATION)
            if cleaned and cleaned[-1][0] == f:
                cleaned[-1] = (f, v)
            elif not cleaned or f > cleaned[-1][0]:
                cleaned.append((f, v))
        frames = "\n".join(kf(f, v, n == len(cleaned) - 1) for n, (f, v) in enumerate(cleaned))
        inner += f'<KeyedProperty propertyKey="{prop}">\n{frames}\n</KeyedProperty>\n'
    anim_xml.append(f'<KeyedObject objectId="{obj}">\n{inner}</KeyedObject>')

ANIM_ID, SM_ID, STATE_ID, LAYER_ID = "0:90", "0:91", "0:92", "0:93"

doc = f"""<Rive version="1" kind="fragment">
<!-- Generated by generate_scene.py; no scripts. -->
<FontAsset file="fonts/DMSans-VF.ttf" name="DM Sans" id="{FONT_SANS}"/>
<FontAsset file="fonts/InstrumentSerif-Regular.ttf" name="Instrument Serif" id="{FONT_SERIF}"/>
<FontAsset file="fonts/IBMPlexMono-Regular.ttf" name="IBM Plex Mono" id="{FONT_MONO}"/>
<FontAsset file="fonts/IBMPlexMono-Medium.ttf" name="IBM Plex Mono Medium" id="{FONT_MONOM}"/>
<Artboard width="{W}" height="{H}" name="Ascent workflow" id="0:2" defaultStateMachineId="{SM_ID}" styleId="0:5">
<LayoutComponentStyle name="Artboard Style" id="0:5"/>
<Fill name="Background"><SolidColor colorValue="{NAVY}" name="Color"/></Fill>
{chr(10).join(reversed(layers))}
<StateMachine name="Main" id="{SM_ID}">
<StateMachineLayer name="Layer 1" id="{LAYER_ID}">
<AnyState x="260" y="-120"/>
<ExitState x="460" y="-120"/>
<EntryState><StateTransition stateToId="{STATE_ID}"/></EntryState>
<AnimationState animationId="{ANIM_ID}" id="{STATE_ID}" x="260"/>
</StateMachineLayer>
</StateMachine>
<LinearAnimation loopValue="loop" duration="{DURATION}" fps="{FPS}" name="Flow" id="{ANIM_ID}">
{chr(10).join(anim_xml)}
</LinearAnimation>
</Artboard>
</Rive>
"""

with open("scene.rml", "w", encoding="utf-8") as f:
    f.write(doc)
print("wrote scene.rml", len(doc), "bytes")
