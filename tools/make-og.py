"""Build assets/og.png — the 1200x630 share card used by og:image.

Pure PIL so it can be regenerated without a browser or design tool:
    python tools/make-og.py
"""

from PIL import Image, ImageDraw, ImageFilter, ImageFont

W, H = 1200, 630
CREAM = (251, 248, 240)
CARD = (255, 253, 248)
INK = (20, 17, 15)
INK2 = (79, 71, 62)
MUTED = (123, 113, 101)
GOLD = (138, 95, 7)
GOLD_SOFT = (247, 231, 189)
RED = (189, 47, 40)
GREEN = (47, 125, 92)
LINE = (231, 223, 207)

DISPLAY = "C:/Windows/Fonts/ariblk.ttf"
BODY = "C:/Windows/Fonts/arial.ttf"
BOLD = "C:/Windows/Fonts/arialbd.ttf"
MONO = "C:/Windows/Fonts/consola.ttf"


def font(path, size):
    return ImageFont.truetype(path, size)


def fit(draw, text, path, size, max_width):
    while size > 10:
        f = font(path, size)
        if draw.textlength(text, font=f) <= max_width:
            return f
        size -= 2
    return font(path, 10)


img = Image.new("RGB", (W, H), CREAM)

# Soft warm glow, kept away from the text column.
glow = Image.new("RGBA", (W, H), (0, 0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse((690, -260, 1500, 420), fill=(255, 198, 60, 64))
gd.ellipse((-320, 300, 520, 900), fill=(224, 52, 42, 18))
img = Image.alpha_composite(img.convert("RGBA"), glow.filter(ImageFilter.GaussianBlur(90))).convert("RGB")

d = ImageDraw.Draw(img)

# Wordmark
d.text((72, 48), "PANCREAS", font=font(DISPLAY, 30), fill=INK)
wm = d.textlength("PANCREAS ", font=font(DISPLAY, 30))
d.text((72 + wm, 48), "INC.", font=font(DISPLAY, 30), fill=RED)

# Eyebrow: rule + label
d.line((72, 116, 108, 116), fill=GOLD, width=2)
d.text((124, 105), "MANUAL PANCREAS DIVISION  ·  A BROWSER GAME", font=font(MONO, 17), fill=GOLD)

# Headline, fitted to the text column
lead = "The automated line"
tail = "is dead."
f1 = fit(d, lead, DISPLAY, 78, 700)
f2 = fit(d, tail, DISPLAY, 78, 700)
d.text((72, 158), lead, font=f1, fill=INK)
d.text((72, 158 + (f1.size + 6)), tail, font=f2, fill=INK)
sub_y = 158 + (f1.size + 6) + f2.size + 26
d.text((72, sub_y), "You are the line now.", font=font(BOLD, 36), fill=(104, 96, 86))

# Facts strip
facts = "14 DAYS   ·   3 DEPARTMENTS   ·   5 BUDGETS   ·   0 INSTALLS"
d.line((72, 528, 1116, 528), fill=LINE, width=1)
d.text((72, 550), facts, font=font(MONO, 19), fill=INK2)

# Shift report card on the right
cx, cy, cw, ch = 880, 150, 248, 292
d.rounded_rectangle((cx, cy, cx + cw, cy + ch), radius=24, fill=CARD, outline=LINE, width=2)
d.rounded_rectangle((cx + 9, cy + 9, cx + cw - 9, cy + ch - 9), radius=18, outline=(238, 232, 220), width=1)
d.text((cx + 22, cy + 26), "SHIFT REPORT", font=font(MONO, 12), fill=MUTED)
d.text((cx + cw - 84, cy + 26), "DAY 1/14", font=font(MONO, 12), fill=INK)

d.text((cx + 22, cy + 64), "118", font=font(DISPLAY, 64), fill=INK)
d.text((cx + 22, cy + 138), "MG/DL · BLOOD GLUCOSE", font=font(MONO, 11), fill=MUTED)

# Stable pill
pw = d.textlength("●  STABLE", font=font(MONO, 12))
d.rounded_rectangle((cx + 22, cy + 172, cx + 34 + pw, cy + 202), radius=15, fill=(240, 247, 242), outline=(198, 221, 208), width=1)
d.text((cx + 32, cy + 180), "●  STABLE", font=font(MONO, 12), fill=GREEN)

# Glucose track
ty = cy + 226
segments = [(0.0, 0.10, (201, 58, 50)), (0.10, 0.22, (224, 138, 60)), (0.22, 0.55, (79, 154, 111)),
            (0.55, 0.82, (224, 138, 60)), (0.82, 1.0, (201, 58, 50))]
for a, b, col in segments:
    d.rounded_rectangle((cx + 22 + (cw - 44) * a, ty, cx + 22 + (cw - 44) * b, ty + 10), radius=5, fill=col)
marker = cx + 22 + (cw - 44) * 0.217
d.line((marker, ty - 5, marker, ty + 15), fill=INK, width=3)
d.text((cx + 22, ty + 22), "40", font=font(MONO, 11), fill=MUTED)
d.text((cx + cw - 46, ty + 22), "400", font=font(MONO, 11), fill=MUTED)

img.save("assets/og.png", "PNG", optimize=True)
print("wrote assets/og.png", img.size)
