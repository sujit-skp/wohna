from pathlib import Path
import subprocess
import os

video = str(Path(__file__).resolve().parents[1] / "final/older/Wohna-Promo-ag-version-1080x1920.mp4")
out_dir = str(Path(__file__).resolve().parents[1] / "media/stills")
os.makedirs(out_dir, exist_ok=True)

timestamps = [2.0, 8.0, 13.0, 18.0, 22.0, 27.0, 33.0, 37.0, 48.5]

frame_paths = []
for i, ts in enumerate(timestamps):
    out_img = os.path.join(out_dir, f"frame_{i}_{ts}s.png")
    subprocess.run([
        "ffmpeg", "-y", "-ss", str(ts), "-i", video,
        "-vframes", "1", "-q:v", "2", out_img
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    frame_paths.append(out_img)

contact_sheet = os.path.join(out_dir, "contact_sheet.jpg")
filter_complex = "nullsrc=size=1080x1920 [base]; "
inputs = []
for i, fp in enumerate(frame_paths):
    inputs.extend(["-i", fp])

cmd = [
    "ffmpeg", "-y"
] + inputs + [
    "-filter_complex",
    "[0:v]scale=360:640[v0]; [1:v]scale=360:640[v1]; [2:v]scale=360:640[v2]; "
    "[3:v]scale=360:640[v3]; [4:v]scale=360:640[v4]; [5:v]scale=360:640[v5]; "
    "[6:v]scale=360:640[v6]; [7:v]scale=360:640[v7]; [8:v]scale=360:640[v8]; "
    "[v0][v1][v2]hstack=inputs=3[row0]; "
    "[v3][v4][v5]hstack=inputs=3[row1]; "
    "[v6][v7][v8]hstack=inputs=3[row2]; "
    "[row0][row1][row2]vstack=inputs=3",
    "-q:v", "3",
    contact_sheet
]

subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
print("Contact sheet created at:", contact_sheet)
