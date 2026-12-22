import math, random, sys, wave, subprocess, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

W, H, S, FPS = 960, 540, 2, 20
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONT = "xe52asc.ttf"
PLAIN = next((p for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf"] if os.path.exists(p)), None)
# text on the board (xnglo spelling) and what the sparrow says (hindi)
LINES = ["x se xnar, a se adhar", "mera adhar meri pehchan", "india bharxt hindustan", "punxmsoft.vercel.app"]
PHRASES = ["अ से अनार", "आ से आधार", "मेरा आधार मेरी पहचान", "इंडिया भारत हिंदुस्तान", "पुनम सॉफ्ट डॉट वर्सेल डॉट ऐप"]

def make_audio():
    durs = []
    for i, p in enumerate(PHRASES):
        subprocess.run(["espeak-ng", "-v", "hi", "-s", "108", "-p", "62", "-g", "6", "-w", f"q{i}.wav", p], check=True)
        with wave.open(f"q{i}.wav") as w:
            durs.append(w.getnframes() / w.getframerate())
    return durs

durs = make_audio()
STARTS = []
t_ = 1.3
for i, d_ in enumerate(durs):
    STARTS.append(t_)
    t_ += d_ + (0.7 if i < 2 else 0.8)
VOICE_END = STARTS[-1] + durs[-1]
END = VOICE_END + 3.4
CHEER = STARTS[-1] + durs[-1] * 0.5

def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def ease_back(p):
    c1 = 1.70158; c3 = c1 + 1
    return 1 + c3 * (p - 1) ** 3 + c1 * (p - 1) ** 2

# ---------- drawing helpers (S x supersampled) ----------
def sc(v): return int(round(v * S))
def ell(d, cx, cy, rx, ry, fill=None, outline=None, width=1):
    d.ellipse([sc(cx - rx), sc(cy - ry), sc(cx + rx), sc(cy + ry)], fill=fill, outline=outline, width=sc(width) if outline else 0)
def circ(d, cx, cy, r, **k): ell(d, cx, cy, r, r, **k)
def poly(d, pts, fill): d.polygon([(sc(x), sc(y)) for x, y in pts], fill=fill)
def line(d, pts, fill, width): d.line([(sc(x), sc(y)) for x, y in pts], fill=fill, width=sc(width), joint="curve")
def rect(d, x0, y0, x1, y1, fill, r=0):
    if r: d.rounded_rectangle([sc(x0), sc(y0), sc(x1), sc(y1)], radius=sc(r), fill=fill)
    else: d.rectangle([sc(x0), sc(y0), sc(x1), sc(y1)], fill=fill)
def arc(d, cx, cy, rx, ry, a0, a1, fill, width):
    d.arc([sc(cx - rx), sc(cy - ry), sc(cx + rx), sc(cy + ry)], a0, a1, fill=fill, width=sc(width))

# ---------- static background ----------
BOARD = (268, 48, 702, 338)
def background():
    rnd = random.Random(7)
    img = np.zeros((H * S, W * S, 3), dtype=np.uint8)
    top = np.array([120, 200, 250]); bot = np.array([225, 245, 255])
    for y in range(H * S):
        u = min(1.0, y / (400 * S))
        img[y, :, :] = (top * (1 - u) + bot * u).astype(np.uint8)
    im = Image.fromarray(img); d = ImageDraw.Draw(im)
    circ(d, 880, 66, 52, fill=(255, 244, 190)); circ(d, 880, 66, 36, fill=(255, 214, 64))
    for cx, cy in [(120, 70), (520, 30), (760, 110)]:
        for dx, dy, r in [(0, 0, 26), (28, 6, 22), (-28, 8, 20), (8, -12, 20)]:
            ell(d, cx + dx, cy + dy, r * 1.5, r * 0.8, fill=(255, 255, 255))
    ell(d, 180, 410, 330, 100, fill=(120, 190, 100)); ell(d, 760, 420, 380, 105, fill=(96, 176, 92))
    for x, h, r in [(36, 250, 58), (118, 215, 50), (800, 230, 56), (880, 200, 50), (936, 245, 60), (700, 190, 42)]:
        rect(d, x - 9, 400 - h * 0.5, x + 9, 420, (110, 74, 40))
        for dx, dy, rr in [(0, -h * 0.5 - 20, r), (-r * 0.6, -h * 0.5 + 10, r * 0.75), (r * 0.6, -h * 0.5 + 8, r * 0.75)]:
            circ(d, x + dx, 400 + dy, rr, fill=(52, 128, 62))
        circ(d, x - r * 0.25, 400 - h * 0.5 - 28, r * 0.5, fill=(70, 150, 76))
    rect(d, 0, 398, W, H, (96, 190, 80))
    for i in range(0, 140, 4):
        rect(d, 0, 398 + i, W, 398 + i + 4, (int(96 - i * 0.18), int(190 - i * 0.3), int(80 - i * 0.12)))
    for _ in range(260):
        x = rnd.uniform(0, W); y = rnd.uniform(404, H - 4)
        poly(d, [(x, y), (x + 3, y - 9), (x + 6, y)], (40, 120, 40))
    for _ in range(60):
        x = rnd.uniform(0, W); y = rnd.uniform(420, H - 6)
        circ(d, x, y, 2.6, fill=rnd.choice([(255, 120, 160), (255, 230, 90), (255, 255, 255), (255, 160, 60)]))
    # blackboard
    x0, y0, x1, y1 = BOARD
    rect(d, x0 - 4, y0 + 6, x1 + 4, y1 + 12, (0, 0, 0, ), 10)  # soft shadow base
    rect(d, x0 - 10, y0 - 10, x1 + 10, y1 + 10, (140, 90, 43), 12)
    rect(d, x0, y0, x1, y1, (38, 88, 58), 6)
    rect(d, x0 - 10, y1 + 10, x1 + 10, y1 + 24, (120, 76, 36), 6)
    for i, c in enumerate([(245, 245, 245), (250, 200, 210), (255, 235, 140)]):
        rect(d, x0 + 30 + i * 22, y1 + 5, x0 + 46 + i * 22, y1 + 10, c, 2)
    rect(d, x0 + 40, y1 + 24, x0 + 52, 405, (110, 70, 34)); rect(d, x1 - 52, y1 + 24, x1 - 40, 405, (110, 70, 34))
    return im

BG = background()

# ---------- fruits ----------
def pomegranate(d, cx, cy, k):
    r = 38 * k
    circ(d, cx + 2 * k, cy + 3 * k, r, fill=(120, 20, 25))
    circ(d, cx, cy, r, fill=(200, 38, 48)); circ(d, cx - r * 0.3, cy - r * 0.35, r * 0.28, fill=(238, 110, 110))
    poly(d, [(cx - 14 * k, cy - r + 4 * k), (cx - 9 * k, cy - r - 14 * k), (cx - 3 * k, cy - r + 2 * k), (cx + 3 * k, cy - r - 16 * k),
             (cx + 9 * k, cy - r + 2 * k), (cx + 15 * k, cy - r - 12 * k), (cx + 15 * k, cy - r + 6 * k)], (170, 28, 38))
    ell(d, cx + r * 0.62, cy - r * 0.9, 12 * k, 6 * k, fill=(60, 150, 60))

def potato(d, cx, cy, k):
    rnd = random.Random(3); pts = []
    for i in range(28):
        a = 2 * math.pi * i / 28; rr = 1 + 0.07 * math.sin(3 * a) + rnd.uniform(-0.04, 0.04)
        pts.append((cx + 44 * k * rr * math.cos(a), cy + 30 * k * rr * math.sin(a)))
    poly(d, [(x + 2 * k, y + 3 * k) for x, y in pts], (110, 78, 40)); poly(d, pts, (196, 150, 90))
    for dx, dy in [(-16, -6), (10, 8), (18, -10), (-6, 12)]:
        ell(d, cx + dx * k, cy + dy * k, 3.5 * k, 2.4 * k, fill=(130, 92, 50))
    ell(d, cx - 14 * k, cy - 12 * k, 12 * k, 5 * k, fill=(220, 180, 125))

# ---------- characters ----------
def blink(t, ph): return ((t * 0.33 + ph) % 1.0) < 0.05
def eye(d, x, y, r, closed):
    if closed: line(d, [(x - r, y), (x + r, y)], (30, 20, 20), 2)
    else: circ(d, x, y, r, fill=(25, 20, 20)); circ(d, x - r * 0.3, y - r * 0.3, r * 0.3, fill=(255, 255, 255))

def monkey(d, x, y, t, ph, jump, cheering):
    by = y + 2 * math.sin(2 * math.pi * (t * 0.8 + ph)) - jump
    brown, tan = (140, 92, 46), (232, 196, 146)
    line(d, [(x + 34, by - 20), (x + 66, by - 12), (x + 82, by - 44), (x + 64, by - 66)], brown, 9)
    ell(d, x - 22, by - 4, 18, 10, fill=(120, 78, 38)); ell(d, x + 22, by - 4, 18, 10, fill=(120, 78, 38))
    ell(d, x, by - 44, 38, 46, fill=brown); ell(d, x, by - 38, 25, 32, fill=tan)
    if cheering:
        line(d, [(x - 34, by - 62), (x - 52, by - 96)], brown, 11); line(d, [(x + 34, by - 62), (x + 52, by - 96)], brown, 11)
        circ(d, x - 52, by - 98, 8, fill=tan); circ(d, x + 52, by - 98, 8, fill=tan)
    else:
        line(d, [(x - 34, by - 62), (x - 44, by - 34)], brown, 11); line(d, [(x + 34, by - 62), (x + 44, by - 34)], brown, 11)
    circ(d, x, by - 102, 33, fill=brown)
    circ(d, x - 35, by - 104, 13, fill=brown); circ(d, x - 35, by - 104, 7, fill=tan)
    circ(d, x + 35, by - 104, 13, fill=brown); circ(d, x + 35, by - 104, 7, fill=tan)
    ell(d, x, by - 96, 22, 20, fill=tan)
    c = blink(t, ph); eye(d, x - 11, by - 106, 4.2, c); eye(d, x + 11, by - 106, 4.2, c)
    circ(d, x - 3, by - 94, 1.6, fill=(90, 60, 40)); circ(d, x + 3, by - 94, 1.6, fill=(90, 60, 40))
    arc(d, x, by - 90, 11, 8, 20, 160, (90, 50, 40), 2)

def bear(d, x, y, t, ph, jump, cheering):
    by = y + 2 * math.sin(2 * math.pi * (t * 0.7 + ph)) - jump
    brown, tan = (122, 76, 40), (214, 170, 120)
    ell(d, x - 30, by - 4, 22, 11, fill=(100, 62, 32)); ell(d, x + 30, by - 4, 22, 11, fill=(100, 62, 32))
    ell(d, x, by - 52, 52, 56, fill=brown); ell(d, x, by - 42, 32, 38, fill=tan)
    if cheering:
        line(d, [(x - 46, by - 74), (x - 66, by - 112)], brown, 15); line(d, [(x + 46, by - 74), (x + 66, by - 112)], brown, 15)
        circ(d, x - 66, by - 114, 10, fill=tan); circ(d, x + 66, by - 114, 10, fill=tan)
    else:
        line(d, [(x - 46, by - 74), (x - 58, by - 40)], brown, 15); line(d, [(x + 46, by - 74), (x + 58, by - 40)], brown, 15)
    circ(d, x, by - 118, 40, fill=brown)
    circ(d, x - 32, by - 150, 14, fill=brown); circ(d, x - 32, by - 150, 7, fill=tan)
    circ(d, x + 32, by - 150, 14, fill=brown); circ(d, x + 32, by - 150, 7, fill=tan)
    ell(d, x, by - 108, 22, 17, fill=tan)
    c = blink(t, ph + 0.3); eye(d, x - 15, by - 126, 4.5, c); eye(d, x + 15, by - 126, 4.5, c)
    ell(d, x, by - 112, 7, 5, fill=(30, 20, 20)); arc(d, x, by - 106, 10, 7, 20, 160, (60, 30, 25), 2)

def rabbit(d, x, y, t, ph, jump, cheering):
    by = y + 2 * math.sin(2 * math.pi * (t * 0.9 + ph)) - jump
    white, pink = (248, 248, 250), (255, 190, 200)
    ell(d, x + 30, by - 18, 12, 12, fill=white)
    ell(d, x - 16, by - 4, 16, 9, fill=(225, 225, 232)); ell(d, x + 16, by - 4, 16, 9, fill=(225, 225, 232))
    ell(d, x, by - 36, 32, 38, fill=white); ell(d, x, by - 30, 18, 24, fill=(255, 245, 245))
    sway = 3 * math.sin(2 * math.pi * (t * 1.2 + ph)) if not cheering else 0
    ell(d, x - 13 + sway, by - 108, 8, 30, fill=white); ell(d, x - 13 + sway, by - 108, 4, 22, fill=pink)
    ell(d, x + 13 - sway, by - 108, 8, 30, fill=white); ell(d, x + 13 - sway, by - 108, 4, 22, fill=pink)
    if cheering:
        line(d, [(x - 28, by - 50), (x - 42, by - 78)], white, 9); line(d, [(x + 28, by - 50), (x + 42, by - 78)], white, 9)
    else:
        line(d, [(x - 28, by - 50), (x - 34, by - 28)], white, 9); line(d, [(x + 28, by - 50), (x + 34, by - 28)], white, 9)
    circ(d, x, by - 80, 27, fill=white)
    c = blink(t, ph + 0.6); eye(d, x - 10, by - 84, 3.6, c); eye(d, x + 10, by - 84, 3.6, c)
    ell(d, x, by - 76, 4, 3, fill=(240, 120, 140)); arc(d, x, by - 72, 7, 5, 20, 160, (120, 70, 80), 1.6)
    circ(d, x - 18, by - 74, 4.5, fill=(255, 205, 215)); circ(d, x + 18, by - 74, 4.5, fill=(255, 205, 215))

# ---------- extra drawings ----------
def idcard(d, cx, cy, k):
    w, h = 40 * k, 26 * k
    rect(d, cx - w + 2 * k, cy - h + 3 * k, cx + w + 2 * k, cy + h + 3 * k, (0, 0, 0, ), 8 * k)
    rect(d, cx - w, cy - h, cx + w, cy + h, (255, 255, 255), 8 * k)
    rect(d, cx - w, cy - h, cx + w, cy - h + 10 * k, (30, 100, 200), 8 * k)
    rect(d, cx - w, cy - h + 6 * k, cx + w, cy - h + 10 * k, (30, 100, 200))
    circ(d, cx - w + 17 * k, cy - 4 * k, 7 * k, fill=(150, 160, 175))
    ell(d, cx - w + 17 * k, cy + 15 * k, 12 * k, 9 * k, fill=(150, 160, 175))
    for i in range(3):
        rect(d, cx + 2 * k, cy - 8 * k + i * 8 * k, cx + w - 8 * k, cy - 5 * k + i * 8 * k, (190, 196, 205), 1.5 * k)
    for i in range(3):
        for j in range(3):
            if (i + j) % 2 == 0: rect(d, cx + w - 20 * k + i * 4 * k, cy + 6 * k + j * 4 * k, cx + w - 17 * k + i * 4 * k, cy + 9 * k + j * 4 * k, (60, 60, 70))

def flag(d, cx, cy, k):
    w, h = 30 * k, 20 * k
    rect(d, cx - w, cy - h, cx + w, cy - h / 3, (255, 153, 51))
    rect(d, cx - w, cy - h / 3, cx + w, cy + h / 3, (255, 255, 255))
    rect(d, cx - w, cy + h / 3, cx + w, cy + h, (19, 136, 8))
    r = h / 3 * 0.9
    circ(d, cx, cy, r, outline=(0, 0, 128), width=0.9 * k)
    for i in range(24):
        a = 2 * math.pi * i / 24
        line(d, [(cx, cy), (cx + r * math.cos(a), cy + r * math.sin(a))], (0, 0, 128), 0.45 * k)
    line(d, [(cx - w, cy - h), (cx - w, cy + h + 14 * k)], (120, 120, 120), 2 * k)

# ---------- sparrow teacher (house sparrow with glasses and a teacher cap) ----------
def sparrow(d, t, speaking, jump):
    bob = (2.2 * math.sin(2 * math.pi * t / 0.8) if speaking else 1.2 * math.sin(2 * math.pi * t / 2.0)) - jump
    # branch
    line(d, [(0, 322), (120, 312), (250, 306)], (110, 74, 40), 12)
    line(d, [(170, 309), (205, 296)], (110, 74, 40), 6)
    for lx, ly in [(60, 308), (110, 300), (235, 298)]:
        ell(d, lx, ly, 14, 7, fill=(70, 150, 76))
    bx, by = 190, 262 + bob
    brown, dark, light = (141, 110, 99), (93, 64, 55), (224, 214, 207)
    # legs
    for lx in (184, 198):
        line(d, [(lx, by + 26), (lx, 306)], (201, 123, 60), 2.4)
        line(d, [(lx - 5, 306), (lx + 4, 306)], (201, 123, 60), 2.4)
    # tail
    poly(d, [(156, by - 2), (118, by + 26), (128, by + 34), (162, by + 14)], dark)
    # body + belly
    ell(d, bx, by, 35, 30, fill=brown)
    ell(d, bx + 7, by + 10, 24, 19, fill=light)
    # wing (flaps a little when talking)
    fl = 3 * math.sin(2 * math.pi * t * 3.2) if speaking else 0
    poly(d, [(bx - 30, by - 10 + fl), (bx + 6, by - 14 + fl), (bx + 14, by + 8), (bx - 22, by + 22 - fl)], dark)
    for i in range(4):
        line(d, [(bx - 24 + i * 8, by - 6 + fl), (bx - 18 + i * 8, by + 12)], (141, 110, 99), 1.6)
    # head
    hx, hy = 222, by - 28
    circ(d, hx, hy, 20, fill=light)
    ell(d, hx - 1, hy - 9, 19, 11, fill=(130, 140, 150))            # grey crown
    ell(d, hx - 8, hy - 1, 9, 5, fill=(160, 82, 45))                 # chestnut stripe behind the eye
    ell(d, hx + 3, hy + 15, 10, 8, fill=(40, 40, 40))                # black bib
    # beak (opens when talking)
    m = clamp(0.5 + 0.5 * math.sin(t * 2 * math.pi * 6)) if speaking else 0.0
    poly(d, [(hx + 16, hy - 4), (hx + 36, hy + 1), (hx + 16, hy + 3)], (246, 183, 60))
    poly(d, [(hx + 16, hy + 3), (hx + 34, hy + 3 + m * 7), (hx + 16, hy + 8 + m * 3)], (236, 160, 40))
    if m > 0.2: poly(d, [(hx + 17, hy + 3), (hx + 31, hy + 3 + m * 6), (hx + 17, hy + 6 + m * 2)], (170, 40, 60))
    # eye + glasses
    ex, ey = hx + 6, hy - 6
    circ(d, ex, ey, 4, fill=(20, 20, 20)); circ(d, ex + 1.3, ey - 1.3, 1.4, fill=(255, 255, 255))
    circ(d, ex, ey, 9.5, outline=(30, 30, 30), width=2.2)
    line(d, [(ex - 9, ey), (ex - 20, ey - 3)], (30, 30, 30), 2)
    # teacher cap (mortarboard)
    poly(d, [(hx - 22, hy - 20), (hx, hy - 31), (hx + 24, hy - 20), (hx, hy - 10)], (38, 50, 56))
    poly(d, [(hx - 12, hy - 17), (hx + 12, hy - 17), (hx + 10, hy - 7), (hx - 10, hy - 7)], (55, 71, 79))
    line(d, [(hx + 24, hy - 20), (hx + 27, hy - 4)], (255, 193, 7), 1.8)
    circ(d, hx + 27, hy - 3, 2.4, fill=(255, 193, 7))

# ---------- text on the board ----------
YS = [78, 190, 236, 282]
def fit(d, text, maxw, size0, minsize=16):
    size = size0
    f = ImageFont.truetype(FONT, sc(size))
    while d.textlength(text, font=f) > sc(maxw) and size > minsize:
        size -= 2; f = ImageFont.truetype(FONT, sc(size))
    return f, size

def board_text(d, t):
    cx = (BOARD[0] + BOARD[2]) / 2
    # time windows: line 1 is typed while the first two phrases are spoken
    wins = [(STARTS[0] - 0.4, STARTS[1] + durs[1] * 0.8), (STARTS[2] - 0.4, STARTS[2] + 1.0), (STARTS[3] - 0.4, STARTS[3] + 1.0), (STARTS[4] - 0.4, STARTS[4] + 1.2)]
    widths = [400, 390, 320, 380]
    sizes = [46, 44, 42, 40]
    for i, s in enumerate(LINES):
        p = clamp((t - wins[i][0]) / (wins[i][1] - wins[i][0]))
        n = int(round(len(s) * p))
        if n <= 0: continue
        f, size = fit(d, s, widths[i], sizes[i])
        full = d.textlength(s, font=f) / S
        x = cx - full / 2 if i != 2 else BOARD[0] + 30
        d.text((sc(x + 2), sc(YS[i] + 2)), s[:n], font=f, fill=(16, 44, 30), anchor="lm")
        d.text((sc(x), sc(YS[i])), s[:n], font=f, fill=(250, 248, 230), anchor="lm")
    # plain caption of the web address (so people can read and type it)
    if PLAIN and t >= STARTS[4] + 0.6:
        fp = ImageFont.truetype(PLAIN, sc(13))
        d.text((sc(cx), sc(316)), "punxmsoft.vercel.app", font=fp, fill=(190, 215, 200), anchor="mm")
    # pictures pop in with the words
    p = clamp((t - (STARTS[0] + 0.2)) / 0.45)
    if p > 0: pomegranate(d, 420, 135, max(0.01, ease_back(p)) * 0.85)
    p = clamp((t - (STARTS[1] + 0.2)) / 0.45)
    if p > 0: idcard(d, 555, 135, max(0.01, ease_back(p)) * 0.85)
    p = clamp((t - (STARTS[3] + 0.3)) / 0.45)
    if p > 0: flag(d, 650, 236, max(0.01, ease_back(p)) * 1.0)

def confetti(d, t):
    if t < CHEER: return
    rnd = random.Random(11)
    for _ in range(70):
        x0 = rnd.uniform(0, W); sp = rnd.uniform(70, 150); y0 = -rnd.uniform(0, 260); ph = rnd.uniform(0, 6.28); sz = rnd.uniform(4, 8)
        col = rnd.choice([(255, 90, 90), (255, 200, 40), (90, 170, 255), (120, 220, 120), (255, 130, 220)])
        x = x0 + 18 * math.sin((t - CHEER) * 2 + ph); y = y0 + (t - CHEER) * sp
        if 0 <= y < H: rect(d, x, y, x + sz, y + sz * 0.6, col)

def frame(t):
    im = BG.copy(); d = ImageDraw.Draw(im)
    speaking = any(STARTS[i] <= t <= STARTS[i] + durs[i] for i in range(len(durs)))
    cheering = t >= CHEER
    jump = lambda ph, h=30: abs(math.sin(2 * math.pi * 1.4 * (t - CHEER) + ph)) * h if cheering else 0
    sparrow(d, t, speaking, jump(0.2, 14))
    board_text(d, t)
    rabbit(d, 400, 500, t, 0.0, jump(0.0), cheering)
    monkey(d, 548, 506, t, 0.3, jump(0.7), cheering)
    bear(d, 716, 514, t, 0.6, jump(1.4), cheering)
    confetti(d, t)
    return im.resize((W, H), Image.LANCZOS)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "snap":
        for ts in sys.argv[2:]:
            frame(float(ts)).save(f"sp_{ts}.png")
        print("durs", [round(x, 2) for x in durs], "starts", [round(x, 2) for x in STARTS], "END", round(END, 2))
        sys.exit(0)
    n = int(END * FPS)
    p = subprocess.Popen([FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "medium", "-movflags", "+faststart", "sparrow_silent.mp4"], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    sr = 22050; total = np.zeros(int(END * sr) + sr, dtype=np.float32)
    for i in range(len(durs)):
        with wave.open(f"q{i}.wav") as w:
            a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
            if w.getframerate() != sr: raise SystemExit(f"unexpected rate {w.getframerate()}")
        o = int(STARTS[i] * sr); total[o:o + len(a)] += a
    peak = max(1e-6, float(np.abs(total).max())); total = total / peak * 0.9
    with wave.open("sparrow_voice.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((total * 32767).astype(np.int16).tobytes())
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", "sparrow_silent.mp4", "-i", "sparrow_voice.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "96k", "-shortest", "sparrow_video.mp4"], check=True)
    print("video ok", os.path.getsize("sparrow_video.mp4"))
