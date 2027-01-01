from pathlib import Path
import urllib.request
import re
import os

headers = {'User-Agent': 'Mozilla/5.0'}
provider_images = [
    "/_next/static/immutable/media/step-list.3oelj2ht_lps4.webp",
    "/_next/static/immutable/media/step-match.1kgwu7a8_vdgn.webp",
    "/_next/static/immutable/media/step-sign.3qbjakg_pjmi5.webp",
    "/_next/static/immutable/media/step-manage.1rzsy5tel49g2.webp",
    "/_next/static/immutable/media/interior-hero.16-24ar2i3-06.webp",
]

img_dir = str(Path(__file__).resolve().parents[1] / "public/images")
for img_url in provider_images:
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

# Check CSS for colors and font family
css_url = "https://www.wohna.eu/_next/static/immutable/chunks/1nhwl733lldc-.css"
try:
    req = urllib.request.Request(css_url, headers=headers)
    with urllib.request.urlopen(req, timeout=10) as r:
        css = r.read().decode('utf-8')
        colors = set(re.findall(r'#[0-9a-fA-F]{3,8}', css))
        fonts = set(re.findall(r'font-family:[^;]+', css))
        vars_css = set(re.findall(r'--[a-zA-Z0-9\-]+:\s*[^;]+', css))
        print("CSS Colors:", sorted(list(colors))[:25])
        print("CSS Fonts:", fonts)
        print("CSS Variables:", list(vars_css)[:15])
except Exception as e:
    print("Failed CSS fetch:", e)
