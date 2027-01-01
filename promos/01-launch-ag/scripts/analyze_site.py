from pathlib import Path
import json
import re
import urllib.request
import os

with open(str(Path(__file__).resolve().parents[1] / "scripts/raw_pages.json"), "r", encoding="utf-8") as f:
    site_data = json.load(f)

html = site_data['https://www.wohna.eu/']
css_links = re.findall(r'href=["\']([^"\']+\.css)["\']', html)
print('CSS:', css_links)

scripts = re.findall(r'src=["\']([^"\']+\.js)["\']', html)
print('Scripts count:', len(scripts))
for s in scripts:
    if 'layout' in s or 'app' in s or 'page' in s:
        print('  Script:', s)

# Download key images and inspect logo
headers = {'User-Agent': 'Mozilla/5.0'}
images_to_download = [
    "/_next/static/immutable/media/hero-woman-desk.0e2039ws2u7mj.webp",
    "/_next/static/immutable/media/stay-student.1-535bbcl_ihy.webp",
    "/_next/static/immutable/media/stay-homes.2rl2zuw78uq7r.webp",
    "/_next/static/immutable/media/stay-business.2i1il3yt34s70.webp",
    "/_next/static/immutable/media/how-find.33dzcw0lh8gq5.webp",
    "/_next/static/immutable/media/how-book.0f88hqn8m7g95.webp",
    "/_next/static/immutable/media/how-sign.1oq2puxphmnw3.webp",
]

img_dir = str(Path(__file__).resolve().parents[1] / "public/images")
os.makedirs(img_dir, exist_ok=True)

for img_url in images_to_download:
    full_url = "https://www.wohna.eu" + img_url
    filename = os.path.basename(img_url.split('?')[0])
    dest = os.path.join(img_dir, filename)
    try:
        req = urllib.request.Request(full_url, headers=headers)
        with urllib.request.urlopen(req, timeout=10) as r:
            with open(dest, "wb") as out:
                out.write(r.read())
        print(f"Downloaded {filename} ({os.path.getsize(dest)} bytes)")
    except Exception as e:
        print(f"Failed {img_url}: {e}")

# Check layout script to see the logo definition
for s in scripts:
    if 'layout' in s:
        full_s = "https://www.wohna.eu" + s if s.startswith('/') else s
        try:
            req = urllib.request.Request(full_s, headers=headers)
            with urllib.request.urlopen(req, timeout=10) as r:
                js_content = r.read().decode('utf-8')
                # find svg or logo in js
                if 'wohna' in js_content.lower():
                    matches = re.findall(r'[a-zA-Z0-9_\-\.\/]*wohna[a-zA-Z0-9_\-\.\/]*', js_content, re.I)
                    print("Wohna mentions in layout:", set(matches[:20]))
        except Exception as e:
            print("Failed script fetch:", e)
