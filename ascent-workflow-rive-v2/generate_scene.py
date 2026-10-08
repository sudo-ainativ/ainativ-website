#!/usr/bin/env python3
"""Generates scene.rml: Ascent end-to-end workflow (design 2). Pure RML, no scripts."""
import math
from xml.sax.saxutils import quoteattr as q

W, H, FPS, D = 1920, 1080, 60, 1620

NAVY, CARD, EDGE, EDGE2 = "FF07111F", "FF0C1828", "FF22324A", "FF2C3E58"
TRACK = "FF1A2A40"
TEAL, BLUE, GREY = "FF16A996", "FF3D8BE0", "FF4A5A72"
WHITE, MUTED, DIM, SOFT = "FFF2F6FA", "FF9AA9BC", "FF5F7088", "FF7D8DA3"
SANS, SERIF, MONO, MONOM = "0:10", "0:11", "0:12", "0:13"

_n = [200]


def nid():
    _n[0] += 1
    return f"0:{_n[0]}"


# ---- primitives -------------------------------------------------------------
def paint(fill=None, stroke=None, sw=1, trim=None, dash=None):
    s = ""
    if stroke:
        extra = ""
        if trim:
            extra += f'<TrimPath start="0" end="0" modeValue="sequential" name="Trim" id="{trim}"/>'
        if dash:
            extra += '<DashPath name="Dashes">' + "".join(f'<Dash length="{d}" name="D"/>' for d in dash) + "</DashPath>"
        s += f'<Stroke thickness="{sw}" cap="round" join="round" name="Stroke"><SolidColor colorValue="{stroke}" name="C"/>{extra}</Stroke>'
    if fill:
        s += f'<Fill name="Fill"><SolidColor colorValue="{fill}" name="C"/></Fill>'
    return s


def node(children, x=0, y=0, name="Group", id=None, opacity=None, sx=None, rot=None):
    """children back-to-front; Rive draws the first sibling on top, so they are reversed."""
    a = f'x="{x}" y="{y}" name={q(name)}'
    if id:
        a += f' id="{id}"'
    if opacity is not None:
        a += f' opacity="{opacity}"'
    if sx is not None:
        a += f' scaleX="{sx}" scaleY="{sx}"'
    if rot is not None:
        a += f' rotation="{rot}"'
    return f"<Node {a}>\n" + "\n".join(reversed(children)) + "\n</Node>"


def rect(x, y, w, h, r=0, name="Rect", **p):
    return (f'<Shape x="{x}" y="{y}" name={q(name)}><Rectangle width="{w}" height="{h}" originX="0" originY="0" '
            f'linkCornerRadius="true" cornerRadiusTL="{r}"/>{paint(**p)}</Shape>')


def circle(cx, cy, r, name="Dot", **p):
    return f'<Shape x="{cx}" y="{cy}" name={q(name)}><Ellipse width="{2*r}" height="{2*r}"/>{paint(**p)}</Shape>'


def poly(pts, name="Path", **p):
    v = "".join(f'<CubicDetachedVertex x="{x:.2f}" y="{y:.2f}" outRotation="0" outDistance="0" inRotation="0" inDistance="0"/>' for x, y in pts)
    return f'<Shape name={q(name)}><PointsPath>{v}</PointsPath>{paint(**p)}</Shape>'


def curve(x1, y1, x2, y2, name="Curve", **p):
    d = (x2 - x1) * 0.5
    v = (f'<CubicDetachedVertex x="{x1}" y="{y1}" inRotation="0" inDistance="0" outRotation="0" outDistance="{d}"/>'
         f'<CubicDetachedVertex x="{x2}" y="{y2}" inRotation="{math.pi:.5f}" inDistance="{d}" outRotation="0" outDistance="0"/>')
    return f'<Shape name={q(name)}><PointsPath>{v}</PointsPath>{paint(**p)}</Shape>'


def bez(x1, y1, x2, y2, t):
    d = (x2 - x1) * 0.5
    p = [(x1, y1), (x1 + d, y1), (x2 - d, y2), (x2, y2)]
    u = 1 - t
    return (u**3 * p[0][0] + 3 * u * u * t * p[1][0] + 3 * u * t * t * p[2][0] + t**3 * p[3][0],
            u**3 * p[0][1] + 3 * u * u * t * p[1][1] + 3 * u * t * t * p[2][1] + t**3 * p[3][1])


def text(x, y, runs, size, color=WHITE, font=SANS, ox=0.0, oy=0.0, ls=0, name=None):
    """runs: a string, or a list of (string, color, font) for rich text."""
    if isinstance(runs, str):
        runs = [(runs, color, font)]
    styles, body = "", ""
    for s, c, f in runs:
        sid = nid()
        extra = f' letterSpacing="{ls}"' if ls else ""
        styles += (f'<TextStylePaint fontSize="{size}" fontAssetId="{f}"{extra} name="Style" id="{sid}">'
                   f'<Fill name="Fill"><SolidColor colorValue="{c}" name="C"/></Fill></TextStylePaint>')
        body += f'<TextValueRun styleId="{sid}" text={q(s)} name="Run"/>'
    label = name or "".join(r[0] for r in runs)[:28]
    return (f'<Text x="{x}" y="{y}" originX="{ox}" originY="{oy}" sizingValue="autoWidth" name={q(label)}>'
            f"{styles}{body}</Text>")


IMAGES = {}


def logo(key, cx, cy, size):
    if key not in IMAGES:
        IMAGES[key] = nid()
    return node([f'<Image x="0" y="0" originX="0.5" originY="0.5" assetId="{IMAGES[key]}" name={q(key)}/>'],
                x=cx, y=cy, sx=round(size / 112, 4), name=f"{key} mark")


# ---- animation --------------------------------------------------------------
anims = []
EASE = (0.32, 0.72, 0, 1)
INOUT = (0.65, 0, 0.35, 1)
OPACITY, X, Y, SCALE_X, SCALE_Y, ROT, TRIM_END = 18, 13, 14, 16, 17, 15, 115


def track(obj, prop, keys, mode=EASE):
    anims.append((obj, prop, keys, mode))


def steps(obj, prop, base, segs, mode=EASE):
    """Hold base, then for each (start, dur, value) ease to value; resets to base while the content is faded out."""
    keys, cur = [(0, base)], base
    for s, d, v in segs:
        keys += [(s, cur), (s + d, v)]
        cur = v
    if cur != base:
        keys += [(1602, cur), (1610, base)]
    keys.append((D, base))
    track(obj, prop, keys, mode)


def reveal(obj, s, d=28, scale=None, dy=None, dx=None):
    steps(obj, OPACITY, 0, [(s, d, 1)])
    if scale is not None:
        steps(obj, SCALE_X, scale, [(s, d + 6, 1)])
        steps(obj, SCALE_Y, scale, [(s, d + 6, 1)])
    if dy is not None:
        steps(obj, Y, dy, [(s, d + 8, 0)])
    if dx is not None:
        steps(obj, X, dx, [(s, d + 8, 0)])


def bar(obj, s, d=40, to=1.0):
    steps(obj, SCALE_X, 0, [(s, d, to)])


def packet(x1, y1, x2, y2, trips, dur, r=4.5):
    pid = nid()
    xs, ys, op = [(0, x1)], [(0, y1)], [(0, 0)]
    for s in trips:
        for i in range(13):
            t = i / 12
            t = t * t * (3 - 2 * t)
            px, py = bez(x1, y1, x2, y2, t)
            xs.append((s + dur * i / 12, px))
            ys.append((s + dur * i / 12, py))
        xs.append((s + dur + 1, x1))
        ys.append((s + dur + 1, y1))
        op += [(s, 0), (s + 6, 1), (s + dur - 6, 1), (s + dur, 0)]
    xs.append((D, x1)); ys.append((D, y1)); op.append((D, 0))
    track(pid, X, xs, "linear"); track(pid, Y, ys, "linear"); track(pid, OPACITY, op, "linear")
    return node([circle(0, 0, r * 2.1, stroke="5516A996", sw=1.5, name="Halo"), circle(0, 0, r, fill=TEAL, name="Core")],
                x=x1, y=y1, id=pid, opacity=0, name="Packet")


# ---- layout -----------------------------------------------------------------
AX0, AX1 = 64, 424
BX0, BX1 = 584, 904
CX0, CX1 = 984, 1384
DX0, DX1 = 1440, 1856
TOP, BOT = 200, 980
PH = [(20, 420), (420, 760), (760, 1080), (1080, 1460)]

back = []      # header, stepper, captions: always visible
content = []   # faded at the loop seam

# header
back.append(text(64, 48, "ASCENT  ·  HOW IT WORKS", 14, TEAL, MONOM, ls=2.4))
back.append(text(1856, 48, "ILLUSTRATIVE FLOW", 13, DIM, MONO, ox=1, ls=2))
back.append(text(64, 72, "From the tools you already run to a funded, proven use case", 46, WHITE, SERIF))

# stepper, aligned to the four columns
for i, (num, label, x0, x1) in enumerate([("01", "DISCOVER", AX0, AX1), ("02", "PROCESS", BX0, BX1),
                                          ("03", "RANK", CX0, CX1), ("04", "PROVE WITH VERTEX", DX0, DX1)]):
    lid, tid = nid(), nid()
    s, e = PH[i]
    back.append(poly([(x0, 182), (x1, 182)], stroke=EDGE, sw=2, name=f"Step {num} track"))
    back.append(poly([(x0, 182), (x1, 182)], stroke=TEAL, sw=2, trim=tid, name=f"Step {num} progress"))
    back.append(node([text(x0, 150, [(num + "   ", TEAL, MONOM), (label, WHITE, MONOM)], 13, ls=2.2)],
                     id=lid, opacity=0.4, name=f"Step {num} label"))
    steps(lid, OPACITY, 0.4, [(s, 20, 1), (1565, 35, 0.4)])
    steps(tid, TRIM_END, 0, [(s, e - s, 1), (1565, 35, 0)], "linear")

# ---- A: sources ---------------------------------------------------------------
groups = [
    ("CRM", ["salesforce", "hubspot", "zoho"], "Accounts · pipeline · service cases"),
    ("ERP AND FINANCE", ["sap", "oracle", "quickbooks"], "Invoices · exceptions · cycle times"),
    ("HR AND PEOPLE", ["adp", "gusto", "hibob"], "Roles · headcount · effort by team"),
    ("COLLABORATION AND WORK", ["slack", "microsoftteams", "linear", "jira"], "Tickets · threads · handoffs"),
]
GH = 183
conn_a, pkts_a, cards_a = [], [], []
for g, (label, logos, desc) in enumerate(groups):
    gy = TOP + g * (GH + 16)
    gid = nid()
    kids = [
        rect(AX0, gy, 360, GH, 16, fill=CARD, stroke=EDGE, name="Plate"),
        text(AX0 + 22, gy + 20, label, 12, MUTED, MONOM, ls=2),
        text(AX1 - 22, gy + 21, "READ-ONLY", 10, DIM, MONO, ox=1, ls=1.5),
        text(AX0 + 22, gy + 140, desc, 13, SOFT),
        circle(AX1, gy + GH / 2, 5, fill=NAVY, stroke=TEAL, sw=2, name="Port"),
    ]
    for t, key in enumerate(logos):
        tid = nid()
        cx, cy = AX0 + 22 + 30 + t * 74, gy + 50 + 30
        kids.append(node([rect(-30, -30, 60, 60, 14, fill=WHITE, name="Tile"), logo(key, 0, 0, {"zoho": 50, "oracle": 40, "sap": 40}.get(key, 34))],
                         x=cx, y=cy, id=tid, opacity=0, name=f"Tile {key}"))
        reveal(tid, 60 + g * 24 + t * 9, 22, scale=0.6)
    cards_a.append(node(kids, id=gid, opacity=0, name=f"Source {label}"))
    reveal(gid, 30 + g * 24, 30, dy=18)

    x1, y1, x2, y2 = AX1, gy + GH / 2, BX0, 270 + g * 20
    trim = nid()
    conn_a.append(curve(x1, y1, x2, y2, stroke="9916A996", sw=2, trim=trim, name=f"Feed {g+1}"))
    steps(trim, TRIM_END, 0, [(200 + g * 12, 50, 1)])
    trips = [s for s in (240 + g * 17 + k * 80 for k in range(6)) if s + 70 <= 720]
    pkts_a.append(packet(x1, y1, x2, y2, trips, 70))

# ---- B: Ascent core -------------------------------------------------------------
core_id, core_edge, ring_id, orbit_id, pulse_id = nid(), nid(), nid(), nid(), nid()
MX, MY = (BX0 + BX1) / 2, 300
core = [
    rect(BX0, TOP, 320, 780, 20, fill=CARD, stroke=EDGE, name="Core plate"),
    node([rect(BX0, TOP, 320, 780, 20, stroke=TEAL, sw=2, name="Core edge")], id=core_edge, opacity=0, name="Core active"),
    node([circle(0, 0, 64, stroke="7716A996", sw=1.5, dash=[6, 8], name="Dashed ring")], x=MX, y=MY, id=ring_id, name="Ring"),
    circle(MX, MY, 46, stroke=TEAL, sw=2, name="Ring 2"),
    node([circle(0, 0, 30, fill="3316A996", stroke=TEAL, sw=1, name="Disc"),
          poly([(-12, 7), (0, -8), (12, 7)], stroke=WHITE, sw=3.2, name="Ascent chevron")],
         x=MX, y=MY, id=pulse_id, name="Mark"),
    node([circle(46, 0, 4.5, fill=TEAL, name="Orbit dot")], x=MX, y=MY, id=orbit_id, name="Orbit"),
    text(MX, 384, "Ascent", 34, WHITE, SERIF, ox=0.5),
    text(MX, 428, "USE-CASE INTELLIGENCE", 11, TEAL, MONOM, ox=0.5, ls=2.2),
    poly([(BX0 + 24, 462), (BX1 - 24, 462)], stroke=EDGE, sw=1, name="Divider"),
    text(MX, 940, "Read-only access · nothing new to run", 12, DIM, MONO, ox=0.5),
]
track(ring_id, ROT, [(0, 0), (D, 2 * math.pi)], "linear")
track(orbit_id, ROT, [(0, 0), (D, -4 * math.pi)], "linear")
pulse = [(0, 1), (300, 1)]
for k in range(6):
    s = 430 + k * 55
    pulse += [(s, 1), (s + 22, 1.09), (s + 50, 1)]
pulse += [(D, 1)]
track(pulse_id, SCALE_X, pulse); track(pulse_id, SCALE_Y, pulse)
steps(core_id, OPACITY, 0.45, [(260, 40, 1)])
steps(core_edge, OPACITY, 0, [(300, 30, 1), (1080, 30, 0)])

proc = [("Map the work", "Processes, owners and volumes"),
        ("Tag the evidence", None),
        ("Score every use case", "Value · VERTEX readiness · TCO"),
        ("Rank the portfolio", "Fund · Prove · Not fund")]
for i, (title, sub) in enumerate(proc):
    y0 = 486 + i * 108
    si = 440 + i * 75
    lid, did, fid = nid(), nid(), nid()
    core.append(circle(BX0 + 34, y0 + 10, 9, fill=CARD, stroke=EDGE2, sw=2, name="Status"))
    core.append(node([circle(0, 0, 9, fill=TEAL, name="Done"),
                      poly([(-4, 0), (-1, 3.5), (4.5, -3.5)], stroke=NAVY, sw=2.2, name="Check")],
                     x=BX0 + 34, y=y0 + 10, id=did, opacity=0, name="Done mark"))
    reveal(did, si + 50, 16, scale=0.4)
    rows = [text(BX0 + 56, y0, title, 17, WHITE)]
    if sub:
        rows.append(text(BX0 + 56, y0 + 26, sub, 13, MUTED))
    core.append(node(rows, id=lid, opacity=0.45, name=f"Step {title}"))
    steps(lid, OPACITY, 0.45, [(si, 20, 1)])
    core.append(rect(BX0 + 56, y0 + 58, 232, 4, 2, fill=TRACK, name="Track"))
    core.append(node([rect(0, 0, 232, 4, 2, fill=TEAL, name="Fill")], x=BX0 + 56, y=y0 + 58, id=fid, sx=None, name="Progress"))
    bar(fid, si, 55)
    if sub is None:
        cx = BX0 + 56
        for c, (lbl, col, w) in enumerate([("MEASURED", TEAL, 72), ("SAMPLE", BLUE, 58), ("ESTIMATED", MUTED, 80)]):
            chid = nid()
            tint = "26" + col[2:]
            core.append(node([rect(cx, y0 + 25, w, 21, 10.5, fill=tint, name="Chip"),
                              text(cx + w / 2, y0 + 35.5, lbl, 10, col, MONOM, ox=0.5, oy=0.5, ls=1)],
                             id=chid, opacity=0, name=f"Chip {lbl}"))
            reveal(chid, si + 18 + c * 12, 18)
            cx += w + 6
core_node = node(core, id=core_id, opacity=0.45, name="Ascent core")

# ---- C: ranked opportunities ------------------------------------------------------
opps = [
    ("Invoice exception handling", "From SAP, Oracle and Slack", "FUND", 88),
    ("Service-desk ticket triage", "From Jira, Linear and Teams", "PROVE", 74),
    ("Sales handover summaries", "From Salesforce, HubSpot and Slack", "PROVE", 66),
    ("Customer-facing assistant", "From Zoho and Salesforce", "NOT FUND", 41),
]
VERD = {"FUND": (TEAL, 66), "PROVE": (BLUE, 74), "NOT FUND": (MUTED, 98)}
INIT = [2, 0, 3, 1]
SLOT = 176
c_head = nid()
opp_layer = [node([text(CX0, 200, "USE-CASE OPPORTUNITIES", 13, TEAL, MONOM, ls=2.2),
                   text(CX0, 224, "Ranked by value, readiness and cost to run", 14, MUTED)],
                  id=c_head, opacity=0, name="Opportunities header")]
reveal(c_head, 770, 24)
conn_c, pkts_c = [], []
for s in range(4):
    trim = nid()
    y2 = 270 + s * SLOT + 78
    conn_c.append(curve(BX1, MY, CX0, y2, stroke="8016A996", sw=2, trim=trim, name=f"Out {s+1}"))
    steps(trim, TRIM_END, 0, [(770 + s * 10, 45, 1)])
    pkts_c.append(packet(BX1, MY, CX0, y2, [785 + s * 12], 50))
opp_cards = {}
for k, (name, src, verdict, score) in enumerate(opps):
    cy = 270 + k * SLOT
    col, pw = VERD[verdict]
    cid, edge, rank, pill, fill, dim = nid(), nid(), nid(), nid(), nid(), nid()
    kids = [
        rect(CX0, cy, 400, 156, 16, fill=CARD, stroke=EDGE, name="Plate"),
        node([rect(CX0, cy, 400, 156, 16, stroke=TEAL, sw=2, name="Edge")], id=edge, opacity=0, name="Active edge"),
        text(CX0 + 22, cy + 20, name, 25, WHITE, SERIF),
        node([text(CX1 - 22, cy + 25, f"#{k+1}", 13, TEAL if k == 0 else MUTED, MONOM, ox=1, ls=1)], id=rank, opacity=0, name="Rank"),
        text(CX0 + 22, cy + 58, src, 13, MUTED),
        rect(CX0 + 22, cy + 90, 356, 4, 2, fill=TRACK, name="Score track"),
        node([rect(0, 0, 356, 4, 2, fill=col if verdict != "NOT FUND" else GREY, name="Score")], x=CX0 + 22, y=cy + 90, id=fill, name="Score fill"),
        node([rect(CX0 + 22, cy + 110, pw, 26, 13, fill="26" + col[2:], name="Pill"),
              text(CX0 + 22 + pw / 2, cy + 123, verdict, 11, col, MONOM, ox=0.5, oy=0.5, ls=1.5),
              text(CX1 - 22, cy + 123, f"SCORE {score}", 12, MUTED, MONO, ox=1, oy=0.5, ls=1)],
             id=pill, opacity=0, name="Verdict"),
    ]
    opp_cards[k] = node([node(kids, id=dim, name="Body")], id=cid, opacity=0, name=f"Opportunity {name}")
    steps(cid, OPACITY, 0, [(800 + INIT[k] * 18, 26, 1)])
    rise = INIT[k] > k
    steps(cid, X, -24, [(800 + INIT[k] * 18, 34, 0)] + ([(900, 30, 18), (930, 30, 0)] if rise else []), INOUT if rise else EASE)
    steps(cid, Y, (INIT[k] - k) * SLOT, [(900, 60, 0)], INOUT)
    reveal(rank, 965, 20)
    reveal(pill, 972 + k * 12, 22)
    bar(fill, 975 + k * 10, 45, score / 100)
    if verdict == "NOT FUND":
        steps(dim, OPACITY, 1, [(1010, 30, 0.6)])
    if k == 0:
        steps(edge, OPACITY, 0, [(1080, 30, 1)])

# rising cards pass in front of the ones they overtake
opp_layer += [opp_cards[k] for k in (1, 3, 2, 0)]

# ---- D: VERTEX ----------------------------------------------------------------------
panel = nid()
trim_cd = nid()
conn_d = poly([(CX1, 348), (DX0, 348)], stroke=TEAL, sw=2, trim=trim_cd, name="To VERTEX")
steps(trim_cd, TRIM_END, 0, [(1090, 30, 1)])
pkt_d = packet(CX1, 348, DX0, 348, [1100, 1180], 36)

vx = [
    rect(DX0, TOP, 416, 780, 20, fill=CARD, stroke="6616A996", sw=1.5, name="Panel"),
    text(DX0 + 26, 224, "VERTEX  ·  FUNDED CASE", 12, TEAL, MONOM, ls=2.2),
    text(DX0 + 26, 246, "Invoice exception handling", 28, WHITE, SERIF),
    text(DX0 + 26, 290, "Before and after, with the full cost to build and run", 13, MUTED),
    poly([(DX0 + 26, 322), (DX1 - 26, 322)], stroke=EDGE, sw=1, name="Divider"),
    text(DX0 + 26, 340, "PERFORMANCE", 11, DIM, MONOM, ls=2),
    rect(DX1 - 152, 342, 10, 10, 3, fill=GREY, name="Key before"),
    text(DX1 - 136, 347, "Before", 12, MUTED, oy=0.5),
    rect(DX1 - 80, 342, 10, 10, 3, fill=TEAL, name="Key after"),
    text(DX1 - 64, 347, "After", 12, MUTED, oy=0.5),
]
metrics = [("Cycle time per exception", "6.5 days", "1.2 days", 270, 50),
           ("Manual touches per invoice", "9", "2", 270, 60),
           ("Exceptions cleared per week", "420", "1,150", 99, 270)]
for r, (lbl, bv, av, bw, aw) in enumerate(metrics):
    ry = 376 + r * 82
    s = 1150 + r * 36
    lid, bid, aid, bvid, avid = nid(), nid(), nid(), nid(), nid()
    vx.append(node([text(DX0 + 26, ry, lbl, 14, WHITE)], id=lid, opacity=0, name=lbl))
    vx.append(node([rect(0, 0, bw, 8, 4, fill=GREY, name="Before")], x=DX0 + 26, y=ry + 28, id=bid, name="Before bar"))
    vx.append(node([rect(0, 0, aw, 8, 4, fill=TEAL, name="After")], x=DX0 + 26, y=ry + 44, id=aid, name="After bar"))
    vx.append(node([text(DX1 - 26, ry + 32, bv, 12, MUTED, MONO, ox=1, oy=0.5)], id=bvid, opacity=0, name="Before value"))
    vx.append(node([text(DX1 - 26, ry + 48, av, 12, TEAL, MONOM, ox=1, oy=0.5)], id=avid, opacity=0, name="After value"))
    reveal(lid, s, 20)
    bar(bid, s + 8, 40); reveal(bvid, s + 30, 16)
    bar(aid, s + 34, 40); reveal(avid, s + 58, 16)

cost_id, impl_id, run_id, rb_id, ra_id, rbv, rav, res_id = (nid() for _ in range(8))
vx.append(node([poly([(DX0 + 26, 612), (DX1 - 26, 612)], stroke=EDGE, sw=1, name="Divider"),
                text(DX0 + 26, 628, "COST OF OWNERSHIP", 11, DIM, MONOM, ls=2)], id=cost_id, opacity=0, name="Cost header"))
vx.append(node([text(DX0 + 26, 660, "Implementation, one-time", 14, WHITE),
                text(DX0 + 26, 682, "Build, integration and change", 12, DIM),
                text(DX1 - 26, 656, "$210k", 28, WHITE, SERIF, ox=1)], id=impl_id, opacity=0, name="Implementation"))
vx.append(node([text(DX0 + 26, 716, "Annual cost to run the process", 14, WHITE)], id=run_id, opacity=0, name="Run cost"))
vx.append(node([rect(0, 0, 270, 8, 4, fill=GREY, name="Before")], x=DX0 + 26, y=744, id=rb_id, name="Run before"))
vx.append(node([rect(0, 0, 103, 8, 4, fill=TEAL, name="After")], x=DX0 + 26, y=760, id=ra_id, name="Run after"))
vx.append(node([text(DX1 - 26, 748, "$1.36M", 12, MUTED, MONO, ox=1, oy=0.5)], id=rbv, opacity=0, name="Run before value"))
vx.append(node([text(DX1 - 26, 764, "$0.52M", 12, TEAL, MONOM, ox=1, oy=0.5)], id=rav, opacity=0, name="Run after value"))
reveal(cost_id, 1270, 20); reveal(impl_id, 1285, 24, dy=8)
reveal(run_id, 1310, 20)
bar(rb_id, 1318, 40); reveal(rbv, 1340, 16)
bar(ra_id, 1344, 40); reveal(rav, 1368, 16)

RB = 796
vx.append(node([
    rect(DX0 + 26, RB, 364, 140, 14, fill="1A16A996", stroke="8016A996", sw=1.5, name="Result"),
    poly([(DX0 + 208, RB + 22), (DX0 + 208, RB + 118)], stroke="4416A996", sw=1, name="Split"),
    text(DX0 + 46, RB + 20, "NET ANNUAL IMPACT", 10, TEAL, MONOM, ls=1.8),
    text(DX0 + 46, RB + 40, "$840k", 40, WHITE, SERIF),
    text(DX0 + 46, RB + 98, "a year, after run costs", 12, MUTED),
    text(DX0 + 228, RB + 20, "PAYBACK", 10, TEAL, MONOM, ls=1.8),
    text(DX0 + 228, RB + 40, "3 months", 40, WHITE, SERIF),
    text(DX0 + 228, RB + 98, "on $210k to build", 12, MUTED),
], id=res_id, opacity=0, name="Result box"))
reveal(res_id, 1395, 30, dy=12)
vx.append(text(DX0 + 26, 952, "Before is measured · after is estimated", 11, DIM, MONO, ls=0.5))
vertex = node(vx, id=panel, opacity=0, name="VERTEX panel")
reveal(panel, 1110, 30, dx=24)

# ---- captions -----------------------------------------------------------------------
caps = [("Discover", "  ·  Ascent reads your CRM, ERP, HR and collaboration tools as read-only evidence."),
        ("Process", "  ·  The work is mapped, every figure is tagged Measured, Sample or Estimated, then scored."),
        ("Rank", "  ·  Use cases are ranked, and each one is marked Fund, Prove or Not fund."),
        ("Prove with VERTEX", "  ·  Before-and-after performance, the cost to build, and the cost to run.")]
cap_nodes = []
for i, (head, rest) in enumerate(caps):
    kid = nid()
    s, e = PH[i]
    if i == 3:
        e = 1565
    cap_nodes.append(node([text(W / 2, 1034, [(head, TEAL, MONOM), (rest, WHITE, SANS)], 19, ox=0.5, oy=0.5)],
                          id=kid, opacity=0, name=f"Caption {head}"))
    steps(kid, OPACITY, 0, [(s + 4, 24, 1), (e - 20, 20, 0)])

# ---- assemble ----------------------------------------------------------------------
content_id = nid()
track(content_id, OPACITY, [(0, 0), (18, 1), (1560, 1), (1600, 0), (D, 0)], "linear")
content += conn_a + conn_c + [conn_d] + cards_a + [core_node] + opp_layer + [vertex] + pkts_a + pkts_c + [pkt_d]
layers = back + [node(content, id=content_id, name="Content")] + cap_nodes


def kf(frame, value, mode, last):
    if last or mode == "linear":
        return f'<KeyFrameDouble frame="{frame}" value="{value:.4f}" interpolationType="linear"/>'
    x1, y1, x2, y2 = mode
    return (f'<KeyFrameDouble frame="{frame}" value="{value:.4f}" interpolationType="cubic">'
            f'<CubicEaseInterpolator x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}"/></KeyFrameDouble>')


by_obj = {}
for obj, prop, keys, mode in anims:
    by_obj.setdefault(obj, []).append((prop, keys, mode))
anim_xml = []
for obj, props in by_obj.items():
    inner = ""
    for prop, keys, mode in props:
        clean = []
        for f, v in keys:
            f = min(max(int(round(f)), 0), D)
            if clean and clean[-1][0] == f:
                clean[-1] = (f, v)
            elif not clean or f > clean[-1][0]:
                clean.append((f, v))
        frames = "\n".join(kf(f, v, mode, n == len(clean) - 1) for n, (f, v) in enumerate(clean))
        inner += f'<KeyedProperty propertyKey="{prop}">\n{frames}\n</KeyedProperty>\n'
    anim_xml.append(f'<KeyedObject objectId="{obj}">\n{inner}</KeyedObject>')

images = "\n".join(f'<ImageAsset file="logos/{k}.png" name="{k}" id="{i}"/>' for k, i in IMAGES.items())
doc = f"""<Rive version="1" kind="fragment">
<!-- Generated by generate_scene.py; no scripts. -->
<FontAsset file="fonts/DMSans-VF.ttf" name="DM Sans" id="{SANS}"/>
<FontAsset file="fonts/InstrumentSerif-Regular.ttf" name="Instrument Serif" id="{SERIF}"/>
<FontAsset file="fonts/IBMPlexMono-Regular.ttf" name="IBM Plex Mono" id="{MONO}"/>
<FontAsset file="fonts/IBMPlexMono-Medium.ttf" name="IBM Plex Mono Medium" id="{MONOM}"/>
{images}
<Artboard width="{W}" height="{H}" name="Ascent flow" id="0:2" defaultStateMachineId="0:91" styleId="0:5">
<LayoutComponentStyle name="Artboard Style" id="0:5"/>
<Fill name="Background"><SolidColor colorValue="{NAVY}" name="Color"/></Fill>
{chr(10).join(reversed(layers))}
<StateMachine name="Main" id="0:91">
<StateMachineLayer name="Layer 1" id="0:93">
<AnyState x="260" y="-120"/>
<ExitState x="460" y="-120"/>
<EntryState><StateTransition stateToId="0:92"/></EntryState>
<AnimationState animationId="0:90" id="0:92" x="260"/>
</StateMachineLayer>
</StateMachine>
<LinearAnimation loopValue="loop" duration="{D}" fps="{FPS}" name="Flow" id="0:90">
{chr(10).join(anim_xml)}
</LinearAnimation>
</Artboard>
</Rive>
"""
with open("scene.rml", "w", encoding="utf-8") as f:
    f.write(doc)
print("wrote scene.rml", len(doc), "bytes,", len(by_obj), "animated objects")
