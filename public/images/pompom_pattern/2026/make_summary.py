import os
import re
from PIL import Image, ImageOps

SRC = r"public/images/pompom_pattern/2026まとめ写真"
START, END = 6522, 6598
FILLER = "IMG_6519.png"
ZOOM = 1.2

files = []
for name in os.listdir(SRC):
    m = re.fullmatch(r"IMG_(\d+)\.jpe?g", name, re.IGNORECASE)
    if m and START <= int(m.group(1)) <= END:
        files.append((int(m.group(1)), name))
files.sort()

W, H = 1920, 1080
COLS, ROWS = 6, 3
CW, CH = W // COLS, H // ROWS                    # 320 x 360


def cover(path, zoom=1.0):
    img = Image.open(path).convert("RGB")
    img = ImageOps.exif_transpose(img)
    # scale so that after zooming in we still cover CW x CH
    scale = max(CW / img.width, CH / img.height) * zoom
    nw, nh = round(img.width * scale), round(img.height * scale)
    img = img.resize((nw, nh), Image.LANCZOS)
    left = (nw - CW) // 2
    top = (nh - CH) // 2
    return img.crop((left, top, left + CW, top + CH))


canvas = Image.new("RGB", (W, H), (255, 255, 255))

slots = [name for _, name in files]
while len(slots) < COLS * ROWS:
    slots.append(FILLER)

print("images:", len(files), "slots:", len(slots))

for i, name in enumerate(slots[: COLS * ROWS]):
    zoom = 1.0 if name == FILLER else ZOOM
    tile = cover(os.path.join(SRC, name), zoom)
    x = (i % COLS) * CW
    y = (i // COLS) * CH
    canvas.paste(tile, (x, y))

out = os.path.join(SRC, "2026_summary_1920x1080.jpg")
canvas.save(out, quality=92)
print("saved:", out, canvas.size)
