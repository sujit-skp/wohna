from pathlib import Path
from PIL import Image
import os

img_dir = str(Path(__file__).resolve().parents[1] / "media/images")
frames = [60, 210, 360, 540, 780, 990, 1170, 1380, 1620]

# 3x3 grid contact sheet (each 270x480) -> 810x1440
thumb_w, thumb_h = 270, 480
cols, rows = 3, 3
sheet = Image.new("RGB", (cols * thumb_w, rows * thumb_h), (8, 12, 22))

for idx, f in enumerate(frames):
    path = os.path.join(img_dir, f"still_{f}.png")
    if os.path.exists(path):
        im = Image.open(path)
        im_resized = im.resize((thumb_w, thumb_h), Image.Resampling.LANCZOS)
        x = (idx % cols) * thumb_w
        y = (idx // cols) * thumb_h
        sheet.paste(im_resized, (x, y))

contact_path = os.path.join(img_dir, "contact_sheet.jpg")
sheet.save(contact_path, "JPEG", quality=92)
print(f"3x3 Contact sheet saved to {contact_path}")
