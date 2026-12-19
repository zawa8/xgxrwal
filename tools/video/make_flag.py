from PIL import Image, ImageDraw, ImageFont
W, H = 1800, 1200
BANDS = [
    ("bdfklmnprstyz", "xh52asc.ttf", (255, 153, 51), (10, 28, 100)),       # saffron
    ("xaiueo h cgwvqj", "xh52asc.ttf", (255, 255, 255), (10, 28, 100)),    # white
    ("bdfklmnprstyz", "xp52asc.ttf", (19, 136, 8), (255, 255, 255)),       # green
]
im = Image.new("RGB", (W, H), "white"); d = ImageDraw.Draw(im)
bh = H // 3
for i, (text, font, bg, fg) in enumerate(BANDS):
    y0 = i * bh
    d.rectangle([0, y0, W, y0 + bh], fill=bg)
    size = 260
    while True:
        f = ImageFont.truetype(font, size)
        l, t, r, b = d.textbbox((0, 0), text, font=f)
        if (r - l) <= W * 0.86 and (b - t) <= bh * 0.6: break
        size -= 4
    cx, cy = W / 2, y0 + bh / 2
    d.text((cx, cy), text, font=f, fill=fg, anchor="mm")
    print(text, font, "size", size)
d.rectangle([0, 0, W - 1, H - 1], outline=(200, 200, 200), width=2)
im.save("flag.png", optimize=True)
im.resize((900, 600), Image.LANCZOS).save("flag_small.png")
