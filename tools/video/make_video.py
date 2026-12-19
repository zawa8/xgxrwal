import math, random, sys, wave, subprocess, os
import numpy as np
from PIL import Image, ImageDraw, ImageFont
import imageio_ffmpeg

W, H, S, FPS = 960, 540, 2, 20
FFMPEG = imageio_ffmpeg.get_ffmpeg_exe()
FONT = "xe52asc.ttf"
LINES = ["x se xnar", "a se alu", "siikh lo zldi bndr bhalu"]
PHRASES = ["अ से अनार", "आ से आलू", "सीख लो जल्दी बंदर भालू"]

# ---------- audio (espeak-ng hindi) ----------
def make_audio():
    durs = []
    for i, p in enumerate(PHRASES):
        subprocess.run(["espeak-ng", "-v", "hi", "-s", "105", "-p", "28", "-g", "6", "-w", f"p{i}.wav", p], check=True)
        with wave.open(f"p{i}.wav") as w:
            durs.append(w.getnframes() / w.getframerate())
    return durs

durs = make_audio()
S1 = 1.3
S2 = S1 + durs[0] + 0.9
S3 = S2 + durs[1] + 0.9
VOICE_END = S3 + durs[2]
END = VOICE_END + 3.2
STARTS = [S1, S2, S3]
CHEER = S3 + durs[2] * 0.55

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

# ---------- python teacher ----------
def catmull(P, n=14):
    pts = [P[0]] + P + [P[-1]]; out = []
    for i in range(1, len(pts) - 2):
        p0, p1, p2, p3 = pts[i - 1], pts[i], pts[i + 1], pts[i + 2]
        for k in range(n):
            u = k / n
            out.append(tuple(0.5 * ((2 * p1[j]) + (-p0[j] + p2[j]) * u + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * u * u + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * u ** 3) for j in (0, 1)))
    out.append(P[-1]); return out

def python_teacher(d, t, speaking):
    sway = math.sin(2 * math.pi * t / 2.6)
    bob = 3 * math.sin(2 * math.pi * t / 1.7)
    P = [(14, 500), (62, 476), (112, 504), (160, 478), (200, 430), (186, 372), (204 + sway * 3, 322 + bob * 0.5), (222 + sway * 6, 284 + bob)]
    path = catmull(P)
    # arc-length sampling
    seg = [0.0]
    for i in range(1, len(path)): seg.append(seg[-1] + math.dist(path[i], path[i - 1]))
    total = seg[-1]; pos = []; i = 0
    for s in np.arange(0, total, 5.0):
        while i < len(seg) - 2 and seg[i + 1] < s: i += 1
        u = (s - seg[i]) / max(1e-6, seg[i + 1] - seg[i]); a, b = path[i], path[i + 1]
        pos.append((a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, s / total))
    def rad(u): return 6 + 15 * clamp(u / 0.3) if u < 0.8 else 21 - 5 * clamp((u - 0.8) / 0.2)
    for x, y, u in pos: circ(d, x, y, rad(u) + 2.2, fill=(28, 70, 28))
    for x, y, u in pos: circ(d, x, y, rad(u), fill=(92, 168, 58))
    for j, (x, y, u) in enumerate(pos):
        if j % 5 == 2 and u > 0.05: ell(d, x, y - 3, rad(u) * 0.55, rad(u) * 0.38, fill=(58, 116, 36))
        if j % 5 == 0 and u > 0.05: ell(d, x, y + rad(u) * 0.55, rad(u) * 0.6, rad(u) * 0.25, fill=(168, 214, 120))
    hx, hy = pos[-1][0], pos[-1][1]
    ell(d, hx + 10, hy - 6, 34, 25, fill=(28, 70, 28)); ell(d, hx + 10, hy - 6, 32, 23, fill=(100, 178, 64))
    ell(d, hx + 36, hy + 2, 21, 15, fill=(28, 70, 28)); ell(d, hx + 36, hy + 2, 19, 13, fill=(108, 186, 70))
    m = clamp(0.5 + 0.5 * math.sin(t * 2 * math.pi * 5.5)) if speaking else 0.0
    if m > 0.05:
        ell(d, hx + 36, hy + 8 + m * 4, 15, 3 + m * 8, fill=(150, 28, 50))
        ell(d, hx + 36, hy + 2 + m * 6, 17, 6, fill=(108, 186, 70))
    else:
        line(d, [(hx + 18, hy + 9), (hx + 52, hy + 8)], (30, 70, 30), 2.2)
        if math.sin(t * 3.1) > 0.85:
            line(d, [(hx + 52, hy + 8), (hx + 70, hy + 8)], (220, 40, 60), 2); line(d, [(hx + 70, hy + 8), (hx + 78, hy + 4)], (220, 40, 60), 2); line(d, [(hx + 70, hy + 8), (hx + 78, hy + 12)], (220, 40, 60), 2)
    circ(d, hx + 36, hy - 3, 1.8, fill=(40, 90, 40))
    ex, ey = hx + 16, hy - 15
    circ(d, ex, ey, 8, fill=(255, 255, 255)); circ(d, ex + 2, ey - 0.5, 4, fill=(20, 20, 20)); circ(d, ex + 3, ey - 1.5, 1.3, fill=(255, 255, 255))
    circ(d, ex, ey, 12.5, outline=(30, 30, 30), width=2.6); line(d, [(ex - 12, ey - 2), (ex - 30, ey - 8)], (30, 30, 30), 2.4)
    line(d, [(ex + 12, ey + 1), (ex + 26, ey + 2)], (30, 30, 30), 2.4)

# ---------- text on board ----------
def board_text(d, t):
    f_big = ImageFont.truetype(FONT, sc(62)); fonts = [f_big, f_big]
    f3 = ImageFont.truetype(FONT, sc(54))
    size = 54
    while d.textlength(LINES[2], font=f3) > sc(380) and size > 20:
        size -= 2; f3 = ImageFont.truetype(FONT, sc(size))
    fonts.append(f3)
    ys = [118, 196, 278]
    for i, (s, f) in enumerate(zip(LINES, fonts)):
        p = clamp((t - (STARTS[i] - 0.55)) / 0.9)
        n = int(round(len(s) * p))
        if n <= 0: continue
        x = 300 if i < 2 else BOARD[0] + (BOARD[2] - BOARD[0]) / 2 - d.textlength(s, font=f) / S / 2
        d.text((sc(x + 2), sc(ys[i] + 2)), s[:n], font=f, fill=(16, 44, 30), anchor="lm")
        d.text((sc(x), sc(ys[i])), s[:n], font=f, fill=(250, 248, 230), anchor="lm")
    for i, fn in enumerate([pomegranate, potato]):
        p = clamp((t - (STARTS[i] + 0.15)) / 0.45)
        if p > 0: fn(d, 626, [118, 196][i], max(0.01, ease_back(p)))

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
    speaking = any(STARTS[i] <= t <= STARTS[i] + durs[i] for i in range(3))
    python_teacher(d, t, speaking)
    board_text(d, t)
    cheering = t >= CHEER
    jump = lambda ph: abs(math.sin(2 * math.pi * 1.4 * (t - CHEER) + ph)) * 30 if cheering else 0
    rabbit(d, 400, 500, t, 0.0, jump(0.0), cheering)
    monkey(d, 548, 506, t, 0.3, jump(0.7), cheering)
    bear(d, 716, 514, t, 0.6, jump(1.4), cheering)
    confetti(d, t)
    return im.resize((W, H), Image.LANCZOS)

if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "snap":
        for ts in sys.argv[2:]:
            frame(float(ts)).save(f"snap_{ts}.png")
        print("durs", [round(x, 2) for x in durs], "S", [round(x, 2) for x in STARTS], "END", round(END, 2))
        sys.exit(0)
    n = int(END * FPS)
    p = subprocess.Popen([FFMPEG, "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                          "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "24", "-preset", "medium", "-movflags", "+faststart", "silent.mp4"], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(frame(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    # mix audio
    sr = 22050; total = np.zeros(int(END * sr) + sr, dtype=np.float32)
    for i in range(3):
        with wave.open(f"p{i}.wav") as w:
            a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
            if w.getframerate() != sr: raise SystemExit(f"unexpected rate {w.getframerate()}")
        o = int(STARTS[i] * sr); total[o:o + len(a)] += a
    peak = max(1e-6, float(np.abs(total).max())); total = total / peak * 0.9
    with wave.open("voice.wav", "wb") as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr); w.writeframes((total * 32767).astype(np.int16).tobytes())
    subprocess.run([FFMPEG, "-y", "-loglevel", "error", "-i", "silent.mp4", "-i", "voice.wav", "-c:v", "copy", "-c:a", "aac", "-b:a", "96k", "-shortest", "school_video.mp4"], check=True)
    print("video ok", os.path.getsize("school_video.mp4"))
