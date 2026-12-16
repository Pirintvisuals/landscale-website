"""Builds the share (Open Graph) images: public/og.png and public/og/tudastar/<slug>.png.

Run after adding or renaming a Tudástár article:  python scripts/make_og.py
Reads slug + title from src/content/articles/*.ts. Look: dark background, gold skyline
icon (public/favicon.png), Space Grotesk title. 1200x630.
"""
import re
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "src" / "app" / "fonts"
W, H = 1200, 630
CREAM, GOLD, MUTED = (245, 240, 230), (212, 175, 55), (168, 168, 168)


def background() -> Image.Image:
    img = Image.new("RGB", (W, H), (10, 10, 10))
    glow = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(glow)
    for r in range(700, 0, -10):  # soft gold glow, top left
        d.ellipse((180 - r, 60 - r, 180 + r, 60 + r), fill=int(90 * (1 - r / 700) ** 2))
    gold = Image.new("RGB", (W, H), (58, 45, 18))
    return Image.composite(gold, img, glow)


def wrap(draw, text, font, width):
    lines, line = [], ""
    for word in text.split():
        test = f"{line} {word}".strip()
        if draw.textlength(test, font=font) <= width or not line:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def render(eyebrow: str, title: str, out: Path) -> None:
    img = background()
    d = ImageDraw.Draw(img)
    icon = Image.open(ROOT / "public" / "favicon.png").convert("RGBA").resize((84, 84), Image.LANCZOS)
    img.paste(icon, (72, 60), icon)
    d.text((176, 102), "Landscale", font=ImageFont.truetype(str(FONTS / "SpaceGrotesk-Bold.ttf"), 42), fill=CREAM, anchor="lm")

    for size in (70, 62, 54, 48):  # biggest size that fits in 3 lines
        tf = ImageFont.truetype(str(FONTS / "SpaceGrotesk-Bold.ttf"), size)
        lines = wrap(d, title, tf, 1050)
        if len(lines) <= 3:
            break
    lh = int(size * 1.14)
    y = 470 - lh * len(lines)
    d.text((72, y - 52), eyebrow.upper(), font=ImageFont.truetype(str(FONTS / "Inter-Regular.ttf"), 24), fill=GOLD)
    for i, ln in enumerate(lines):
        d.text((72, y + i * lh), ln, font=tf, fill=CREAM)

    d.text((72, 560), "landscale.agency", font=ImageFont.truetype(str(FONTS / "Inter-Regular.ttf"), 24), fill=MUTED, anchor="lm")
    d.rounded_rectangle((W - 192, 558, W - 72, 562), radius=2, fill=GOLD)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)


def main() -> None:
    render("AI eszközök kivitelezőknek", "Kiírás-ellenőrzés, tervolvasás és árajánlat, gyorsabban", ROOT / "public" / "og.png")
    n = 0
    for f in sorted((ROOT / "src" / "content" / "articles").glob("*.ts")):
        src = f.read_text(encoding="utf-8")
        slug = re.search(r'\bslug:\s*"([^"]+)"', src)
        title = re.search(r'\btitle:\s*"([^"]+)"', src)
        if slug and title:
            render("Tudástár kivitelezőknek", title.group(1), ROOT / "public" / "og" / "tudastar" / f"{slug.group(1)}.png")
            n += 1
    print(f"og.png + {n} article images")


if __name__ == "__main__":
    main()
